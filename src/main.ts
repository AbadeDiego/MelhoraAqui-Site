const one = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const all = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
const menu = one("#menu");
function toggleMenu(open: boolean) {
  menu.setAttribute("aria-expanded", String(open));
  one("nav").classList.toggle("open", open);
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target as Node)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
one("header").addEventListener("focusout", (e) => {
  if (!one("header").contains(e.relatedTarget as Node)) toggleMenu(false);
});
const hero = one("#top");
const slides = all(".slide"),
  tracks = all(".tracks button");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let current = 0,
  paused = motion.matches,
  visible = true,
  remaining = 7000,
  started = 0,
  timer = 0;
function schedule() {
  if (timer) {
    clearTimeout(timer);
    remaining -= performance.now() - started;
    timer = 0;
  }
  const run = !paused && visible && !document.hidden;
  if (run) {
    started = performance.now();
    timer = window.setTimeout(() => show(current + 1), remaining);
  }
  hero.style.setProperty("--play", run ? "running" : "paused");
  hero.classList.toggle("paused", paused);
  one("#pause").setAttribute("aria-label", paused ? "Reproduzir carrossel" : "Pausar carrossel");
}
function photo(i: number) {
  const tpl = document.querySelectorAll(".photos template")[i - 1] as
    HTMLTemplateElement | undefined;
  if (tpl?.content.firstElementChild) {
    const picture = tpl.content.firstElementChild as HTMLElement;
    picture.dataset.slide = String(i);
    tpl.after(picture);
  }
}
function show(i: number) {
  if (timer) clearTimeout(timer);
  timer = 0;
  remaining = 7000;
  current = (i + slides.length) % slides.length;
  photo(current);
  all(".photos picture").forEach((p) =>
    p.classList.toggle("current", Number(p.dataset.slide || 0) === current),
  );
  slides.forEach((s, n) => {
    s.hidden = n !== current;
    tracks[n].setAttribute("aria-current", String(n === current));
  });
  one(".bubble").hidden = current !== 0;
  schedule();
}
tracks.forEach(
  (el, i) =>
    (el.onclick = () => {
      if (i !== current) show(i);
    }),
);
one("#next").onclick = () => show(current + 1);
one("#prev").onclick = () => show(current - 1);
one("#pause").onclick = () => {
  paused = !paused;
  schedule();
};
one(".copy").addEventListener("focusin", () => {
  paused = true;
  schedule();
});
motion.onchange = () => {
  paused = motion.matches;
  schedule();
};
document.addEventListener("visibilitychange", schedule);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(hero);
let start: Touch | undefined;
hero.ontouchstart = (e) => {
  start = e.touches[0];
};
hero.ontouchend = (e) => {
  if (!start) return;
  const dx = start.clientX - e.changedTouches[0].clientX;
  if (Math.abs(dx) > Math.max(44, Math.abs(start.clientY - e.changedTouches[0].clientY)))
    show(current + Math.sign(dx));
  start = undefined;
};
show(0);
setTimeout(() => {
  if (visible && !paused && !document.hidden) photo(1);
}, 4500);
const steps = all(".steps button");
let step = 0;
function select(n: number) {
  step = n % steps.length;
  steps.forEach((el, i) => el.setAttribute("aria-pressed", String(step === i)));
  one("#message").textContent = steps[step].dataset.msg!;
}
steps.forEach((el, n) => (el.onclick = () => select(n)));
one(".example button").onclick = () => select(step + 1);
select(0);
const input = one<HTMLInputElement>("#points");
const options = all(".options button");
function simulate() {
  const points = input.valueAsNumber;
  const next = options.find((o) => Number(o.dataset.p) > points);
  const best = options.filter((o) => Number(o.dataset.p) <= points).at(-1);
  options.forEach((o) => o.classList.toggle("chosen", o === best));
  one("#value").textContent = points + (points === 1 ? " ponto" : " pontos");
  const delta = Number(next?.dataset.p) - points;
  one("#result").textContent =
    (best ? "Troca de R$ " + best.dataset.v + ". " : "") +
    (next
      ? (delta === 1 ? "Falta 1 ponto" : "Faltam " + delta + " pontos") +
        " para R$ " +
        next.dataset.v +
        "."
      : "Você atingiu a maior faixa da tabela.");
}
options.forEach(
  (o) =>
    (o.onclick = () => {
      input.value = o.dataset.p!;
      simulate();
    }),
);
input.oninput = simulate;
simulate();
const reveal = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.remove("waiting");
      reveal.unobserve(e.target);
    }
  }),
);
all(".block").forEach((el) => {
  if (el.getBoundingClientRect().top > innerHeight) {
    el.classList.add("waiting");
    reveal.observe(el);
  }
});
