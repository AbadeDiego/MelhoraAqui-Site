import { User, Building2, ArrowRight } from "lucide-react";

export function PathChoice() {
  return (
    <section className="relative px-6 py-24 md:py-36" style={{ backgroundColor: "#ECEAF3" }}>
      <div className="mx-auto max-w-[860px]">
        <div className="reveal grid gap-5 md:grid-cols-2">
          <PathCard
            icon={User}
            tag="Sou Consumidor"
            title="Transforme suas ideias em impacto e recompensas."
            subtitle="Compartilhe percepções pelo WhatsApp e ajude empresas a criar produtos melhores."
            cta="Quero Participar"
            href="#consumidor"
          />
          <PathCard
            icon={Building2}
            tag="Sou Empresa"
            title="Transforme opiniões em vantagem competitiva."
            subtitle="Receba insights valiosos dos consumidores e inove com dados reais."
            cta="Quero Conhecer"
            href="#empresa"
          />
        </div>
      </div>
    </section>
  );
}

function PathCard({
  icon: Icon,
  tag,
  title,
  subtitle,
  cta,
  href,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  tag: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-[#D9D6E5] bg-white p-9 transition-all hover:-translate-y-[6px] md:p-10"
      style={{
        boxShadow: "0 8px 30px rgba(124,58,237,0.06)",
        transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
        transitionDuration: "0.35s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 20px 48px rgba(124,58,237,0.13)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 30px rgba(124,58,237,0.06)";
      }}
    >
      {/* Icon */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-[14px]"
        style={{
          background: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)",
          boxShadow: "0 4px 16px rgba(124,58,237,0.25)",
        }}
      >
        <Icon className="h-5 w-5 text-white" strokeWidth={1.5} />
      </div>

      {/* Badge */}
      <div
        className="mt-6 inline-flex w-fit items-center rounded-full text-[10px] font-semibold uppercase text-white"
        style={{
          background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
          letterSpacing: "0.13em",
          padding: "4px 12px 3px",
        }}
      >
        {tag}
      </div>

      {/* Headline */}
      <h3
        className="mt-4 font-bold text-[#1B1B21]"
        style={{
          fontSize: "26px",
          lineHeight: 1.2,
          letterSpacing: "-0.3px",
        }}
      >
        {title}
      </h3>

      {/* Subtitle */}
      <p
        className="mt-3"
        style={{
          fontSize: "14px",
          color: "#5E6472",
          lineHeight: 1.6,
        }}
      >
        {subtitle}
      </p>

      {/* CTA */}
      <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED]">
        {cta}
        <ArrowRight
          size={14}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </div>
    </a>
  );
}
