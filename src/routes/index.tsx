import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/burhanuddin_portrait.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Burhanuddin — Student, Coder & Footballer" },
      { name: "description", content: "Meet Burhanuddin: 9th grade Term-1 topper, C & C++ certified, school football defender and lifelong FC Barcelona fan." },
      { property: "og:title", content: "Burhanuddin — Student, Coder & Footballer" },
      { property: "og:description", content: "9th grade Term-1 topper, C & C++ certified, school footballer and Barça fan." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { v: "88%", l: "Term-1 Score" },
  { v: "Topper", l: "Term-1 Exam" },
  { v: "75%+", l: "Never scored below" },
  { v: "2", l: "Coding certificates" },
];

const journey = [
  { tag: "PT-1", title: "Scored 80%", text: "A strong start to 9th grade in the first Periodic Test." },
  { tag: "2–3 months", title: "Self-study", text: "Studied on my own with discipline and focus — no shortcuts." },
  { tag: "Term-1", title: "88% & Class Topper", text: "An 8-point jump that put me at the top of the class." },
];

const matches = [
  { result: "WON", score: "1 – 0", title: "First ever school match", text: "I represented my school for the first time and defended solidly to keep a clean sheet.", win: true },
  { result: "LOST", score: "0 – 3", title: "Second match", text: "A tough defeat that hurt — but I overcame it and came back stronger through solo training.", win: false },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-xl font-bold tracking-wide text-primary">
            BURHAN<span className="text-barca-red">UDDIN</span>
          </a>
          <div className="hidden gap-7 text-sm font-medium sm:flex">
            {["about", "academics", "coding", "football"].map((s) => (
              <a key={s} href={`#${s}`} className="capitalize text-muted-foreground transition-colors hover:text-barca-red">{s}</a>
            ))}
          </div>
        </nav>
      </header>

      <section id="top" className="bg-hero text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="mb-4 inline-block rounded-full border border-primary-foreground/30 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">Class 9 · Age 14</p>
            <h1 className="font-display text-5xl font-bold uppercase leading-none md:text-7xl">Burhanuddin</h1>
            <p className="mt-5 max-w-xl text-lg text-primary-foreground/85">
              Term-1 topper, certified C & C++ programmer, school footballer — and a die-hard Messi and FC Barcelona fan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#academics" className="rounded-md bg-primary-foreground px-6 py-3 font-semibold text-primary transition hover:opacity-90">See achievements</a>
              <a href="#football" className="rounded-md bg-barca-red px-6 py-3 font-semibold text-accent-foreground transition hover:opacity-90">Football story</a>
            </div>
          </div>
          <div className="mx-auto flex flex-col items-center">
            <div className="aspect-square w-64 overflow-hidden rounded-full border-8 border-gold/80 shadow-card md:w-80">
              <img src={portrait.url} alt="Portrait of Burhanuddin" width={320} height={320} fetchPriority="high" className="h-full w-full object-cover object-[50%_45%]" />
            </div>
            <div className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold">Més que un club</div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-10 grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="rounded-xl border bg-card p-6 text-center shadow-card">
            <div className="font-display text-3xl font-bold text-primary">{s.v}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </section>

      <section id="about" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle kicker="About" title="Who I am" />
        <div className="grid gap-8 md:grid-cols-2">
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm Burhanuddin, a 9th grade student who loves learning, coding, and football. I've never scored below 75% in any exam, and I believe hard work and self-study can take you anywhere.
          </p>
          <ul className="space-y-3">
            {[["Age", "14 years"], ["Grade", "9th"], ["Idol", "Lionel Messi"], ["Club", "FC Barcelona"]].map(([k, v]) => (
              <li key={k} className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">{k}</span>
                <span className="font-semibold">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="academics" className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle kicker="Academics" title="From 80% to Topper" />
          <div className="grid gap-6 md:grid-cols-3">
            {journey.map((j, i) => (
              <div key={j.tag} className="relative rounded-xl border bg-card p-7 shadow-card">
                <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-barca-red font-bold text-accent-foreground">{i + 1}</span>
                <p className="text-xs font-semibold uppercase tracking-widest text-barca-red">{j.tag}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-primary">{j.title}</h3>
                <p className="mt-2 text-muted-foreground">{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="coding" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle kicker="Coding" title="Certified programmer" />
        <div className="grid gap-6 md:grid-cols-2">
          {[["C", "Certificate in C Programming", "Fundamentals, logic, loops, functions and pointers."], ["C++", "Certificate in C++ Programming", "Object-oriented programming, classes and problem solving."]].map(([b, t, d]) => (
            <div key={b} className="flex items-center gap-6 rounded-xl border bg-card p-7 shadow-card">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-hero font-display text-3xl font-bold text-primary-foreground">{b}</div>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold">{t}</h3>
                <p className="mt-1 text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
          <div className="rounded-xl border bg-card p-7 shadow-card md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-barca-red">BUILDING · B2B SaaS</p>
            <h3 className="mt-2 font-display text-xl font-bold">Pending Document Tracker (v0.1)</h3>
            <p className="mt-1 text-muted-foreground">A lightweight web tool for CA firms to replace messy WhatsApp follow-ups and spreadsheets when tracking missing client documents and deadlines. Stack: HTML, JavaScript &amp; Supabase (PostgreSQL).</p>
            <p className="mt-4 text-sm text-muted-foreground">In development — private repo</p>
          </div>
        </div>
      </section>

      <section id="football" className="bg-hero py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Football</p>
          <h2 className="mt-2 mb-5 font-display text-4xl font-bold uppercase md:text-5xl">Defender for my school</h2>
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <span className="text-sm text-primary-foreground/80">Positions:</span>
            {[["RB", "Right Back"], ["RWB", "Right Wing Back"], ["RW", "Right Winger"]].map(([a, n]) => (
              <span key={a} className="rounded-full border border-gold/60 px-4 py-1 text-sm font-semibold"><span className="text-gold">{a}</span> · {n}</span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {matches.map((m) => (
              <div key={m.title} className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-7 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className={`rounded px-3 py-1 text-xs font-bold ${m.win ? "bg-gold text-foreground" : "bg-barca-red"}`}>{m.result}</span>
                  <span className="font-display text-4xl font-bold">{m.score}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{m.title}</h3>
                <p className="mt-2 text-primary-foreground/80">{m.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">21 Oct – 21 Nov 2026 &amp; counting</p>
            <h3 className="mt-2 font-display text-2xl font-bold">The comeback run</h3>
            <p className="mt-1 text-primary-foreground/80">After the 0–3 loss, I bounced back in style: 2 school P.T. matches and 3 against older friends.</p>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[["5", "Matches"], ["16", "Goals"], ["8", "Assists"], ["24", "Goals + Assists"]].map(([v, l]) => (
                <div key={l} className="rounded-lg bg-primary/40 p-4 text-center">
                  <div className="font-display text-4xl font-bold text-gold">{v}</div>
                  <div className="mt-1 text-sm text-primary-foreground/80">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[["Solo training", "I train alone to sharpen my fitness, defending and ball control."], ["Football brain", "I have deep knowledge of tactics, players, history and the game."], ["Visca Barça", "I'm a huge Lionel Messi fan and a lifelong FC Barcelona supporter."]].map(([t, d]) => (
              <div key={t} className="border-l-4 border-gold pl-5">
                <h4 className="font-display text-xl font-bold">{t}</h4>
                <p className="mt-1 text-primary-foreground/80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">
        © 2026 Burhanuddin · Study hard, play harder.
      </footer>
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-barca-red">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl font-bold uppercase text-primary md:text-5xl">{title}</h2>
    </div>
  );
}
