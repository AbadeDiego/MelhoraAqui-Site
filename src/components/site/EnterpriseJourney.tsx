// WHATSAPP_URL removed (CTA no longer used)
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

        <Differential />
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

function Differential() {
  const ref = useRef<HTMLDivElement>(null);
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

  const fade = (delay: number, x = 0, y = 0): React.CSSProperties => ({
    opacity: inView ? 1 : 0,
    transform: inView ? "translate(0,0)" : `translate(${x}px, ${y}px)`,
    transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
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
          background: "radial-gradient(ellipse 55% 40% at 50% 0%, rgba(167,139,250,0.14) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl">
        <h3
          className="text-balance text-center"
          style={{
            fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)",
            fontWeight: 800,
            color: "#1B1B21",
            lineHeight: 1.18,
            letterSpacing: "-0.02em",
            marginBottom: "48px",
          }}
        >
          <span style={fade(100, 0, 14)} className="inline-block">
            Não coletamos opiniões.
          </span>
          <br />
          <span style={{ ...fade(220, 0, 14), ...gradientText }} className="inline-block">
            Capturamos sinais do futuro.
          </span>
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <ComparisonCard
            tag="Não somos"
            tagColor="#E57373"
            items={naoSomos}
            inView={inView}
            cardDelay={380}
            itemBaseDelay={600}
            itemStep={90}
            slideFrom={-8}
            iconSymbol="✕"
            iconBg="rgba(229,115,115,0.12)"
            iconColor="#E57373"
            textColor="#5E6472"
            textWeight={500}
          />
          <ComparisonCard
            tag="Somos"
            tagColor="#8B5CF6"
            items={somos}
            inView={inView}
            cardDelay={500}
            itemBaseDelay={650}
            itemStep={80}
            slideFrom={8}
            iconSymbol="✓"
            iconBg="linear-gradient(135deg, rgba(124,58,237,0.12), rgba(167,139,250,0.14))"
            iconColor="#7C3AED"
            textColor="#1B1B21"
            textWeight={600}
          />
        </div>
      </div>
    </div>
  );
}

function ComparisonCard({
  tag,
  tagColor,
  items,
  inView,
  cardDelay,
  itemBaseDelay,
  itemStep,
  slideFrom,
  iconSymbol,
  iconBg,
  iconColor,
  textColor,
  textWeight,
}: {
  tag: string;
  tagColor: string;
  items: string[];
  inView: boolean;
  cardDelay: number;
  itemBaseDelay: number;
  itemStep: number;
  slideFrom: number;
  iconSymbol: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  textWeight: number;
}) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "#FFFFFF",
        border: `1px solid ${hover ? "#C4B5FD" : "#D9D6E5"}`,
        borderRadius: "20px",
        padding: "32px 28px",
        boxShadow: hover ? "0 16px 50px rgba(124,58,237,0.11)" : "0 8px 30px rgba(124,58,237,0.06)",
        transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(18px)",
        transitionDelay: `${cardDelay}ms`,
      }}
    >
      <div
        style={{
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: tagColor,
          marginBottom: "24px",
        }}
      >
        {tag}
      </div>
      <ul>
        {items.map((x, i) => {
          const delay = itemBaseDelay + i * itemStep;
          const isLast = i === items.length - 1;
          return (
            <li
              key={x}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 0",
                borderBottom: isLast ? "none" : "1px solid #F0EEF8",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateX(0)" : `translateX(${slideFrom}px)`,
                transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
              }}
            >
              <span
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  background: iconBg,
                  color: iconColor,
                  fontSize: "11px",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {iconSymbol}
              </span>
              <span style={{ fontSize: "14px", color: textColor, fontWeight: textWeight }}>{x}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
