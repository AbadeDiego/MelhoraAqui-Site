import { WHATSAPP_URL } from "@/lib/links";
import { TrendingUp, Eye, Target, Lightbulb, Database, Trophy, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const benefits: { t: string; d: string; icon: LucideIcon }[] = [
  { t: "Inteligência de Mercado", d: "Descubra necessidades reais antes da concorrência.", icon: TrendingUp },
  { t: "Predição de Tendências", d: "Identifique padrões emergentes antes que se tornem óbvios.", icon: Eye },
  { t: "Radar de Oportunidades", d: "Mapeie melhorias com potencial de impacto.", icon: Target },
  { t: "Inovação Contínua", d: "Receba insights constantemente.", icon: Lightbulb },
  { t: "Dados Reais", d: "Baseados em experiências reais de consumidores.", icon: Database },
  { t: "Vantagem Competitiva", d: "Antecipe movimentos do mercado.", icon: Trophy },
];


const naoSomos = ["SAC", "Site de reclamações", "Pesquisa tradicional", "Programa de cashback"];
const somos = [
  "Inteligência coletiva",
  "Inteligência artificial",
  "Inovação orientada por dados",
  "Tendências emergentes",
  "Inteligência competitiva",
  "Construção colaborativa de produtos melhores",
];

export function EnterpriseJourney() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>(".enterprise-card-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="empresa" className="relative px-6 py-24 md:py-36">
      <div className="absolute inset-0 bg-hero-glow opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            Para empresas
          </div>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tightest md:text-6xl">
            <span className="text-gradient">Descubra hoje o que seu</span>
            <br />
            <span className="text-gradient-accent">mercado vai desejar amanhã.</span>
          </h2>
          <p className="mt-5 text-pretty text-muted-foreground md:text-lg">
            O MelhoraAqui transforma milhares de percepções espontâneas em inteligência
            acionável para equipes de produto, inovação, marketing e estratégia.
          </p>
        </div>

        <div
          ref={gridRef}
          className="relative mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          style={{ padding: "56px 32px", background: "#ECEAF3" }}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
            style={{
              width: "120%",
              height: "60%",
              background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(167,139,250,0.13) 0%, transparent 70%)",
            }}
          />
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={b.t}
                className="enterprise-card-reveal enterprise-card group relative overflow-hidden rounded-[20px] border border-[#D9D6E5] bg-white p-7 transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-[6px] hover:border-[#C4B5FD] hover:shadow-[0_20px_60px_rgba(124,58,237,0.13)]"
                style={{ transitionDelay: `${100 + i * 90}ms`, boxShadow: "0 8px 30px rgba(124,58,237,0.06)" }}
              >
                <div className="relative z-10">
                  <div
                    className="mb-[14px] flex h-9 w-9 items-center justify-center rounded-[10px]"
                    style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.10), rgba(167,139,250,0.12))" }}
                  >
                    <Icon size={18} color="#7C3AED" strokeWidth={2} />
                  </div>
                  <div
                    className="mb-[14px] text-[11px] font-semibold uppercase"
                    style={{ color: "#8B5CF6", letterSpacing: "0.15em" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h4 className="text-[16px] font-bold" style={{ color: "#1B1B21" }}>
                    {b.t}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.6]" style={{ color: "#5E6472" }}>
                    {b.d}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <ValueProposition />

        {/* Diferencial */}
        <div className="mt-32">
          <h3 className="reveal text-balance text-center text-3xl font-semibold tracking-tightest md:text-5xl">
            <span className="text-gradient">Não coletamos opiniões.</span>
            <br />
            <span className="text-gradient-accent">Capturamos sinais do futuro.</span>
          </h3>

          <div className="reveal mt-14 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl glass p-8 md:p-10">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Não somos</div>
              <ul className="mt-6 space-y-3">
                {naoSomos.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-muted-foreground">
                    <span className="text-base text-destructive">✕</span>
                    <span className="line-through decoration-border">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-3xl glass p-8 md:p-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--color-accent)]/20 blur-3xl" />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">Somos</div>
                <ul className="mt-6 space-y-3">
                  {somos.map((x) => (
                    <li key={x} className="flex items-center gap-3">
                      <span className="text-base text-[var(--color-accent)]">✓</span>
                      <span className="font-medium">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="reveal mt-12 text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-[var(--color-accent-hover)] hover:shadow-glow"
            >
              Falar com nosso time
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const metrics = [
  { value: 3, suffix: "x", label: "mais rápido para identificar tendências" },
  { value: 80, suffix: "%", label: "de redução em decisões sem dados" },
  { value: 200, suffix: "+", label: "empresas já antecipando o mercado" },
];

const valueLines: { parts: { text: string; bold?: boolean }[] }[] = [
  { parts: [{ text: "Sua equipe para de " }, { text: "adivinhar", bold: true }, { text: " o que o cliente quer." }] },
  { parts: [{ text: "Seus produtos evoluem com base em " }, { text: "evidências reais", bold: true }, { text: "." }] },
  { parts: [{ text: "Suas decisões chegam " }, { text: "antes da concorrência", bold: true }, { text: " agir." }] },
  { parts: [{ text: "Seu negócio cresce com a " }, { text: "inteligência do mercado", bold: true }, { text: "." }] },
];

function ValueProposition() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState<number[]>(metrics.map(() => 0));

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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounts(metrics.map((m) => Math.round(m.value * eased)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const fadeStyle = (delay: number, translate = 0): React.CSSProperties => ({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : `translateY(${translate}px)`,
    transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
  });

  const gradientText: React.CSSProperties = {
    background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "transparent",
  };

  return (
    <div
      ref={ref}
      className="relative mt-32 overflow-hidden"
      style={{
        background: "#ECEAF3",
        padding: "80px 40px",
        borderRadius: "32px",
        marginLeft: "-32px",
        marginRight: "-32px",
        width: "calc(100% + 64px)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 55% 45% at 50% 0%, rgba(167,139,250,0.15) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <div
          style={{
            ...fadeStyle(100),
            color: "#8B5CF6",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          Para a sua empresa
        </div>
        <h3
          style={{
            ...fadeStyle(200, 16),
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            fontWeight: 800,
            color: "#1B1B21",
            lineHeight: 1.18,
            letterSpacing: "-0.02em",
          }}
        >
          Transforme a voz do cliente em <span style={gradientText}>vantagem de negócio.</span>
        </h3>
        <p
          style={{
            ...fadeStyle(350),
            fontSize: "15px",
            color: "#5E6472",
            lineHeight: 1.75,
            maxWidth: "480px",
            margin: "24px auto 56px",
          }}
        >
          Chega de tomar decisões no escuro. Com dados reais de quem usa seu produto, você age com precisão — e chega primeiro.
        </p>

        <div
          style={{
            ...fadeStyle(500),
            background: "#D9D6E5",
            borderRadius: "20px",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
          }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              style={{ background: "#FFFFFF", padding: "28px 20px", textAlign: "center" }}
            >
              <div
                style={{
                  ...gradientText,
                  fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {counts[i]}
                {m.suffix}
              </div>
              <div
                style={{
                  marginTop: "10px",
                  fontSize: "12px",
                  color: "#5E6472",
                  fontWeight: 500,
                  lineHeight: 1.5,
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeStyle(650),
            width: "48px",
            height: "2px",
            borderRadius: "2px",
            background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
            margin: "40px auto",
          }}
        />

        <div>
          {valueLines.map((line, i) => (
            <p
              key={i}
              className="value-line"
              style={{
                ...fadeStyle(800 + i * 130, 10),
                fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
                color: "#5E6472",
                lineHeight: 2.1,
                fontWeight: 400,
                transition: `opacity 0.6s ease ${800 + i * 130}ms, transform 0.6s ease ${800 + i * 130}ms, color 0.3s ease`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1B1B21")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#5E6472")}
            >
              {line.parts.map((p, j) =>
                p.bold ? (
                  <strong key={j} style={{ color: "#1B1B21", fontWeight: 700 }}>
                    {p.text}
                  </strong>
                ) : (
                  <span key={j}>{p.text}</span>
                )
              )}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
