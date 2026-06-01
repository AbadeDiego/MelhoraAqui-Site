import { WHATSAPP_URL } from "@/lib/links";

export function Vision() {
  const lines = [
    "Consumidores ganham voz.",
    "Empresas ganham clareza.",
    "Produtos evoluem mais rápido.",
    "Mercados se tornam mais inteligentes.",
  ];
  return (
    <section id="visao" className="relative px-6 py-24 md:py-36">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="reveal text-balance text-4xl font-semibold tracking-tightest md:text-6xl">
          <span className="text-gradient">O futuro dos produtos</span>
          <br />
          <span className="text-muted-foreground">será construído por quem os utiliza.</span>
        </h2>
        <div className="mt-14 space-y-3">
          {lines.map((l) => (
            <p key={l} className="reveal text-lg text-foreground/90 md:text-2xl">{l}</p>
          ))}
        </div>
        <p className="reveal mt-10 text-sm uppercase tracking-[0.25em] text-muted-foreground">
          Essa é a missão do MelhoraAqui.
        </p>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.55_0.24_295_/_0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,oklch(0.78_0.12_295_/_0.22),transparent_55%)]" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="reveal text-balance text-4xl font-semibold tracking-tightest md:text-7xl">
          <span className="text-gradient">A próxima grande melhoria</span>
          <br />
          <span className="text-muted-foreground">pode começar com uma simples mensagem.</span>
        </h2>
        <p className="reveal mx-auto mt-8 max-w-xl text-pretty text-muted-foreground md:text-lg">
          Participe pelo WhatsApp em segundos. Compartilhe sua ideia. Ajude a construir o futuro.
        </p>
        <div className="reveal mt-12">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-9 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-[var(--color-accent-hover)] hover:scale-[1.02] hover:shadow-glow"
          >
            Começar Agora
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          MelhoraAqui
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <a href="#" className="transition hover:text-foreground">Sobre</a>
          <a href="#" className="transition hover:text-foreground">Privacidade</a>
          <a href="#" className="transition hover:text-foreground">Termos</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="transition hover:text-foreground">Contato</a>
        </nav>
        <p className="text-xs text-muted-foreground">
          Transformando percepções em inovação.
        </p>
      </div>
    </footer>
  );
}
