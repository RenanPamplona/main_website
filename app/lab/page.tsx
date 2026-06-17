import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "/lab — Renan Pamplona",
  description:
    "O laboratório do Renan: jogos e ferramentas que construí por diversão.",
};

type Project = {
  title: string;
  desc: string;
  tag: string;
  href: string;
  img: string;
};

// Projetos públicos hospedados em public/lab/<slug>/ (servidos via rewrite no
// next.config). Privados (roleta, bolões, biblioteca) ficam de fora.
const PROJECTS: Project[] = [
  {
    title: "Arcade",
    desc: "13 jogos clássicos num lugar só — Tetris, 2048, Sudoku, Campo Minado, Snake, Picross e mais.",
    tag: "jogos",
    href: "/lab/arcade",
    img: "/lab/previews/arcade.jpg",
  },
  {
    title: "Planeta Copa",
    desc: "Toda a história das Copas do Mundo (1930–2026): campeões, confrontos, artilheiros, chaveamentos e cada gol — com a Copa 2026 ao vivo.",
    tag: "dados",
    href: "/lab/copa",
    img: "/lab/previews/copa.jpg",
  },
  {
    title: "Termo Solver",
    desc: "Uma mãozinha pra matar o Termo do dia. Modos Normal, Dueto e Quarteto.",
    tag: "ferramenta",
    href: "/lab/termo",
    img: "/lab/previews/termo.jpg",
  },
  {
    title: "FocusZen",
    desc: "Um check-in de 5 passos pra quando você travou numa tarefa. Te devolve clareza e o próximo micro-passo — baseado em psicologia (ACT, TCC).",
    tag: "ferramenta",
    href: "/lab/focuszen",
    img: "/lab/previews/focuszen.jpg",
  },
  {
    title: "CineList",
    desc: "Não sabe o que assistir? Responde um quiz rápido e vai dando swipe nos filmes — estilo Tinder. Monta sua lista pra ver depois.",
    tag: "ferramenta",
    href: "/lab/movies",
    img: "/lab/previews/movies.jpg",
  },
];

// Projetos antigos / de estudo, hospedados na Vercel. Entram numa seção
// secundária e abrem em nova aba — são vitrine de progresso, não o destaque.
const OLD_PROJECTS: Project[] = [
  {
    title: "Calculadora",
    desc: "Uma calculadora simples — um dos meus primeiros projetos em React.",
    tag: "react",
    href: "https://calculator-weld-six.vercel.app/",
    img: "/lab/previews/calculator.jpg",
  },
  {
    title: "Gerador de Senhas",
    desc: "Gera senhas aleatórias com tamanho e regras ajustáveis.",
    tag: "react",
    href: "https://password-generator-seven-psi.vercel.app/",
    img: "/lab/previews/password-generator.jpg",
  },
  {
    title: "Border Radius",
    desc: "Brinca com os cantos de um box e copia o CSS pronto.",
    tag: "css",
    href: "https://border-radius-generator-eight.vercel.app/",
    img: "/lab/previews/border-radius.jpg",
  },
  {
    title: "Cores Aleatórias",
    desc: "Sorteia uma cor a cada clique, com nome e código.",
    tag: "react",
    href: "https://random-color-generator-gules.vercel.app/",
    img: "/lab/previews/random-color.jpg",
  },
  {
    title: "Jogo da Velha",
    desc: "O clássico da velha — feito pra treinar estado em React.",
    tag: "jogo",
    href: "https://tic-tac-toe-plum-ten.vercel.app/",
    img: "/lab/previews/tic-tac-toe.jpg",
  },
  {
    title: "Timer & Cronômetro",
    desc: "Cronômetro e timer num só, com start, stop e reset.",
    tag: "react",
    href: "https://stopwatch-timer-react.vercel.app/",
    img: "/lab/previews/stopwatch.jpg",
  },
  {
    title: "SpaceX (Tailwind)",
    desc: "Consome a API da SpaceX pra listar lançamentos e foguetes. Versão em Tailwind.",
    tag: "api",
    href: "https://spacex-information-tailwind-css.vercel.app/",
    img: "/lab/previews/spacex-tailwind.jpg",
  },
  {
    title: "SpaceX Info",
    desc: "A mesma ideia com a API da SpaceX, num outro layout.",
    tag: "api",
    href: "https://spacex-information.vercel.app/",
    img: "/lab/previews/spacex.jpg",
  },
  {
    title: "Snake",
    desc: "A cobrinha clássica, feita em React.",
    tag: "jogo",
    href: "https://snake-game-gray-chi.vercel.app/",
    img: "/lab/previews/snake-game.jpg",
  },
  {
    title: "Material UI",
    desc: "Página de pricing montada estudando os componentes do Material UI.",
    tag: "ui",
    href: "https://material-ui-testing.vercel.app/",
    img: "/lab/previews/material-ui.jpg",
  },
];

export default function Lab() {
  const year = new Date().getFullYear();

  return (
    <>
      <SiteNav />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5">
        {/* ===================== CABEÇALHO ===================== */}
        <section className="hero-glow relative pt-16 pb-8 sm:pt-24">
          <a
            href="/"
            className="text-sm text-text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            ← voltar pro início
          </a>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] text-text sm:text-5xl">
            /lab
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-text-muted">
            Coisas que construí por fora do trabalho. Clica e usa — sem
            cadastro, sem login, sem nada.
          </p>
        </section>

        {/* ===================== GRID ===================== */}
        <section className="py-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((p) => (
              <a
                key={p.title}
                href={p.href}
                className="group block overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow)] transition-transform hover:-translate-y-1"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-border bg-surface-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={`Prévia do ${p.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl text-text">
                      {p.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-1 text-xs text-text-muted">
                      {p.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {p.desc}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-accent transition-transform group-hover:translate-x-0.5">
                    Abrir →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ===================== PROJETOS ANTIGOS ===================== */}
        <section className="border-t border-border py-10">
          <h2 className="font-display text-xl text-text-muted">
            Projetos antigos
          </h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-text-muted/80">
            Coisas mais simples que fiz aprendendo — guardadas aqui pra mostrar
            o caminho. Abrem em outra aba.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OLD_PROJECTS.map((p) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-xl border border-border bg-surface/60 opacity-90 transition-all hover:opacity-100 hover:border-text-muted/40"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-border bg-surface-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={`Prévia do ${p.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale-[35%] transition-all duration-300 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base text-text">
                      {p.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-text-muted">
                      {p.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                    {p.desc}
                  </p>
                  <span className="mt-2.5 inline-block text-xs font-medium text-text-muted transition-colors group-hover:text-accent">
                    Abrir ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-8 text-sm text-text-muted">
        <span>© {year} Renan Pamplona</span>
        <span>feito em Curitiba ☕</span>
      </footer>
    </>
  );
}
