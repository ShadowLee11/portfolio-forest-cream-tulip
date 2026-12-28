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
    addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", on); removeEventListener("keydown", esc); };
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
            <a className="btn btn-plate !py-2 !px-4 text-sm" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">GitHub ↗</a>
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="w-10 h-10 grid place-items-center rounded-full border border-[var(--line)] text-[var(--ink)] text-lg leading-none">≡</button>
          </div>
        </nav>
      </header>
      {menu && (
        <div className="fixed inset-0 z-[60] bg-[var(--plate)] text-[var(--plate-ink)] overflow-auto" role="dialog" aria-modal="true" aria-label="Menu">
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

      {/* ——— Hero: colored field, sage arch + cutout, ghost word, plates ——— */}
      <section id="top" className="relative overflow-hidden pt-28 sm:pt-36 pb-20 sm:pb-24 px-5 bg-[var(--hero)] text-[var(--hero-ink)]">
        <div className="gridbg absolute inset-0" aria-hidden />
        <p className="ghost text-[23vw] bottom-[6%] -left-4 lg:-left-10" aria-hidden>TANIM</p>
        <span className="plus left-[7%] top-28 text-xl" aria-hidden>+</span>
        <span className="plus left-[46%] top-44 text-xl" aria-hidden>+</span>
        <span className="plus right-[6%] top-24 text-xl" aria-hidden>+</span>
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1.04fr_.96fr] gap-12 lg:gap-8 items-center">
            <div>
              <p className="reveal inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[var(--hero-border)] bg-[var(--hero-pill)] px-2 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-xs text-[var(--hero-ink)]">
                <span className="w-2 h-2 rounded-full bg-[var(--hero-ink)] animate-pulse" aria-hidden />
                Seoul, South Korea — open to full-stack &amp; AI roles
              </p>
              <h1 className="reveal mt-6 text-[13vw] sm:text-6xl lg:text-[3.4rem] xl:text-6xl font-extrabold uppercase leading-[1.02] tracking-tight">
                A D M Tanim<br />Tasnam <span className="serif-it">builds</span><br />systems<br className="sm:hidden" /> that ship.
              </h1>
              <p className="reveal mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--hero-ink-soft)]">
                Full-stack &amp; AI developer. I don&apos;t just use frameworks — I rebuild the primitives:
                a Redis-compatible store from scratch, RAG pipelines with citations, realtime collaboration,
                and 15 more production-shaped projects, all public.
              </p>
              <div className="reveal mt-8 flex flex-wrap gap-3.5">
                <a className="btn btn-plate hover:-translate-y-0.5" href="#flagships">Explore flagships ↓</a>
                <a className="btn btn-hero-o hover:-translate-y-0.5" href="https://github.com/ShadowLee11/redis-from-scratch" target="_blank" rel="noreferrer">Redis from scratch ↗</a>
              </div>
            </div>
            <div className="reveal relative mt-6 lg:mt-0">
              <div className="relative mx-auto w-[84%] max-w-[400px]">
                <div aria-hidden className="arch inset-x-0 bottom-0 top-[16%]" />
                <Image src="/tanim-cutout.png" alt="Cutout portrait of A D M Tanim Tasnam" width={881} height={1006} priority
                  className="relative z-[2] w-full h-auto drop-shadow-[0_36px_48px_rgba(0,0,0,.38)]" />
                <p className="hero-plate absolute z-[3] left-0 bottom-5 rounded-lg px-3.5 py-2 font-mono text-[10px] uppercase tracking-[.18em]">
                  A D M Tanim Tasnam — Seoul
                </p>
              </div>
              <a href="#contact" className="hero-plate absolute z-[3] -bottom-10 left-0 sm:-left-6 rounded-2xl px-6 py-5 -rotate-2 hover:-translate-y-1 transition-transform block">
                <span className="block font-mono text-[10px] uppercase tracking-[.18em] text-[var(--plate-mut)]">Open to roles</span>
                <span className="block text-2xl font-extrabold uppercase tracking-tight mt-1">Let&apos;s talk <span aria-hidden className="text-[var(--accent)]">↗</span></span>
              </a>
            </div>
          </div>
          <div className="reveal mt-20 sm:mt-24">
            <dl className="grid grid-cols-3 gap-5 sm:gap-6 max-w-lg">
              {[[18, "", "public projects"], [3, "", "flagship builds"], [100, "%", "open source"]].map(([n, s, l]) => (
                <div key={l as string} className="stat !border-[var(--hero-stat)]"><dt className="sr-only">{l}</dt>
                  <dd className="text-3xl sm:text-5xl font-extrabold tracking-tight"><Counter to={n as number} suffix={s as string} /></dd>
                  <dd className="text-[var(--hero-ink-soft)] text-xs sm:text-sm mt-1">{l}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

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
      </section>

      {/* ——— 04 FAQ: dark, ruled accordion ——— */}
      <section id="faq" className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
        <p className="reveal eyebrow">04 — Questions</p>
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-3">Frequent<br />questions<span className="text-[var(--accent)]">.</span></h2>
        <div className="mt-10 border-t border-[var(--line)]">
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
      <div aria-hidden className="overflow-hidden px-5 select-none"><p className="text-[19vw] leading-[0.85] font-extrabold uppercase tracking-tight text-[var(--ink-faint)] whitespace-nowrap text-center translate-y-[18%]">TANIM®</p></div>
      <footer className="border-t border-[var(--line)] py-8 px-5 text-center text-sm text-[var(--ink-mut)]">
        © 2026 A D M Tanim Tasnam · ShadowLee11 · Seoul · Built with Next.js + TypeScript
        <a href="#top" className="block sm:inline sm:ml-3 mt-2 sm:mt-0 text-[var(--ink-soft)] hover:text-[var(--ink)]">Back to top ↑</a>
      </footer>
    </main>
  );
}
