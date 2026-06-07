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
        <ComoFunciona />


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

function ComoFunciona() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [visibleMsgs, setVisibleMsgs] = useState<number[]>([]);
  const [showTyping, setShowTyping] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const el = rootRef.current;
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
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const startCycle = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActive((a) => (a + 1) % steps.length);
    }, 2000);
  };

  useEffect(() => {
    if (!inView) return;
    startCycle();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [inView]);

  useEffect(() => {
    if (!inView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (delay: number, fn: () => void) => timers.push(setTimeout(fn, delay));
    schedule(800, () => setVisibleMsgs((m) => [...m, 1]));
    schedule(1400, () => setVisibleMsgs((m) => [...m, 2]));
    schedule(1900, () => setVisibleMsgs((m) => [...m, 3]));
    schedule(2500, () => setShowTyping(true));
    schedule(3200, () => {
      setShowTyping(false);
      setVisibleMsgs((m) => [...m, 4]);
    });
    schedule(4000, () => setVisibleMsgs((m) => [...m, 5]));
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const handleStepClick = (i: number) => {
    setActive(i);
    startCycle();
  };

  return (
    <div
      id="como-funciona"
      ref={rootRef}
      className="relative mt-24 overflow-hidden"
      style={{
        background: '#ECEAF3',
        padding: '64px 36px',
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
            'radial-gradient(ellipse 50% 50% at 100% 0%, rgba(167,139,250,0.16) 0%, transparent 70%)',
        }}
      />
      <div
        className="relative mx-auto grid max-w-5xl items-center gap-12"
        style={{ gridTemplateColumns: '1fr', }}
      >
        <div className="grid items-center gap-12 lg:[grid-template-columns:1fr_1fr]">
          {/* LEFT */}
          <div>
            <p
              style={{
                color: '#8B5CF6',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                fontSize: '11px',
                fontWeight: 600,
                marginBottom: '16px',
                opacity: inView ? 1 : 0,
                transition: 'opacity 0.6s ease',
                transitionDelay: '100ms',
              }}
            >
              Como funciona
            </p>
            <h3
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                fontWeight: 800,
                color: '#1B1B21',
                lineHeight: 1.18,
                marginBottom: '40px',
                letterSpacing: '-0.02em',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(14px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease',
                transitionDelay: '200ms',
              }}
            >
              Leva menos de{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #7C3AED, #A78BFA)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                30 segundos.
              </span>
            </h3>
            <ul className="flex flex-col gap-1">
              {steps.map((s, i) => {
                const isActive = i === active;
                return (
                  <li
                    key={s.n}
                    onClick={() => handleStepClick(i)}
                    className="step-row cursor-pointer"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '14px 16px',
                      borderRadius: '14px',
                      background: isActive ? '#FFFFFF' : 'transparent',
                      boxShadow: isActive ? '0 4px 20px rgba(124,58,237,0.09)' : 'none',
                      transition: 'background 0.3s ease, box-shadow 0.3s ease, opacity 0.5s ease, transform 0.5s ease',
                      opacity: inView ? 1 : 0,
                      transform: inView ? 'translateX(0)' : 'translateX(-12px)',
                      transitionDelay: `${300 + i * 100}ms`,
                    }}
                  >
                    <span
                      className="grid shrink-0 place-items-center"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        fontSize: '11px',
                        fontWeight: 700,
                        background: isActive
                          ? 'linear-gradient(135deg, #7C3AED, #A78BFA)'
                          : 'rgba(124,58,237,0.08)',
                        color: isActive ? '#FFFFFF' : '#8B5CF6',
                        transition: 'background 0.3s ease, color 0.3s ease',
                      }}
                    >
                      {s.n}
                    </span>
                    <span
                      style={{
                        fontSize: '14px',
                        lineHeight: 1.5,
                        color: isActive ? '#1B1B21' : '#5E6472',
                        fontWeight: isActive ? 600 : 500,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {s.t}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT - Chat mockup */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              transitionDelay: '350ms',
            }}
          >
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #D9D6E5',
                borderRadius: '24px',
                padding: '20px',
                boxShadow: '0 20px 60px rgba(124,58,237,0.13)',
                maxWidth: '300px',
                margin: '0 auto',
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-3" style={{ paddingBottom: '14px', borderBottom: '1px solid #F0EEF8', marginBottom: '16px' }}>
                <div
                  className="grid place-items-center"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #7C3AED, #A78BFA)',
                    color: '#fff',
                    fontSize: '14px',
                  }}
                >
                  ✦
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#1B1B21' }}>MelhoraAqui</div>
                  <div style={{ fontSize: '11px', color: '#7C3AED', fontWeight: 500 }}>online</div>
                </div>
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#4CAF50',
                    boxShadow: '0 0 0 2px rgba(76,175,80,0.2)',
                  }}
                />
              </div>

              {/* Messages */}
              <div className="flex flex-col gap-2">
                <ChatMsg show={visibleMsgs.includes(1)} variant="received">
                  Olá! Tem alguma ideia hoje? 💡
                </ChatMsg>
                <ChatMsg show={visibleMsgs.includes(2)} variant="sent">
                  📸 Foto enviada
                </ChatMsg>
                <ChatMsg show={visibleMsgs.includes(3)} variant="sent">
                  A embalagem poderia ser reciclável e abrir mais fácil.
                </ChatMsg>
                {showTyping && (
                  <div
                    className="flex items-center gap-1"
                    style={{
                      background: '#F4F3F8',
                      padding: '10px 13px',
                      borderRadius: '16px',
                      borderBottomLeftRadius: '4px',
                      alignSelf: 'flex-start',
                      animation: 'fade-in 0.3s ease',
                    }}
                  >
                    <span className="typing-dot" style={{ animationDelay: '0s' }} />
                    <span className="typing-dot" style={{ animationDelay: '0.15s' }} />
                    <span className="typing-dot" style={{ animationDelay: '0.3s' }} />
                  </div>
                )}
                <ChatMsg show={visibleMsgs.includes(4)} variant="system">
                  Recebido. Analisando com IA...
                </ChatMsg>
                <ChatMsg show={visibleMsgs.includes(5)} variant="reward">
                  ✦ +25 pontos — Ideia aprovada!
                </ChatMsg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatMsg({
  show,
  variant,
  children,
}: {
  show: boolean;
  variant: 'received' | 'sent' | 'system' | 'reward';
  children: React.ReactNode;
}) {
  const base: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 1.5,
    borderRadius: '16px',
    padding: '9px 13px',
    maxWidth: '80%',
    opacity: show ? 1 : 0,
    transform: show ? 'translateY(0)' : 'translateY(6px)',
    transition: 'opacity 0.4s ease, transform 0.4s ease',
  };
  const variants: Record<string, React.CSSProperties> = {
    received: {
      background: '#F4F3F8',
      color: '#1B1B21',
      alignSelf: 'flex-start',
      borderBottomLeftRadius: '4px',
    },
    sent: {
      background: 'linear-gradient(135deg, #7C3AED, #8B5CF6)',
      color: '#fff',
      alignSelf: 'flex-end',
      borderBottomRightRadius: '4px',
    },
    system: {
      background: 'rgba(124,58,237,0.08)',
      color: '#7C3AED',
      fontSize: '11px',
      fontWeight: 600,
      borderRadius: '10px',
      alignSelf: 'flex-start',
    },
    reward: {
      background: 'linear-gradient(135deg, rgba(124,58,237,0.10), rgba(167,139,250,0.12))',
      color: '#7C3AED',
      fontSize: '11px',
      fontWeight: 700,
      borderRadius: '10px',
      alignSelf: 'flex-start',
    },
  };
  if (!show && variant !== 'received') {
    // still render to preserve layout? Hide entirely to avoid empty space
    return null;
  }
  if (!show) return null;
  return <div style={{ ...base, ...variants[variant] }}>{children}</div>;
}

