import { useEffect, useRef, useState } from "react";
import { Wrench, GitBranch, Trophy, Lightbulb, Coins, Users, type LucideIcon } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/links";

const steps = [
  { n: "01", t: "Abra o WhatsApp." },
  { n: "02", t: "Tire uma foto ou envie uma imagem." },
  { n: "03", t: "Conte sua sugestão." },
  { n: "04", t: "Nossa IA analisa sua contribuição." },
  { n: "05", t: "Ganhe pontos por ideias aprovadas." },
];

const benefitCards: { n: string; title: string; subtitle: string; icon: LucideIcon }[] = [
  { n: "01", title: "Ajude a melhorar produtos que você usa.", subtitle: "Sua opinião direta sobre o que consome.", icon: Wrench },
  { n: "02", title: "Participe da criação de novas versões.", subtitle: "Influencie o próximo lançamento.", icon: GitBranch },
  { n: "03", title: "Contribua para a evolução de marcas.", subtitle: "Construa o futuro das empresas.", icon: Trophy },
  { n: "04", title: "Receba reconhecimento pelas suas ideias.", subtitle: "Destaque para contribuições relevantes.", icon: Lightbulb },
  { n: "05", title: "Acumule pontos e recompensas.", subtitle: "Troque por benefícios exclusivos.", icon: Coins },
  { n: "06", title: "Faça parte de uma comunidade inovadora.", subtitle: "Conecte-se com outros visionários.", icon: Users },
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
        <div className="mt-32" style={{ background: '#ECEAF3', padding: '56px 32px', marginLeft: '-32px', marginRight: '-32px', width: 'calc(100% + 64px)' }}>
          <div className="mx-auto max-w-[900px]">
            <h3
              className="reveal text-balance text-center font-bold"
              style={{
                fontSize: '36px',
                color: '#1B1B21',
                letterSpacing: '-0.5px',
                marginBottom: '48px',
                lineHeight: 1.15,
              }}
            >
              Sua experiência tem valor.
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {benefitCards.map((card, i) => (
                <div
                  key={i}
                  className="reveal group relative overflow-hidden rounded-[18px] bg-white transition"
                  style={{
                    border: '1px solid #D9D6E5',
                    padding: '28px 28px 32px',
                    boxShadow: '0 8px 30px rgba(124,58,237,0.06)',
                    transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 20px 48px rgba(124,58,237,0.13)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.06)';
                  }}
                >
                  <div
                    className="absolute bottom-0 right-0 pointer-events-none"
                    style={{
                      width: '120px',
                      height: '120px',
                      background: 'radial-gradient(circle at 100% 100%, rgba(167,139,250,0.10), transparent 70%)',
                    }}
                  />
                  <div className="relative">
                    <div
                      className="grid place-items-center"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                        boxShadow: '0 4px 14px rgba(124,58,237,0.22)',
                        marginBottom: '16px',
                      }}
                    >
                      <card.icon size={20} strokeWidth={1.5} color="#ffffff" />
                    </div>
                    <div
                      className="grid place-items-center font-bold"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '9999px',
                        background: 'rgba(124,58,237,0.12)',
                        fontSize: '11px',
                        color: '#7C3AED',
                        marginBottom: '14px',
                      }}
                    >
                      {card.n}
                    </div>
                    <h4
                      className="font-medium"
                      style={{ fontSize: '15px', color: '#1B1B21', marginBottom: '6px', lineHeight: 1.35 }}
                    >
                      {card.title}
                    </h4>
                    <p style={{ fontSize: '13px', color: '#5E6472', lineHeight: 1.5 }}>
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recompensas */}
        <div
          className="relative mt-32 overflow-hidden"
          style={{
            background: '#ECEAF3',
            padding: '96px 32px',
            marginLeft: '-32px',
            marginRight: '-32px',
            width: 'calc(100% + 64px)',
            borderRadius: '32px',
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(167,139,250,0.12) 0%, transparent 70%)',
            }}
          />
          <div className="relative mx-auto max-w-6xl">
            <div className="reveal text-center">
              <p
                style={{
                  color: '#8B5CF6',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em',
                  fontSize: '11px',
                  fontWeight: 600,
                }}
              >
                Recompensas
              </p>
              <h3
                className="mt-4 text-balance"
                style={{
                  color: '#1B1B21',
                  fontWeight: 800,
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                }}
              >
                Boas ideias merecem reconhecimento.
              </h3>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {rewards.map((r, i) => {
                const isPopular = r.p === 400;
                const delay = 150 + i * 100;
                return (
                  <div
                    key={r.p}
                    className="reward-card group relative cursor-pointer bg-white text-center"
                    style={{
                      borderRadius: '24px',
                      border: '1px solid #D9D6E5',
                      padding: '36px 24px',
                      boxShadow: '0 8px 30px rgba(124,58,237,0.06)',
                      transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                      animation: `reward-rise 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) both`,
                      animationDelay: `${delay}ms`,
                    }}
                  >
                    <div
                      aria-hidden
                      className="reward-glow pointer-events-none absolute inset-0"
                      style={{
                        borderRadius: '24px',
                        background:
                          'linear-gradient(135deg, rgba(124,58,237,0.07) 0%, rgba(167,139,250,0.07) 100%)',
                        opacity: 0,
                        transition: 'opacity 0.4s ease',
                      }}
                    />
                    {isPopular && (
                      <span
                        className="absolute"
                        style={{
                          top: '-12px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                          color: '#FFFFFF',
                          borderRadius: '100px',
                          fontSize: '10px',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          padding: '6px 14px',
                          whiteSpace: 'nowrap',
                          boxShadow: '0 4px 14px rgba(124,58,237,0.30)',
                          zIndex: 2,
                        }}
                      >
                        Mais popular
                      </span>
                    )}
                    <div className="relative">
                      <div
                        style={{
                          textTransform: 'uppercase',
                          color: '#8B5CF6',
                          letterSpacing: '0.15em',
                          fontSize: '10px',
                          fontWeight: 600,
                        }}
                      >
                        Pontos
                      </div>
                      <div
                        className="mt-3"
                        style={{
                          fontWeight: 800,
                          fontSize: 'clamp(3rem, 5vw, 4rem)',
                          lineHeight: 1,
                          letterSpacing: '-0.04em',
                          background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          color: 'transparent',
                        }}
                      >
                        {r.p}
                      </div>
                      <div
                        className="mx-auto mt-5"
                        style={{ width: '40px', height: '1px', background: '#D9D6E5' }}
                      />
                      <div
                        className="mt-5"
                        style={{ color: '#1B1B21', fontWeight: 600, fontSize: '15px' }}
                      >
                        R$ {r.v}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="reveal mt-14 text-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="reward-cta group inline-flex cursor-pointer items-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)',
                  borderRadius: '100px',
                  padding: '16px 40px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: '#FFFFFF',
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                Quero participar
                <span
                  className="reward-cta-arrow"
                  style={{ transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  →
                </span>
              </a>
            </div>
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
