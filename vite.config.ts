import qr from "qrcode-generator";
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
  ClipboardList,
  CirclePlay,
  Download,
  Plus,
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
  ClipboardList,
  CirclePlay,
  Download,
  Plus,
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
const title = "Melhora Aqui | Ganhe pontos e resgate por Pix";
const description =
  "Baixe o Melhora Aqui. Sugira melhorias em qualquer produto, cumpra missões, responda a pesquisas e assista a anúncios para ganhar pontos e trocar por dinheiro.";
const apple = "https://apps.apple.com/us/app/melhora-aqui/id6824040974";
const google = "https://play.google.com/store/apps/details?id=br.com.melhoraaqui&hl=en-US";
function code(url: string) {
  const q = qr(0, "M");
  q.addData(url);
  q.make();
  return '<img alt="" src="' + q.createDataURL(6, 24) + '">';
}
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
            .replaceAll("@apple", apple)
            .replaceAll("@google", google.replaceAll("&", "&amp;"))
            .replaceAll("@qrIOS", code(apple))
            .replaceAll("@qrAndroid", code(google))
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
