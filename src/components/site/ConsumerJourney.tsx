import { WHATSAPP_URL } from "@/lib/links";

const steps = [
  { n: "01", t: "Abra o WhatsApp." },
  { n: "02", t: "Tire uma foto ou envie uma imagem." },
  { n: "03", t: "Conte sua sugestão." },
  { n: "04", t: "Nossa IA analisa sua contribuição." },
  { n: "05", t: "Ganhe pontos por ideias aprovadas." },
];

const benefits = [
  "Ajude a melhorar produtos que você usa.",
  "Participe da criação de novas versões.",
  "Contribua para a evolução de marcas.",
  "Receba reconhecimento pelas suas ideias.",
  "Acumule pontos e recompensas.",
  "Faça parte de uma comunidade inovadora.",
];

const rewards = [
  { p: 100, v: 10 },
  { p: 180, v: 20 },
  { p: 400, v: 50 },
  { p: 750, v: 100 },
];

export function ConsumerJourney() {
  return (
    <section id="consumidor" className="relative px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            Para você
          </div>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tightest md:text-6xl">
            <span className="text-gradient">Você usa. Você percebe.</span>
            <br />
            <span className="text-muted-foreground">Você melhora.</span>
          </h2>
          <p className="mt-5 text-pretty text-muted-foreground md:text-lg">
            Todos os dias você encontra oportunidades de melhoria em produtos e experiências
            que fazem parte da sua rotina. Agora essas ideias podem gerar impacto real.
          </p>
        </div>

        {/* Como funciona */}
        <div id="como-funciona" className="mt-24 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Como funciona</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tightest md:text-5xl">
              Leva menos de <span className="text-gradient-accent">30 segundos</span>.
            </h3>
            <ol className="mt-10 space-y-5">
              {steps.map((s) => (
                <li key={s.n} className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full glass text-xs font-medium">
                    {s.n}
                  </span>
                  <span className="text-base text-foreground/90 md:text-lg">{s.t}</span>
                </li>
              ))}
            </ol>
          </div>

          <WhatsappPreview />
        </div>

        {/* Benefícios */}
        <div className="mt-32">
          <h3 className="reveal text-balance text-center text-3xl font-semibold tracking-tightest md:text-5xl">
            <span className="text-gradient">Sua experiência tem valor.</span>
          </h3>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <div key={i} className="reveal glass rounded-2xl p-6 shadow-card transition-all hover:-translate-y-0.5 hover:bg-card">
                <div className="mb-4 grid h-9 w-9 place-items-center rounded-xl bg-[var(--color-accent)]/10 text-xs font-medium text-[var(--color-accent)]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">{b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recompensas */}
        <div className="mt-32">
          <div className="reveal text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Recompensas</p>
            <h3 className="mt-3 text-balance text-3xl font-semibold tracking-tightest md:text-5xl">
              <span className="text-gradient">Boas ideias merecem reconhecimento.</span>
            </h3>
          </div>
          <div className="reveal mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rewards.map((r) => (
              <div key={r.p} className="group relative overflow-hidden rounded-2xl glass p-8 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--color-accent)]/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
                <div className="relative">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Pontos</div>
                  <div className="mt-2 text-5xl font-semibold tracking-tightest text-gradient-accent">{r.p}</div>
                  <div className="mt-4 h-px w-12 mx-auto bg-border" />
                  <div className="mt-4 text-lg font-medium">R$ {r.v}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal mt-12 text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-[var(--color-accent-hover)] hover:scale-[1.02] hover:shadow-glow"
            >
              Quero participar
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

function WhatsappPreview() {
  return (
    <div className="reveal relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-accent-soft)]/15 blur-2xl" />
      <div className="relative rounded-[2.5rem] glass-strong p-3 shadow-elegant">
        <div className="rounded-[2rem] bg-card p-5">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-accent)]/15 text-sm">
              ✨
            </div>
            <div>
              <div className="text-sm font-medium">MelhoraAqui</div>
              <div className="text-[10px] text-[var(--color-whatsapp)]">online</div>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <Bubble side="left">Olá! Tem alguma ideia hoje?</Bubble>
            <Bubble side="right">📷 Foto enviada</Bubble>
            <Bubble side="right">A embalagem podia ser reciclável e abrir mais fácil.</Bubble>
            <Bubble side="left">Recebido. Analisando com IA…</Bubble>
            <Bubble side="left" accent>+ 25 pontos ◆ Ideia aprovada</Bubble>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubble({
  children, side, accent,
}: { children: React.ReactNode; side: "left" | "right"; accent?: boolean }) {
  const isRight = side === "right";
  return (
    <div className={`flex ${isRight ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
          isRight
            ? "bg-[var(--color-whatsapp)] text-[var(--color-whatsapp-foreground)]"
            : accent
              ? "bg-gradient-to-br from-[var(--color-accent)]/15 to-[var(--color-accent-soft)]/15 text-foreground border border-[var(--color-accent)]/20"
              : "bg-muted text-foreground/90"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
