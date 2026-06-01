import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/links";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
          scrolled ? "glass-strong shadow-elegant" : ""
        }`}
        style={{ width: scrolled ? "min(92%, 64rem)" : "min(96%, 72rem)" }}
      >
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-accent)] animate-pulse-glow" />
          MelhoraAqui
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#consumidor" className="transition hover:text-foreground">Consumidor</a>
          <a href="#empresa" className="transition hover:text-foreground">Empresa</a>
          <a href="#como-funciona" className="transition hover:text-foreground">Como funciona</a>
          <a href="#visao" className="transition hover:text-foreground">Visão</a>
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:bg-[var(--color-accent-hover)]"
        >
          Participar
        </a>
      </div>
    </header>
  );
}
