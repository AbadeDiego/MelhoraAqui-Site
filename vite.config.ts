import { defineConfig } from "vite";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  Pause,
  Play,
  Menu,
  X,
  Lightbulb,
  Camera,
  MessageCircle,
  Sparkles,
  Gift,
  Plus,
  ChartNoAxesCombined,
  ScanSearch,
  Check,
  ChevronDown,
  Target,
} from "lucide";
const icons = {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  Pause,
  Play,
  Menu,
  X,
  Lightbulb,
  Camera,
  MessageCircle,
  Sparkles,
  Gift,
  Plus,
  ChartNoAxesCombined,
  ScanSearch,
  Check,
  ChevronDown,
  Target,
};
function icon(key: keyof typeof icons) {
  const content = icons[key]
    .map(
      ([tag, props]) =>
        "<" +
        tag +
        " " +
        Object.entries(props)
          .map(([k, v]) => k + '="' + v + '"')
          .join(" ") +
        "/>",
    )
    .join("");
  return (
    '<svg aria-hidden="true" class="icon ' +
    key +
    '" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    content +
    "</svg>"
  );
}
const site = new URL(process.env.SITE_URL || "https://www.melhoraaqui.com.br").origin + "/";
const title = "Melhora Aqui | Sugira melhorias e ganhe pontos";
const description =
  "Envie sugestões de produtos pelo WhatsApp e ganhe pontos por ideias aprovadas. Conheça também a análise de sugestões para empresas.";
export default defineConfig({
  plugins: [
    {
      name: "pagina-institucional",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html
            .replaceAll("@site/", site)
            .replaceAll("@title", title)
            .replaceAll("@description", description)
            .replaceAll("@whatsapp", "https://wa.me/554188588394")
            .replace(/@icon\((\w+)\)/g, (_, name: keyof typeof icons) => icon(name));
        },
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: "User-agent: *\nAllow: /\nSitemap: " + site + "sitemap.xml\n",
        });
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source:
            '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
            site +
            "</loc></url></urlset>",
        });
      },
    },
  ],
});
