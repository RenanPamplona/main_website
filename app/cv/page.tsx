import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "CV — Renan Pamplona",
  description:
    "Experiência, stack e formação de Renan Pamplona, engenheiro de software full-stack.",
};

const EXPERIENCE = [
  {
    role: "Engenheiro de Software",
    company: "Base de Clientes",
    period: "nov 2024 — agora",
    bullets: [
      "Trabalho full-stack numa plataforma B2B que milhares de negócios usam pra tocar o ciclo do cliente — de vendas e contratos a cobrança e recorrência.",
      "Fui referência técnica de front-end na modernização visual da plataforma, ao lado da PO/Designer que liderou o projeto.",
      "Construí a feature de Parcelamento (faturas em até 21x via Pix, boleto e cartão, mais parcelamento de recorrências).",
      "Fiz a Página de Vendas de ponta a ponta: o merchant monta uma página pronta sem precisar criar um site do zero.",
      "Implementei Níveis de Acesso Granulares — permissões finas por usuário dentro de cada conta.",
      "Desde meados de 2025, desenvolvimento assistido por IA (Claude Code) virou o motor principal do meu dia a dia; ando explorando e passando isso pro time.",
    ],
  },
  {
    role: "Frontend Web Developer (Trainee)",
    company: "Base de Clientes",
    period: "jan — nov 2024",
    bullets: [
      "Comecei a carreira aqui, no front-end de uma plataforma usada por centenas de merchants ativos.",
      "Fiz o dashboard principal — a primeira tela que todo merchant vê ao logar — e co-construí o Link de Pagamento.",
      "~30 features em 11 meses: cobranças, recorrências, planos, portal do cliente e design system.",
    ],
  },
];

const STACK = [
  "TypeScript",
  "JavaScript",
  "Ruby",
  "React",
  "Next.js",
  "Ruby on Rails",
  "Tailwind CSS",
  "PostgreSQL",
  "Git",
  "Dev. assistido por IA",
];

export default function CV() {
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
            Experiência &amp; formação
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-text-muted">
            Onde trabalhei, no que mexi e o que ando estudando. Versão completa
            do que o neofetch resume lá na home.
          </p>
        </section>

        {/* ===================== EXPERIÊNCIA ===================== */}
        <section id="experiencia" className="scroll-mt-20 py-8">
          <h2 className="mb-6 font-display text-2xl text-text sm:text-3xl">
            Experiência
          </h2>
          <div className="flex flex-col gap-4">
            {EXPERIENCE.map((job) => (
              <article
                key={job.role}
                className="rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)] sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-xl text-text">{job.role}</h3>
                  <span className="text-sm text-text-muted">{job.period}</span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-accent-2">
                  {job.company}
                </p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {job.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-sm leading-relaxed text-text-muted"
                    >
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ===================== STACK + FORMAÇÃO ===================== */}
        <section className="py-8">
          <h2 className="mb-6 font-display text-2xl text-text sm:text-3xl">
            Stack &amp; formação
          </h2>
          <div className="flex flex-wrap gap-2">
            {STACK.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-text"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
                Formação
              </p>
              <p className="mt-1.5 text-text">
                Bacharelado em Ciência da Computação
              </p>
              <p className="text-sm text-text-muted">PUCPR · 2023 – 2026</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
                Idiomas
              </p>
              <p className="mt-1.5 text-text">Português — nativo</p>
              <p className="text-text">Inglês — avançado</p>
            </div>
          </div>
        </section>

        {/* ===================== CONTATO ===================== */}
        <Contact />
      </main>

      <footer className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-8 text-sm text-text-muted">
        <span>© {year} Renan Pamplona</span>
        <span>feito em Curitiba ☕</span>
      </footer>
    </>
  );
}
