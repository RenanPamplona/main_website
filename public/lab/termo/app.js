// ── Normalize ──────────────────────────────────────────────────────────────
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

// ── Word loading ──────────────────────────────────────────────────────────
let WORDS = [];

async function loadWords() {
  // Palavras carregadas via words.js (window.TERMO_WORDS)
  const list = Array.isArray(window.TERMO_WORDS) ? window.TERMO_WORDS : [];
  setLoad('<i data-lucide="check"></i> ' + list.length + ' palavras carregadas');
  await wait(100);
  return list;
}

function setLoad(t) { const e=document.getElementById('load-txt'); if(e){ e.innerHTML=t; if(window.lucide) lucide.createIcons(); } }
const wait = ms => new Promise(r => setTimeout(r, ms));

// ── Config ─────────────────────────────────────────────────────────────────
const MODES = {
  normal:   { label:'NORMAL',   n:1, max:6 },
  dueto:    { label:'DUETO',    n:2, max:7 },
  quarteto: { label:'QUARTETO', n:4, max:9 },
};

const TNAMES = { 1:[''], 2:['Tabela A','Tabela B'], 4:['Tab. 1','Tab. 2','Tab. 3','Tab. 4'] };

// ── State ──────────────────────────────────────────────────────────────────
let G = {};

function initState(modeKey) {
  const cfg = MODES[modeKey];
  G = {
    mode: modeKey,
    cfg,
    n: cfg.n,
    max: cfg.max,
    attempt: 1,
    candidates: Array.from({length:cfg.n}, () => [...WORDS]),
    solved: Array(cfg.n).fill(false),
    history: [],
    suggestion: '',
    isSacrifice: false,
    fb: Array.from({length:cfg.n}, () => Array(5).fill('C')),
    snapshots: [], // for undo
  };
}

// ── Solver ────────────────────────────────────────────────────────────────
const SACRIFICE_THRESHOLD = 5; // ativa quando todos os candidatos ativos têm <= N palavras

/**
 * Detecta se os candidatos de uma tabela estão no padrão "só uma letra diferente".
 * Retorna { positions: [i,...], ambiguous: { pos -> Set(letras) } } ou null.
 */
function detectAmbiguous(candidates) {
  if (candidates.length < 2 || candidates.length > SACRIFICE_THRESHOLD) return null;

  // Acha posições onde as palavras divergem
  const normed = candidates.map(norm);
  const diffPositions = [];
  for (let i = 0; i < 5; i++) {
    const letters = new Set(normed.map(w => w[i]));
    if (letters.size > 1) diffPositions.push(i);
  }

  if (diffPositions.length === 0) return null; // todas iguais (não deveria acontecer)

  const ambiguous = {};
  for (const pos of diffPositions) {
    ambiguous[pos] = new Set(normed.map(w => w[pos]));
  }

  return { positions: diffPositions, ambiguous };
}

/**
 * Dado um conjunto de letras ambíguas (que precisamos distinguir),
 * busca na lista completa de palavras a que cobre o maior número delas.
 * Ignora palavras que já são candidatas (não ganharíamos info nova).
 */
function findSacrifice(ambiguousLetters, candidateSet) {
  // ambiguousLetters: Set de letras que queremos testar
  // candidateSet: Set de palavras candidatas atuais (evitar sugerir uma delas)
  const candidateNorms = new Set([...candidateSet].map(norm));

  let bestWord = null, bestCoverage = 0;

  for (const word of WORDS) {
    if (candidateNorms.has(norm(word))) continue; // já é candidata, não ganha info
    const wn = norm(word);
    const coverage = [...ambiguousLetters].filter(l => wn.includes(l)).length;
    if (coverage > bestCoverage) {
      bestCoverage = coverage;
      bestWord = word;
    }
  }

  return { word: bestWord, coverage: bestCoverage, total: ambiguousLetters.size };
}

/**
 * Coleta letras ambíguas de uma lista de candidatos, removendo
 * as que aparecem em todos (não ajudam a distinguir).
 */
function getAmbiguousLetters(list) {
  const info = detectAmbiguous(list);
  if (!info) return new Set();
  const letters = new Set();
  for (const pos of info.positions)
    for (const l of info.ambiguous[pos]) letters.add(l);
  // Remove letras presentes em todos os candidatos
  for (const l of [...letters])
    if (list.every(w => norm(w).includes(l))) letters.delete(l);
  return letters;
}

/**
 * Lógica principal: decide entre chute normal ou sacrifice.
 *
 * - Uma tabela ativa: sacrifice quando <= SACRIFICE_THRESHOLD e ambiguidade existe
 * - Múltiplas tabelas: sacrifice quando uma tabela pequena tem ambiguidade
 *   que o chute normal (otimizado pras outras) não cobre
 *
 * Retorna { word, isSacrifice, sacrificeInfo? }
 */
function computeSuggestion(cands, attemptsLeft) {
  const active = cands.filter(c => c.length > 0);
  if (!active.length) return { word: null, isSacrifice: false };

  // ENDGAME: sem margem pra sacrifice — chuta direto pra resolver
  // Se tentativas restantes <= tabelas ativas, cada chute precisa acertar
  if (attemptsLeft <= active.length) {
    // Prioriza tabela com menos candidatos (maior chance de acertar)
    const smallest = [...active].sort((a,b) => a.length - b.length)[0];
    return { word: smallest[0], isSacrifice: false };
  }

  const allAmbiguous = new Set();
  const allSmallCandidates = new Set();

  if (active.length === 1) {
    // Modo normal (ou só uma tabela restante): lógica simples por threshold
    const list = active[0];
    if (list.length <= SACRIFICE_THRESHOLD) {
      const ambig = getAmbiguousLetters(list);
      if (ambig.size >= 2) {
        for (const l of ambig) allAmbiguous.add(l);
        for (const w of list) allSmallCandidates.add(w);
      }
    }
  } else {
    // Múltiplas tabelas: só sacrifice se o chute normal não cobre a ambiguidade
    const normalWord = bestGuess(active);
    const normalNorm = normalWord ? norm(normalWord) : '';

    for (const list of active) {
      if (list.length > SACRIFICE_THRESHOLD) continue;
      const ambig = getAmbiguousLetters(list);
      if (ambig.size < 2) continue;

      const normalHelps = [...ambig].some(l => normalNorm.includes(l));
      if (!normalHelps) {
        for (const l of ambig) allAmbiguous.add(l);
        for (const w of list) allSmallCandidates.add(w);
      }
    }
  }

  // Tenta sacrifice se encontrou ambiguidade relevante
  if (allAmbiguous.size >= 2) {
    const { word, coverage, total } = findSacrifice(allAmbiguous, allSmallCandidates);
    if (word && coverage >= 2) {
      return {
        word,
        isSacrifice: true,
        sacrificeInfo: { coverage, total, letters: [...allAmbiguous] }
      };
    }
  }

  // Chute normal
  return { word: bestGuess(active), isSacrifice: false };
}

function bestGuess(cands) {
  const active = cands.filter(c => c.length > 0);
  if (!active.length) return null;
  const smallest = active.reduce((a,b) => a.length < b.length ? a : b);
  if (smallest.length <= 2) return smallest[0];

  const freq = {};
  for (const list of active)
    for (const w of list)
      for (const c of new Set(norm(w))) freq[c] = (freq[c]||0)+1;

  let best=null, bs=-1;
  for (const w of [...new Set(active.flat())]) {
    const s = [...new Set(norm(w))].reduce((acc,c) => acc+(freq[c]||0), 0);
    if (s > bs) { bs=s; best=w; }
  }
  return best;
}

function filterWords(list, guess, result) {
  const gn = norm(guess);
  return list.filter(word => {
    const wn = norm(word);

    // 1. Verdes: posição certa
    for (let i=0; i<5; i++) {
      if (result[i]==='G' && wn[i]!==gn[i]) return false;
    }

    // 2. Amarelos: letra existe mas posição errada
    for (let i=0; i<5; i++) {
      if (result[i]==='A') {
        if (wn[i]===gn[i]) return false; // não pode estar nesta posição
        if (!wn.includes(gn[i])) return false; // tem que existir em algum lugar
      }
    }

    // 3. Cinzas: conta quantas vezes a letra aparece com G ou A
    //    A palavra candidata não pode ter mais ocorrências dessa letra
    //    do que as contadas nos G+A
    const counted = {};
    for (let i=0; i<5; i++) {
      if (result[i]==='G' || result[i]==='A') {
        counted[gn[i]] = (counted[gn[i]] || 0) + 1;
      }
    }
    for (let i=0; i<5; i++) {
      if (result[i]==='C') {
        const l = gn[i];
        const allowedCount = counted[l] || 0;
        // conta quantas vezes a letra aparece na candidata
        const inWord = wn.split('').filter(c => c===l).length;
        if (inWord > allowedCount) return false;
        // se allowedCount === 0: letra não pode aparecer de jeito nenhum
        if (allowedCount === 0 && wn.includes(l)) return false;
      }
    }

    return true;
  });
}

// ── Screen helpers ────────────────────────────────────────────────────────
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

let pickedMode = null;

function selectMode(m) {
  pickedMode = m;
  document.querySelectorAll('.mode-card').forEach(c => c.classList.toggle('selected', c.dataset.mode===m));
  const btn = document.getElementById('btn-start');
  btn.disabled = false;
  btn.textContent = 'Iniciar ' + MODES[m].label;
}

function startGame() {
  if (!pickedMode) return;
  initState(pickedMode);
  document.getElementById('g-mode-label').textContent = G.cfg.label;
  document.getElementById('g-max').textContent = G.max;
  buildBoards();
  renderCands();
  renderSuggestion();
  activateCurrentRow();
  show('scr-game');
}

// ── Board building ────────────────────────────────────────────────────────
function buildBoards() {
  const row = document.getElementById('boards-row');
  row.innerHTML = '';
  row.className = 'boards-row' + (G.n===4 ? ' mode-quarteto' : '');
  document.documentElement.style.setProperty('--tile-size', '52px');

  for (let t=0; t<G.n; t++) {
    const wrap = document.createElement('div');
    wrap.className = 'board-wrap';
    wrap.id = 'bwrap-'+t;

    const nameEl = document.createElement('div');
    nameEl.className = 'board-name';
    nameEl.id = 'bname-'+t;
    nameEl.textContent = TNAMES[G.n][t];
    wrap.appendChild(nameEl);

    const board = document.createElement('div');
    board.className = 'board';

    for (let r=0; r<G.max; r++) {
      const brow = document.createElement('div');
      brow.className = 'b-row';
      for (let c=0; c<5; c++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.id = `t-${t}-${r}-${c}`;
        brow.appendChild(tile);
      }
      board.appendChild(brow);
    }

    wrap.appendChild(board);
    row.appendChild(wrap);
  }
}

function activateCurrentRow() {
  const r = G.attempt - 1;
  const word = G.suggestion;
  const wn = word ? norm(word) : '';

  // Reset feedback state for this attempt
  G.fb = Array.from({length:G.n}, () => Array(5).fill('C'));

  for (let t=0; t<G.n; t++) {
    if (G.solved[t]) continue;
    for (let c=0; c<5; c++) {
      const tile = document.getElementById(`t-${t}-${r}-${c}`);
      if (!tile) continue;
      tile.className = 'tile cur s-C';
      tile.textContent = wn[c] ? wn[c].toUpperCase() : '?';
      tile.onclick = () => cycleTile(t, r, c);
    }
  }
}

function cycleTile(t, r, c) {
  const order = ['C','G','A'];
  const cur = G.fb[t][c];
  const next = order[(order.indexOf(cur)+1) % order.length];
  G.fb[t][c] = next;
  const tile = document.getElementById(`t-${t}-${r}-${c}`);
  tile.className = 'tile cur s-' + next;
}

function renderHistory() {
  G.history.forEach((entry, ai) => {
    const wn = norm(entry.word);
    for (let t=0; t<G.n; t++) {
      const res = entry.results[t];
      for (let c=0; c<5; c++) {
        const tile = document.getElementById(`t-${t}-${ai}-${c}`);
        if (!tile) continue;
        tile.textContent = wn[c].toUpperCase();
        tile.className = 'tile pop ' + res[c].toLowerCase();
        tile.style.animationDelay = (c*55)+'ms';
        tile.onclick = null; // remove interactivity from historical tiles
      }
    }
  });

  // Solved board labels
  for (let t=0; t<G.n; t++) {
    if (G.solved[t]) {
      const el = document.getElementById('bname-'+t);
      if (el) { el.innerHTML = (TNAMES[G.n][t] ? TNAMES[G.n][t]+' ' : '') + '<i data-lucide="check"></i>'; el.classList.add('done'); }
    }
  }
  if (window.lucide) lucide.createIcons();
}

// ── Candidates chips ──────────────────────────────────────────────────────
function renderCands() {
  const row = document.getElementById('cands-row');
  row.innerHTML = '';
  for (let t=0; t<G.n; t++) {
    const chip = document.createElement('div');
    chip.className = 'cand-chip';
    const lbl = document.createElement('div');
    lbl.className = 'cc-label';
    lbl.textContent = G.n===1 ? 'Palavras possíveis' : TNAMES[G.n][t];
    const val = document.createElement('div');
    val.className = 'cc-val';
    if (G.solved[t]) {
      val.innerHTML = '<i data-lucide="check"></i> ok'; val.classList.add('done');
    } else {
      const n = G.candidates[t].length;
      val.textContent = n;
      if (n===1) val.classList.add('one');
      else if (n<=5) val.classList.add('few');
    }
    chip.appendChild(lbl); chip.appendChild(val);
    row.appendChild(chip);
  }
  if (window.lucide) lucide.createIcons();
}

// ── Suggestion ────────────────────────────────────────────────────────────
function renderSuggestion() {
  const active = G.candidates.filter((_,i) => !G.solved[i]);
  const attemptsLeft = G.max - G.attempt + 1;
  const { word, isSacrifice, sacrificeInfo } = computeSuggestion(active, attemptsLeft);
  G.suggestion = word || '';
  G.isSacrifice = isSacrifice;

  const hintBar = document.getElementById('sug-hint-bar');
  const tagEl   = document.getElementById('sug-tag');
  const wordDisplay = document.getElementById('sug-word-display');

  // Atualiza a palavra na instruction box
  wordDisplay.textContent = word ? word.toUpperCase() : '';

  if (isSacrifice && sacrificeInfo) {
    const lettersStr = sacrificeInfo.letters.map(l => l.toUpperCase()).join(', ');
    hintBar.innerHTML = `<i data-lucide="zap"></i> Sacrifice: testa letras ambíguas (${lettersStr})`;
    hintBar.classList.add('is-sacrifice');
    tagEl.style.display = 'inline-block';
  } else {
    hintBar.textContent = '';
    hintBar.classList.remove('is-sacrifice');
    tagEl.style.display = 'none';
  }
  if (window.lucide) lucide.createIcons();
}



// ── Confirm ───────────────────────────────────────────────────────────────
function confirmFeedback() {
  const guess = G.suggestion;
  if (!guess) return;

  // Save snapshot for undo
  G.snapshots.push({
    candidates: G.candidates.map(c => [...c]),
    solved: [...G.solved],
    history: JSON.parse(JSON.stringify(G.history)),
    attempt: G.attempt,
  });
  document.getElementById('btn-undo').disabled = false;

  const activeTables = G.candidates.map((_,i)=>i).filter(i => !G.solved[i]);

  // Save history (fill solved tables with GGGGG)
  const allResults = G.solved.map((s,i) => s ? ['G','G','G','G','G'] : [...G.fb[i]]);
  G.history.push({ word: guess, results: allResults });

  // Update candidates & mark solved
  let badTables = [];
  for (const t of activeTables) {
    const res = G.fb[t];
    if (res.every(r=>r==='G')) {
      G.solved[t] = true;
    } else {
      const filtered = filterWords(G.candidates[t], guess, res);
      if (filtered.length === 0) {
        badTables.push(t);
        // Keep old candidates - feedback is likely wrong
      } else {
        G.candidates[t] = filtered;
      }
    }
  }

  // Warn about inconsistent feedback
  if (badTables.length > 0) {
    const r = G.attempt - 1;
    for (const t of badTables) {
      for (let c=0; c<5; c++) {
        const tile = document.getElementById(`t-${t}-${r}-${c}`);
        if (tile) {
          tile.style.outline = '2px solid #f87171';
          tile.style.outlineOffset = '2px';
        }
      }
    }
    const tnames = badTables.map(t => G.n===1 ? 'a tabela' : (TNAMES[G.n][t] || `Tab.${t+1}`)).join(', ');
    const hintBar = document.getElementById('sug-hint-bar');
    hintBar.innerHTML = `<i data-lucide="alert-triangle"></i> Feedback inconsistente em: ${tnames} — verifique as cores e corrija`;
    hintBar.style.color = '#f87171';
    if (window.lucide) lucide.createIcons();
    // Undo the snapshot so user can retry
    if (G.snapshots.length > 0) {
      const snap = G.snapshots.pop();
      G.candidates = snap.candidates;
      G.solved = snap.solved;
      G.history = snap.history;
      G.attempt = snap.attempt;
      document.getElementById('btn-undo').disabled = G.snapshots.length === 0;
    }
    return; // don't advance
  }

  document.getElementById('g-attempt').textContent = G.attempt;
  renderHistory(); // fills in historical tiles + removes onclick
  renderCands();

  if (G.solved.every(Boolean)) {
    setTimeout(() => endGame(true), 700);
    return;
  }

  if (G.attempt >= G.max) {
    setTimeout(() => endGame(false), 700);
    return;
  }

  G.attempt++;
  document.getElementById('g-attempt').textContent = G.attempt;
  renderSuggestion();
  activateCurrentRow(); // put new word on next row, make it clickable
}

// ── Undo ─────────────────────────────────────────────────────────────────
function undoFeedback() {
  if (!G.snapshots.length) return;
  const snap = G.snapshots.pop();
  G.candidates = snap.candidates;
  G.solved = snap.solved;
  G.history = snap.history;
  G.attempt = snap.attempt;

  document.getElementById('g-attempt').textContent = G.attempt;
  document.getElementById('btn-undo').disabled = G.snapshots.length === 0;

  // Clear all tiles and re-render from history
  for (let t=0; t<G.n; t++) {
    for (let r=0; r<G.max; r++) {
      for (let c=0; c<5; c++) {
        const tile = document.getElementById(`t-${t}-${r}-${c}`);
        if (tile) { tile.className='tile'; tile.textContent=''; tile.onclick=null; delete tile.dataset.filled; }
      }
    }
    const nameEl = document.getElementById('bname-'+t);
    if (nameEl) { nameEl.className='board-name'; nameEl.textContent=TNAMES[G.n][t]; }
  }

  renderHistory();
  renderCands();
  renderSuggestion();
  activateCurrentRow();
}

// ── End ───────────────────────────────────────────────────────────────────
function endGame(won) {
  document.getElementById('r-emoji').innerHTML = '<i data-lucide="' + (won ? (G.attempt<=3?'trophy':G.attempt<=5?'party-popper':'smile') : 'frown') + '"></i>';
  if (window.lucide) lucide.createIcons();
  document.getElementById('r-title').textContent = won
    ? (G.attempt<=3 ? 'Fenomenal!' : G.attempt<=5 ? 'Muito bem!' : 'Conseguimos!')
    : 'Fim de jogo';
  document.getElementById('r-sub').textContent = won
    ? `Modo ${G.cfg.label} · ${G.attempt} tentativa${G.attempt>1?'s':''}`
    : `Esgotamos as ${G.max} tentativas no modo ${G.cfg.label}`;
  show('scr-result');
}

function resetToMenu() {
  pickedMode = null;
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
  const btn = document.getElementById('btn-start');
  btn.disabled = true;
  btn.textContent = 'Selecione um modo para começar';
  show('scr-mode');
}

// ── Boot ──────────────────────────────────────────────────────────────────
(async () => {
  if (window.lucide) lucide.createIcons();
  show('scr-load');
  WORDS = await loadWords();
  if (WORDS.length > 0) show('scr-mode');
  if (window.lucide) lucide.createIcons();
})();

// ── Grão de papel (textura) ─────────────────────────────────────────────────
(function(){var c=document.getElementById('__noise');if(!c)return;var x=c.getContext('2d');var fps=24,iv=1000/fps,last=0,a=(0.045*255)|0;function rs(){c.width=window.innerWidth;c.height=window.innerHeight;}function g(){var w=c.width,h=c.height,img=x.createImageData(w,h),d=img.data;for(var i=0;i<d.length;i+=4){var v=(Math.random()*255)|0;d[i]=d[i+1]=d[i+2]=v;d[i+3]=a;}x.putImageData(img,0,0);}function t(ts){if(ts-last>=iv){g();last=ts;}requestAnimationFrame(t);}rs();window.addEventListener('resize',rs);requestAnimationFrame(t);})();
