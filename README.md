# main_website — renanrp.dev

Site pessoal do Renan (landing/portfólio). Next.js 16 + React 19 + Tailwind v4,
mesma stack e mesmo visual da `roleta`.

## Estilo herdado da roleta

- **Fontes:** Fraunces (display, eixos `opsz/SOFT/WONK`, peso 400) + Inter (corpo).
- **Paleta:** mesmos tokens (`--bg`, `--surface`, `--border`, `--accent`...),
  light + dark, **default dark**. Ver `app/globals.css`.
- **Noise:** `components/noise-overlay.tsx` — grão animado, `intensity 0.15`,
  `mix-blend-mode: overlay`, idêntico ao da roleta.
- **Cards/bordas:** `bg-surface` + `border border-border` + `rounded-2xl`/`3xl` +
  `shadow-[var(--shadow)]`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

> Usa `--webpack` nos scripts (igual roleta) — o Next 16 default é turbopack.

## Onde editar o conteúdo

Tudo na `app/page.tsx`: os arrays `PROJECTS` e `CONTACT`, o texto do hero e o
teaser do `/lab`. É a base — troque os placeholders pelos projetos reais.

## Deploy

Pensado pra ir no **root** de `renanrp.dev`. Se um dia for pra subpasta, basta
`BASE_PATH=/algo npm run build` (ver `next.config.ts`).
```
