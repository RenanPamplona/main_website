const GITHUB = "https://github.com/RenanPamplona";

const ASCII = ` ____  ____
|  _ \\|  _ \\
| |_) | |_) |
|  _ <|  __/
|_| \\_\\_|`;

const INFO: [string, string][] = [
  ["OS", "Curitiba, Brasil"],
  ["Role", "Engenheiro de software full-stack"],
  ["Host", "Base de Clientes"],
  ["Uptime", "codando desde 2021"],
  ["Stack", "Rails · React · TS · Next"],
  ["Edu", "Ciência da Computação @ PUCPR (2026)"],
  ["Lang", "PT (nativo) · EN (avançado)"],
];

export function Hero() {
  return (
    <section className="hero-glow relative py-16 sm:py-24">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow)]">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="h-3 w-3 rounded-full bg-accent-2 opacity-60" />
          <span className="h-3 w-3 rounded-full bg-text-muted opacity-40" />
          <span className="ml-2 text-xs text-text-muted">neofetch</span>
        </div>
        <div className="overflow-x-auto p-5 font-mono text-sm leading-relaxed sm:text-[15px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
            <pre className="text-accent leading-tight">{ASCII}</pre>
            <div className="space-y-0.5">
              <p className="text-accent">
                renan<span className="text-text-muted">@</span>curitiba
              </p>
              <p className="text-text-muted">-----------------</p>
              {INFO.map(([k, v]) => (
                <p key={k}>
                  <span className="text-accent">{k}:</span>{" "}
                  <span className="text-text-muted dark:text-[#c5cbd6]">{v}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="/cv"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-accent-hover"
        >
          Ver meu CV
        </a>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener"
          className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text transition-colors hover:bg-surface-2"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
