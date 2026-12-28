"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, categories } from "@/data/projects";
import Image from "next/image";

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0); const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1200); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}
/** Grade-tinted print banner per project: accent radial + registration grid + oversized index. */
function Thumb({ glyph, tall = false, wide = false }: { glyph: string; tall?: boolean; wide?: boolean }) {
  return (
    <div aria-hidden
      className={`thumb ${wide ? "h-full min-h-[280px]" : tall ? "h-40 sm:h-44" : "h-24"}`}
      style={{ background: "radial-gradient(120% 160% at 12% 0%, var(--accent) 0%, var(--accent-deep) 45%, var(--plate) 100%)" }}>
      <span className={`glyph ${tall || wide ? "text-7xl" : "text-6xl"}`}>{glyph}</span>
    </div>
  );
}

export default function Portfolio() {
  useReveal();
  const [cat, setCat] = useState<string>("All");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [faq, setFaq] = useState(0);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on(); addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const par = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach(el => {
        el.style.translate = `0 ${Math.min(scrollY, innerHeight) * Number(el.dataset.parallax)}px`;
      });
    };
    par(); addEventListener("scroll", par, { passive: true });
    addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", on); removeEventListener("scroll", par); removeEventListener("keydown", esc); };
  }, []);
  const [q, setQ] = useState("");
  const featured = projects.filter(p => p.featured);
  const shown = useMemo(() => projects.filter(p =>
    (cat === "All" || p.category === cat) &&
    (p.title + p.desc + p.stack.join(" ")).toLowerCase().includes(q.toLowerCase())), [cat, q]);

  return (
    <main className="relative">
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "backdrop-blur-xl border-b border-[var(--line)]" : "bg-transparent"}`}
        style={scrolled ? { backgroundColor: "color-mix(in srgb, var(--bg) 86%, transparent)" } : undefined}>
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between" aria-label="Main">
          <a href="#top" className="font-bold tracking-tight text-lg text-[var(--ink)]">Tanim&nbsp;Tasnam<span className="text-[var(--bg)] bg-[var(--ink)] rounded px-1 ml-1.5 font-mono text-sm align-middle">®</span></a>
          <div className="hidden md:flex gap-7 text-sm font-medium text-[var(--ink)]">
            <a className="hover:opacity-70 transition-opacity" href="#flagships">Flagships</a>
            <a className="hover:opacity-70 transition-opacity" href="#projects">Projects</a>
            <a className="hover:opacity-70 transition-opacity" href="#stack">Stack</a>
            <a className="hover:opacity-70 transition-opacity" href="#contact">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="w-10 h-10 grid place-items-center rounded-full border border-[var(--line)] text-[var(--ink)] text-lg leading-none">≡</button>
          </div>
        </nav>
      </header>
      {menu && (
        <div className="fixed inset-0 z-[60] bg-[var(--plate)] text-[var(--plate-ink)] overflow-auto" role="dialog" aria-modal="true" aria-label="Menu">
          <Image src="/tanim-cutout.png" alt="" aria-hidden width={881} height={1006} className="pointer-events-none absolute -left-24 bottom-0 h-[92%] w-auto opacity-[.13] grayscale" />
          <div aria-hidden className="pointer-events-none absolute left-[52%] top-28 hidden flex-col gap-16 text-xl font-light opacity-70 md:flex"><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span></div>
          <div className="max-w-6xl mx-auto px-5 py-6 flex items-center justify-between">
            <span className="font-bold text-lg">Tanim Tasnam</span>
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="w-11 h-11 grid place-items-center rounded-full border border-[var(--line)] text-xl hover:border-[var(--accent)]">✕</button>
          </div>
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[1.4fr_.6fr] gap-12 pb-16 pt-6 relative">
            <span className="plus left-5 top-0" aria-hidden>+</span><span className="plus right-5 top-24" aria-hidden>+</span>
            <nav className="flex flex-col gap-1" aria-label="Overlay">
              {[["HOME", "#top"], ["FLAGSHIPS", "#flagships"], ["PROJECTS", "#projects"], ["STACK", "#stack"], ["CONTACT", "#contact"]].map(([t, h]) => (
                <a key={t} href={h} onClick={() => setMenu(false)} className="menu-link pl-4 text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[1.05]">{t}</a>
              ))}
            </nav>
            <div className="text-[var(--plate-mut)] space-y-6 md:pt-4">
              <div><p className="eyebrow">Developer</p><p className="text-[var(--plate-ink)] text-lg font-semibold mt-2">A D M Tanim Tasnam</p><p>Full-stack &amp; AI · Seoul, South Korea</p></div>
              <div><p className="eyebrow">GitHub</p><a className="block text-[var(--plate-ink)] mt-2 underline decoration-[var(--accent)] decoration-2 underline-offset-4" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a></div>
              <div><p className="eyebrow">Proof</p><p className="mt-2">18 public projects · tests + CI · live demos &amp; screenshots</p></div>
            </div>
          </div>
        </div>
      )}

      {/* ——— Hero: demo layering — grid z0 · ghost TANIM z1 · cutout z2 ·
          huge foreground name z3 overlapping portrait · intro/cards z4 ——— */}
      <section id="top" className="relative overflow-hidden bg-[var(--hero)] text-[var(--hero-ink)]">
        <div className="gridbg absolute inset-0 z-0" aria-hidden />
        <span className="plus left-[7%] top-28 z-[4] text-xl" aria-hidden>+</span>
        <span className="plus left-[46%] top-24 z-[4] text-xl" aria-hidden>+</span>
        <span className="plus right-[6%] top-28 z-[4] text-xl" aria-hidden>+</span>
        <span className="plus left-[12%] bottom-[30%] z-[4] text-xl" aria-hidden>+</span>
        <span className="plus right-[14%] bottom-[42%] z-[4] text-xl" aria-hidden>+</span>

        <div className="relative mx-auto h-[100svh] min-h-[640px] max-w-[1440px]">
          {/* z1 — giant ghost name BEHIND the portrait */}
          <p data-parallax="0.18" className="ghost ghost-fill absolute left-1/2 top-[7%] z-[1] -translate-x-1/2 text-[30vw] lg:top-[4%] lg:text-[23vw]" aria-hidden>TANIM</p>
          {/* z2 — portrait cutout, center layer */}
          <Image src="/tanim-cutout.png" alt="Cutout portrait of A D M Tanim Tasnam" width={881} height={1006} priority
            data-parallax="0.06" className="hero-rise absolute bottom-0 left-[60%] z-[2] h-[60%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_36px_48px_rgba(0,0,0,.38)] sm:left-[57%] lg:left-[56%] lg:h-[94%]" />

          {/* z4 — small intro, top-left (micro uppercase, like the demo) */}
          <div className="absolute left-5 top-24 z-[4] max-w-[15rem] sm:left-8 lg:left-16 lg:top-36 lg:max-w-[17rem]">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hero-border)] bg-[var(--hero-pill)] px-3 py-1.5 font-mono text-[10px] text-[var(--hero-ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--hero-ink)] animate-pulse" aria-hidden />
              Seoul — open to roles
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase leading-[1.7] tracking-[.08em] text-[var(--hero-ink)]">
              I build full-stack &amp; AI systems that are simple, smart and impactful — rebuilt from primitives, shipped with proof.
            </p>
            <a href="#flagships" className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[.22em] text-[var(--hero-ink-soft)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--hero-ink)]">Explore flagships ↓</a>
          </div>

          {/* z4 — floating project thumb, white frame, overlapping portrait edge */}
          <a href="https://github.com/ShadowLee11/redis-from-scratch" target="_blank" rel="noreferrer"
            className="absolute right-4 top-[27%] z-[4] block w-32 bg-[#faf6ee] p-2 pb-2.5 shadow-[0_24px_50px_rgba(0,0,0,.35)] transition-transform hover:-translate-y-1 sm:right-[6%] lg:right-[8%] lg:top-[19%] lg:w-44">
            <span className="thumb block h-28 lg:h-40" style={{ background: "radial-gradient(120% 160% at 12% 0%, var(--accent) 0%, var(--accent-deep) 45%, var(--plate) 100%)" }}>
              <span className="glyph text-6xl">01</span>
            </span>
            <span className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[.14em] text-[#4a4038]">
              <span>Redis from scratch</span><span aria-hidden>↗</span>
            </span>
          </a>

          {/* z4 — black mini card: avatar + Let's Talk, bottom-right over portrait */}
          <a href="#contact"
            className="hero-plate absolute bottom-[24%] right-4 z-[4] flex items-center gap-3 rounded-md py-2 pl-2 pr-2 transition-transform hover:-translate-y-1 sm:right-[6%] lg:bottom-[7%] lg:right-[6%]">
            <Image src="/tanim.jpg" alt="" width={881} height={1006} className="h-11 w-11 rounded-sm object-cover object-top lg:h-14 lg:w-14" />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[.18em] text-[var(--plate-mut)]">Let&apos;s talk</span>
              <span className="block text-sm font-bold leading-tight lg:text-base">A D M Tanim Tasnam</span>
              <span className="block font-mono text-[9px] uppercase tracking-[.14em] text-[var(--plate-mut)]">Full-stack &amp; AI · Seoul</span>
            </span>
            <span aria-hidden className="ml-2 grid h-8 w-8 place-items-center rounded-sm bg-[var(--paper)] text-base text-[var(--paper-ink)]">↗</span>
          </a>

          {/* z3 — huge foreground name, bottom-left, OVERLAPPING portrait lower body */}
          <h1 className="hero-name absolute bottom-5 left-5 z-[3] font-extrabold uppercase leading-[.84] tracking-tight sm:left-8 lg:bottom-8 lg:left-14">
            <span className="mb-2 block font-mono text-[10px] font-medium tracking-[.3em] lg:text-xs">©2026 — A D M</span>
            <span className="block text-[17.5vw] lg:text-[9rem] xl:text-[10.5rem]">Tanim</span>
            <span className="block text-[17.5vw] lg:text-[9rem] xl:text-[10.5rem]">Tasnam<span className="align-top text-[.32em]">®</span></span>
          </h1>
          <p className="absolute bottom-6 right-5 z-[4] hidden font-mono text-[10px] uppercase tracking-[.22em] text-[var(--hero-ink-soft)] md:block lg:right-16">
            Builds systems that <span className="serif-it normal-case tracking-normal">ship</span> — Seoul, South Korea
          </p>
        </div>

      </section>

      {/* ——— Stack marquee (demo's logo strip, truthful: tools actually used) ——— */}
      <div className="overflow-hidden border-b border-[var(--paper-line)] bg-[var(--paper)] py-4 text-[var(--paper-ink)]" aria-label="Core stack">
        <div className="marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[.22em]">
          {[0, 1].map(k => (
            <span key={k} aria-hidden={k === 1} className="flex items-center gap-10">
              {["TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS", "LLM / RAG", "WebSockets", "Redis internals", "GitHub Actions", "Vercel"].map(t => (
                <span key={t} className="flex items-center gap-10">{t}<span aria-hidden className="text-[var(--accent)]">✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ——— Impact: two-tone heading + portrait + true counters (demo order) ——— */}
      <section className="bg-[var(--paper)] text-[var(--paper-ink)]"><div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <p className="reveal eyebrow eyebrow-paper">✦ Proof, not promises</p>
        <h2 className="reveal mt-3 max-w-3xl text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-6xl">
          My impact through <span className="text-[var(--paper-mut)]">systems that ship</span>
        </h2>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div className="reveal relative overflow-hidden rounded-2xl bg-[var(--hero)]">
            <div className="gridbg absolute inset-0" aria-hidden />
            <Image src="/tanim-cutout.png" alt="Portrait of A D M Tanim Tasnam" width={881} height={1006} className="relative mx-auto h-[380px] w-auto object-contain object-bottom sm:h-[440px]" />
            <p className="hero-plate absolute bottom-4 left-4 rounded-md px-3 py-2 font-mono text-[10px] uppercase tracking-[.18em]">A D M Tanim Tasnam — Seoul</p>
          </div>
          <div>
            <p className="reveal max-w-xl leading-relaxed text-[var(--paper-mut)]">
              CS, Sejong University. I don&apos;t just use frameworks — I rebuild the primitives:
              a Redis-compatible store from scratch, RAG pipelines with citations, realtime
              collaboration — then deploy and document like someone else has to run it.
            </p>
            <dl className="reveal mt-10 grid grid-cols-3 gap-5 sm:gap-6">
              {[[18, "", "public projects"], [3, "", "flagship builds"], [100, "%", "open source"]].map(([n, suf, l]) => (
                <div key={l as string} className="stat !border-[var(--paper-line)]"><dt className="sr-only">{l}</dt>
                  <dd className="text-4xl font-extrabold tracking-tight sm:text-6xl"><Counter to={n as number} suffix={suf as string} /></dd>
                  <dd className="mt-1 text-xs text-[var(--paper-mut)] sm:text-sm">{l}</dd></div>
              ))}
            </dl>
            <div className="reveal mt-10 flex flex-wrap gap-3.5">
              <a className="btn btn-plate hover:-translate-y-0.5" href="#flagships">Explore flagships ↓</a>
              <a className="btn border border-[var(--paper-line)] hover:-translate-y-0.5" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
            </div>
          </div>
        </div>
      </div></section>


      {/* ——— 01 Flagships: cream paper, asymmetric 1-wide + 2-up spread ——— */}
      <section id="flagships" className="bg-[var(--paper)] text-[var(--paper-ink)]"><div className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
        <div className="reveal flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow eyebrow-paper">01 — Flagships</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-3">Flagships<span className="text-[var(--accent)]">.</span></h2>
          </div>
          <span aria-hidden className="hidden sm:block font-mono text-xs text-[var(--paper-mut)] pb-2">three builds, in depth ↓</span>
        </div>
        <p className="reveal text-[var(--paper-mut)] mt-3 max-w-xl">The three builds that best show depth: systems, AI, and a tool for a real niche.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => {
            const wide = i === 0;
            return (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer"
                aria-label={`${p.title} on GitHub`}
                className={`card card-light reveal block ${wide ? "md:col-span-2 md:grid md:grid-cols-[.85fr_1.15fr]" : ""}`}
                style={{ transitionDelay: `${i * 90}ms` }}>
                <Thumb glyph={`0${i + 1}`} tall={!wide} wide={wide} />
                <div className={`p-6 sm:p-7 ${wide ? "sm:p-9 flex flex-col justify-center" : ""}`}>
                  <p className="font-mono text-xs text-[var(--paper-mut)]">0{i + 1} · {p.category.toUpperCase()}</p>
                  <h3 className={`${wide ? "text-3xl" : "text-2xl"} font-bold mt-2`}>{p.title}</h3>
                  <p className="text-[var(--paper-mut)] mt-3 leading-relaxed max-w-[62ch]">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-5">{p.stack.map(s => <span key={s} className="chip chip-paper">{s}</span>)}</div>
                  <p className="mt-6 font-semibold text-[var(--accent)]">View repository ↗</p>
                </div>
              </a>
            );
          })}
        </div>
      </div></section>

      {/* ——— 02 Archive: dark, ruled index of all projects ——— */}
      <section id="projects" className="max-w-6xl mx-auto px-5 pb-20 sm:pb-24">
        <p className="reveal eyebrow">02 — Archive</p>
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-3">All {projects.length} projects<span className="text-[var(--accent)]">.</span></h2>
        <div className="reveal mt-8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map(c => <button key={c} className={`pill ${cat === c ? "on" : ""}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>)}
          </div>
          <label className="sr-only" htmlFor="search">Search projects</label>
          <input id="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search projects, stacks…"
            className="input px-5 py-2.5 w-full sm:w-72" />
        </div>
        <p className="text-[var(--ink-mut)] text-sm mt-4" aria-live="polite">Showing {shown.length} of {projects.length}</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map(p => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer"
              aria-label={`${p.title} on GitHub`} className="card block">
              <Thumb glyph={String(projects.indexOf(p) + 1).padStart(2, "0")} />
              <div className="p-6">
                <p className="font-mono text-[11px] text-[var(--ink-mut)]">{p.category.toUpperCase()}</p>
                <h3 className="text-xl font-bold mt-2">{p.title}</h3>
                <p className="text-[var(--ink-mut)] text-sm mt-2 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </a>
          ))}
        </div>
        {shown.length === 0 && <p className="text-[var(--ink-mut)] mt-10">No projects match — try clearing the search.</p>}
      </section>

      {/* ——— 03 Stack: cream paper, split spread with numbered method ——— */}
      <section id="stack" className="bg-[var(--paper)] text-[var(--paper-ink)]">
        <div className="max-w-6xl mx-auto px-5 py-20 sm:py-24 grid lg:grid-cols-2 gap-12">
          <div className="reveal">
            <p className="eyebrow eyebrow-paper">03 — Stack</p>
            <h2 className="text-4xl font-extrabold uppercase tracking-tight mt-3">Stack &amp; <span className="serif-it">approach</span><span className="text-[var(--accent)]">.</span></h2>
            <p className="text-[var(--paper-mut)] mt-4 leading-relaxed max-w-[58ch]">CS, Sejong University. I build end-to-end: typed APIs, realtime transports,
              retrieval pipelines, tests and CI on every repo — then deploy and document like someone else has to run it.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["TypeScript", "Next.js / React", "Node.js", "Tailwind CSS", "LLM / RAG", "WebSockets", "PostgreSQL concepts", "Redis internals", "GitHub Actions", "Vercel"].map(s => <span key={s} className="chip chip-paper !text-xs !py-1.5 !px-3">{s}</span>)}
            </div>
          </div>
          <ol className="reveal space-y-5">
            {[["01", "Rebuild the primitive", "Redis, queues, pipelines — understand it by implementing it."],
              ["02", "Ship with proof", "Tests, CI, README architecture notes, live demos, screenshots."],
              ["03", "Design like a product", "Fast, accessible interfaces — not tutorial clones."]].map(([n, t, d]) => (
              <li key={n} className="group flex gap-5 border-t border-[var(--paper-line)] py-5 first:border-0"><span className="font-mono text-[var(--accent)]">{n}</span>
                <div><h3 className="font-bold text-lg uppercase tracking-tight group-hover:text-[var(--accent)] transition-colors">{t}</h3><p className="text-[var(--paper-mut)]">{d}</p></div></li>
            ))}
          </ol>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-20 sm:pb-24">
          <p className="reveal eyebrow eyebrow-paper">✦ How I work</p>
          <h3 className="reveal mt-3 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">Process that <span className="text-[var(--paper-mut)]">works</span></h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["✦", "Understand", "Read the spec, the protocol, the failure modes — before writing code."],
              ["✦", "Rebuild", "Implement the primitive myself: store, queue, pipeline, transport."],
              ["✦", "Prove", "Tests, CI, README architecture notes, screenshots, live demos."],
              ["✦", "Ship", "Deploy, document, and iterate like a product, not a tutorial."]].map(([g, t, d], i) => (
              <div key={t} className="reveal rounded-xl bg-[var(--plate)] p-6 text-[var(--plate-ink)]" style={{ transitionDelay: `${i * 90}ms` }}>
                <span aria-hidden className="text-[var(--accent)]">{g}</span>
                <h4 className="mt-8 font-extrabold uppercase tracking-tight">{t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--plate-mut)]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— 04 FAQ: dark, ruled accordion ——— */}
      <section id="faq" className="max-w-6xl mx-auto px-5 py-20 sm:py-24 grid lg:grid-cols-[.8fr_1.2fr] gap-10">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="reveal eyebrow">04 — Questions</p>
          <h2 className="reveal text-4xl sm:text-6xl font-extrabold uppercase tracking-tight mt-3 leading-[1.02]">Frequent<br />questions<span className="text-[var(--accent)]">.</span></h2>
        </div>
        <div className="border-t border-[var(--line)]">
          {[
            ["What roles are you open to?", "Full-stack and AI developer roles and internships — Seoul-based, open to remote collaboration. My strongest proof is public: 18 shipped projects with tests, CI, and READMEs."],
            ["What is your core stack?", "TypeScript end to end: Next.js/React frontends, Node.js APIs, WebSockets for realtime, and LLM/RAG pipelines. I also rebuild primitives — a Redis-compatible store, queues, and streaming pipelines — to understand systems deeply."],
            ["Are the projects real and runnable?", "Yes. Every project is a public GitHub repository with setup instructions, tests, and CI. Flagships include Redis From Scratch, RAG Doc Chatbot, and the Korean Job Analyzer Chrome extension."],
            ["How do I contact you?", "Fastest is GitHub — github.com/ShadowLee11. Every repository there is mine, documented, and open to issues and collaboration."],
          ].map(([q, a], i) => (
            <div key={q} className="border-b border-[var(--line)]">
              <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}
                className="w-full flex items-center justify-between gap-6 py-5 text-left">
                <span className="font-semibold text-base sm:text-lg"><span className="font-mono text-[var(--ink-soft)] mr-3">{i + 1}.</span>{q}</span>
                <span className="text-2xl text-[var(--ink-soft)] shrink-0" aria-hidden>{faq === i ? "−" : "+"}</span>
              </button>
              <div className="faq-body" style={{ maxHeight: faq === i ? 220 : 0, opacity: faq === i ? 1 : 0 }}>
                <p className="text-[var(--ink-mut)] leading-relaxed pb-6 max-w-3xl">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ——— 05 Contact: full-bleed cream spread, dark plate card ——— */}
      <section id="contact" className="relative overflow-hidden bg-[var(--paper)] text-[var(--paper-ink)] px-5 py-20 sm:py-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-center reveal">
          <div>
            <p className="eyebrow eyebrow-paper">05 — Contact</p>
            <h2 className="text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.98] mt-4">Let&apos;s create<br /><span className="serif-it">together</span><span className="text-[var(--accent)]">.</span></h2>
            <p className="mt-5 text-[var(--paper-mut)] max-w-md leading-relaxed">Systems, AI products, and tools for real niches — designed like a product, shipped with proof.</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a className="btn btn-accent" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
              <a className="btn border border-[var(--paper-line)] text-[var(--paper-ink)] hover:bg-[rgba(28,36,30,.06)]" href="#projects">Browse projects</a>
            </div>
          </div>
          <div className="hero-plate rounded-2xl p-7 sm:p-8 -rotate-1">
            <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--plate-mut)]">Reach out</p>
            <h3 className="text-2xl font-extrabold uppercase tracking-tight mt-2">A D M Tanim Tasnam</h3>
            <p className="text-[var(--plate-mut)] mt-3 leading-relaxed">Seoul-based full-stack &amp; AI developer. Open to roles, internships, and collaborations — proof over promises: 18 public projects.</p>
            <p className="mt-5 pt-5 border-t border-[var(--line)] font-mono text-xs text-[var(--plate-mut)]">github.com/ShadowLee11 · Seoul, South Korea</p>
          </div>
        </div>
      </section>
      <footer className="bg-[var(--paper)] text-[var(--paper-ink)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-6 pt-16 md:grid-cols-[1fr_auto_auto] md:items-end">
          <div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--paper-mut)]">Focused on building systems and AI products that are simple, smart and impactful — proof over promises.</p>
            <a className="mt-4 inline-block font-semibold underline decoration-[var(--accent)] decoration-2 underline-offset-4" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
          </div>
          <nav aria-label="Footer" className="text-sm">
            <p className="eyebrow eyebrow-paper">Navigation</p>
            <ul className="mt-3 space-y-2 font-medium">
              <li><a className="hover:text-[var(--accent)]" href="#top">Home</a></li>
              <li><a className="hover:text-[var(--accent)]" href="#flagships">Flagships</a></li>
              <li><a className="hover:text-[var(--accent)]" href="#projects">Projects</a></li>
              <li><a className="hover:text-[var(--accent)]" href="#contact">Contact</a></li>
            </ul>
          </nav>
          <nav aria-label="Elsewhere" className="text-sm">
            <p className="eyebrow eyebrow-paper">Elsewhere</p>
            <ul className="mt-3 space-y-2 font-medium">
              <li><a className="hover:text-[var(--accent)]" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">GitHub ↗</a></li>
              <li><a className="hover:text-[var(--accent)]" href="https://github.com/ShadowLee11/redis-from-scratch" target="_blank" rel="noreferrer">Redis from scratch ↗</a></li>
            </ul>
          </nav>
        </div>
        <p aria-hidden className="select-none overflow-hidden whitespace-nowrap px-5 text-center text-[16.5vw] font-extrabold uppercase leading-[.9] tracking-tight">Tanim<span className="align-top text-[.35em]">®</span></p>
        <div className="border-t border-[var(--paper-line)] px-5 py-5 text-center text-xs text-[var(--paper-mut)]">
          © 2026 A D M Tanim Tasnam · ShadowLee11 · Seoul, South Korea · Built with Next.js + TypeScript
          <a href="#top" className="ml-3 font-semibold hover:text-[var(--accent)]">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
