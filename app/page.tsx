import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <SiteNav />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5">
        {/* ===================== HERO (neofetch) ===================== */}
        <Hero />

        {/* ===================== PROJETOS / LAB (em construção) ===================== */}
        <section id="projetos" className="scroll-mt-20 py-12">
          <a
            href="/lab"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow)] transition-transform hover:-translate-y-0.5 sm:p-8"
          >
            <div>
              <h2 className="font-display text-2xl text-text sm:text-3xl">
                Projetos &amp; /lab
              </h2>
              <p className="mt-2 max-w-md text-text-muted">
                Fora do trabalho eu não paro de construir: jogos, simulações e
                ferramentas. Tá tudo no meu laboratório.
              </p>
            </div>
            <span className="shrink-0 text-sm font-medium text-accent transition-transform group-hover:translate-x-0.5">
              Entrar no /lab →
            </span>
          </a>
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
