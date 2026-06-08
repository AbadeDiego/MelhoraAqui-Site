import { WHATSAPP_URL } from "@/lib/links";
import { useEffect, useRef, useState } from "react";

const gradientText: React.CSSProperties = {
  background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

export function Vision() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fade = (delay: number, y = 0): React.CSSProperties => ({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : `translateY(${y}px)`,
    transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
  });

  const fadeHeadline: React.CSSProperties = {
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : "translateY(18px)",
    transition: "opacity 0.7s ease 150ms, transform 0.7s ease 150ms",
  };

  return (
    <section
      id="visao"
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#ECEAF3", padding: "88px 40px", textAlign: "center" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: "800px",
          height: "400px",
          background:
            "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(167,139,250,0.13) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: "600px",
          height: "250px",
          background:
            "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(124,58,237,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl">
        <h2
          style={{
            ...fadeHeadline,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            color: "#1B1B21",
            lineHeight: 1.15,
            marginBottom: "48px",
          }}
        >
          <span className="inline-block">O futuro dos produtos</span>
          <br />
          <span className="inline-block">
            será construído por{" "}
            <span style={gradientText}>quem os utiliza.</span>
          </span>
        </h2>

        <div>
          <p
            className="vision-statement"
            style={{
              ...fade(550, 10),
              fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
              fontWeight: 500,
              color: "#5E6472",
              lineHeight: 2.2,
            }}
          >
            Consumidores ganham <strong style={{ color: "#1B1B21", fontWeight: 700 }}>voz</strong>.
          </p>
          <p
            className="vision-statement"
            style={{
              ...fade(700, 10),
              fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
              fontWeight: 500,
              color: "#5E6472",
              lineHeight: 2.2,
            }}
          >
            Empresas ganham <strong style={{ color: "#1B1B21", fontWeight: 700 }}>clareza</strong>.
          </p>
          <p
            className="vision-statement"
            style={{
              ...fade(850, 10),
              fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
              fontWeight: 500,
              color: "#5E6472",
              lineHeight: 2.2,
            }}
          >
            Produtos evoluem <span style={gradientText}>mais rápido</span>.
          </p>
          <p
            className="vision-statement"
            style={{
              ...fade(1000, 10),
              fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
              fontWeight: 500,
              color: "#5E6472",
              lineHeight: 2.2,
            }}
          >
            Mercados se tornam <span style={gradientText}>mais inteligentes</span>.
          </p>
        </div>

        <div
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.5s ease 1250ms",
            width: "40px",
            height: "2px",
            borderRadius: "2px",
            background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
            margin: "0 auto 28px",
            marginTop: "32px",
          }}
        />

        <p
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.5s ease 1400ms",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#8B5CF6" }}>Essa é a missão do </span>
          <span style={{ color: "#A78BFA" }}>MelhoraAqui</span>
          <span style={{ color: "#8B5CF6" }}>.</span>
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
    <footer className="border-t border-border px-6 py-14">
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
