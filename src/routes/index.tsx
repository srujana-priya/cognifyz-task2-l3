import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Web Developer Internship Opportunities at Cognifyz Technologies" },
      { name: "description", content: "Apply to Cognifyz Technologies' Web Developer Internship Program. Real projects, mentorship, certification, and a launchpad for your tech career." },
      { property: "og:title", content: "Web Developer Internship at Cognifyz Technologies" },
      { property: "og:description", content: "Real projects. Real mentorship. Real career growth." },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: "Web Developer Internship",
          description: "Hands-on web developer internship covering HTML, CSS, JavaScript and modern front-end practices.",
          hiringOrganization: {
            "@type": "Organization",
            name: "Cognifyz Technologies",
            sameAs: "https://www.cognifyz.com",
          },
          employmentType: "INTERN",
          jobLocationType: "TELECOMMUTE",
        }),
      },
    ],
  }),
  component: Landing,
});

/* ───────────────────────── Loading screen ───────────────────────── */
function LoadingScreen({ done }: { done: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={done}
    >
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative">
          <div className="h-16 w-16 rounded-2xl gradient-brand-bg glow" />
          <span className="absolute inset-0 rounded-2xl border border-brand/40 [animation:pulse-ring_1.6s_ease-out_infinite]" />
        </div>
        <div className="text-sm font-medium tracking-[0.3em] text-muted-foreground">
          COGNIFYZ • LOADING
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Counter ───────────────────────── */
function useCountUp(target: number, trigger: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, trigger, duration]);
  return val;
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const n = useCountUp(value, seen);
  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center">
      <div className="flex items-baseline justify-center gap-0.5 font-display text-4xl font-bold tabular-nums leading-none sm:text-5xl">
        <span className="gradient-text">{n.toLocaleString()}</span>
        {suffix && <span className="text-foreground">{suffix}</span>}
      </div>
      <div className="mt-3 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

/* ───────────────────────── Scroll Reveal ───────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ───────────────────────── Icons (inline svg) ───────────────────────── */
const I = {
  rocket: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 4c4 1 6 5 6 6-2 0-5-1-6-2"/><path d="M4.5 19.5c1-3 4-6 7-7l4 4c-1 3-4 6-7 7"/><circle cx="15" cy="9" r="1.5"/></svg>),
  spark: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/></svg>),
  code: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4 10 20"/></svg>),
  shield: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>),
  users: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 20c0-2 2-4 4-4s3 1 3 3"/></svg>),
  cert: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="10" r="5"/><path d="m9 14-1 7 4-2 4 2-1-7"/></svg>),
  brief: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>),
  globe: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>),
  check: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12 5 5L20 7"/></svg>),
  arrow: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>),
  mail: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>),
  link: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-5M16 17v-3a2 2 0 0 1 4 0v3"/></svg>),
  x: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M18 3h3l-7.5 8.6L22 21h-6.8l-5.3-6.6L3.6 21H.6l8-9.1L0 3h6.9l4.8 6.1L18 3Z"/></svg>),
  ig: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>),
  gh: (p: any) => (<svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.4-5.5-6 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>),
};

/* ───────────────────────── Data ───────────────────────── */
const reasons = [
  { i: I.code, t: "Real-World Projects", d: "Build production-grade interfaces used by real users — not throwaway demos." },
  { i: I.users, t: "Industry Mentorship", d: "1:1 guidance from senior engineers reviewing your code and design decisions." },
  { i: I.spark, t: "Hands-On Experience", d: "Ship features end-to-end through a guided agile workflow with daily standups." },
  { i: I.cert, t: "Verified Certificate", d: "Receive an industry-recognized completion certificate and LOR for top performers." },
  { i: I.rocket, t: "Career Guidance", d: "Resume reviews, mock interviews, and a direct line to our hiring partners." },
  { i: I.brief, t: "Portfolio Development", d: "Walk away with 3+ polished case studies you can showcase to recruiters." },
];

const highlights = [
  "Practical assignments graded by mentors",
  "Live, customer-facing project sprints",
  "Expert mentorship & weekly code reviews",
  "Skill enhancement labs & workshops",
  "Professional networking with alumni",
];

const skills = ["HTML", "CSS", "JavaScript", "Responsive Design", "Git & GitHub", "Front-End Basics", "Problem Solving"];
const tech = [
  { name: "HTML5", desc: "Semantic structure" },
  { name: "CSS3", desc: "Modern layouts & motion" },
  { name: "JavaScript", desc: "ES2024 fundamentals" },
  { name: "Bootstrap", desc: "Rapid prototyping" },
  { name: "Responsive Design", desc: "Mobile-first systems" },
  { name: "UI/UX Principles", desc: "Design for clarity" },
];

const roadmap = [
  { t: "Registration", d: "Submit your application in under 2 minutes." },
  { t: "Assessment", d: "Solve a short, take-home front-end challenge." },
  { t: "Project Submission", d: "Build assigned project modules across sprints." },
  { t: "Evaluation", d: "Mentor review, code feedback, and final scoring." },
  { t: "Completion", d: "Receive your certificate, LOR, and alumni access." },
];

const stories = [
  { n: "Aarav Mehta", r: "Front-End Engineer @ Razorpay", q: "Cognifyz turned my college projects into real engineering experience. The mentor reviews were the single biggest jump in my career." },
  { n: "Priya Sharma", r: "UI Developer @ Zoho", q: "The internship felt like a real job — sprints, reviews, demos. I walked out with a portfolio that recruiters actually wanted to see." },
  { n: "Rohit Verma", r: "SDE Intern @ Microsoft", q: "I got my Microsoft interview because of a project I built here. The mock interviews prepared me for every single round." },
];

const faqs = [
  { q: "How long is the internship?", a: "The standard program runs 4–6 weeks, with flexible scheduling so you can balance studies or other commitments." },
  { q: "Who is eligible to apply?", a: "Students, recent graduates, and self-taught developers with a basic grasp of HTML, CSS, and JavaScript can apply." },
  { q: "Will I receive a certificate?", a: "Yes — every intern who completes the program receives a verified completion certificate. Top performers also receive a Letter of Recommendation." },
  { q: "What does the selection process look like?", a: "Registration → short skill assessment → onboarding. We focus on attitude and learning velocity, not just resumes." },
];

/* ───────────────────────── Page ───────────────────────── */
function Landing() {
  const [loaded, setLoaded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  useReveal();
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(t);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <LoadingScreen done={loaded} />

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-4 flex w-[min(1200px,94%)] items-center justify-between rounded-2xl glass px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand-bg font-display text-base font-black text-primary-foreground">C</span>
            <span className="font-display text-lg font-bold tracking-tight">Cognifyz<span className="text-brand">.</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#why" className="hover:text-foreground transition">Why Us</a>
            <a href="#roadmap" className="hover:text-foreground transition">Roadmap</a>
            <a href="#stories" className="hover:text-foreground transition">Stories</a>
            <a href="#faq" className="hover:text-foreground transition">FAQ</a>
          </nav>
          <a href="#apply" className="group inline-flex items-center gap-2 rounded-xl gradient-brand-bg px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
            Apply Now <I.arrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative isolate hero-bg pt-36 pb-24 sm:pt-44 sm:pb-32">
        <div className="absolute inset-0 -z-10 grid-bg [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="absolute -left-32 top-40 -z-10 h-80 w-80 animate-blob bg-brand/30 blur-3xl" />
        <div className="absolute -right-32 top-80 -z-10 h-96 w-96 animate-blob bg-accent/30 blur-3xl" />

        <div className="mx-auto w-[min(1200px,92%)]">
          <div className="mx-auto max-w-4xl text-center animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-brand [animation:pulse-ring_2s_ease-out_infinite]" />
              Now Hiring · Cohort 2026
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl md:text-7xl">
              Web Developer Internship <br className="hidden sm:block" />
              <span className="gradient-text">Opportunities at Cognifyz</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Real projects. Senior mentorship. A portfolio that hiring managers actually open.
              Join the program engineering teams hire from.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#apply" className="group inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-brand-bg px-6 py-3.5 text-sm font-semibold text-primary-foreground glow transition hover:brightness-110 sm:w-auto">
                Apply Now <I.arrow className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href="#about" className="inline-flex w-full items-center justify-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-surface-2 sm:w-auto">
                Learn More
              </a>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat value={12000} suffix="+" label="Applicants" />
            <Stat value={3200} suffix="+" label="Interns Trained" />
            <Stat value={96} suffix="%" label="Completion Rate" />
            <Stat value={48} suffix="h" label="Avg. Mentor Response" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHeader eyebrow="The Program" title={<>A structured internship, <span className="gradient-text">designed like a real job.</span></>} sub="Six focused weeks of building, reviewing, and shipping — guided by engineers who do this for a living." />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <AboutCard icon={I.brief} t="Program Duration" d="4–6 weeks of structured sprints with flexible weekly hours that fit around school or work." />
            <AboutCard icon={I.spark} t="Learning Opportunities" d="Weekly workshops on core front-end, deployment, accessibility, and modern UI patterns." />
            <AboutCard icon={I.globe} t="Industry Exposure" d="Work alongside production teams, attend live demos, and learn how shipping engineering actually works." />
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section id="why" className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHeader eyebrow="Why Cognifyz" title={<>Built to make you <span className="gradient-text">hireable.</span></>} sub="Everything in the program exists for one reason: to close the gap between learning to code and getting paid to code." />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div key={r.t} className="group reveal glass relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1 hover:border-brand/40" style={{ transitionDelay: `${i * 40}ms` }}>
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand/10 blur-2xl transition group-hover:bg-brand/30" />
                <div className="grid h-11 w-11 place-items-center rounded-xl glass text-brand">
                  <r.i className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{r.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Internship Highlights</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">What you'll actually <span className="gradient-text">do</span> here.</h2>
              <p className="mt-4 max-w-lg text-muted-foreground">Less theory, more shipping. Every week ends with something real to show.</p>
              <ul className="mt-8 space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-md gradient-brand-bg text-primary-foreground">
                      <I.check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-foreground/90">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal relative">
              <div className="absolute inset-0 -z-10 animate-spin-slow rounded-[2.5rem] bg-[conic-gradient(from_0deg,oklch(0.78_0.16_200/.25),transparent_30%,oklch(0.65_0.22_295/.25),transparent_70%)] blur-2xl" />
              <div className="glass rounded-3xl p-6">
                <div className="flex items-center gap-1.5 pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                  <span className="ml-3 text-xs text-muted-foreground">~/cognifyz/intern-sprint.tsx</span>
                </div>
                <pre className="overflow-x-auto rounded-xl bg-black/40 p-5 text-xs leading-relaxed text-foreground/90">
<code>{`// Week 03 — Build & ship a feature
export async function shipFeature() {
  const brief    = await mentor.assign('responsive-pricing');
  const branch   = git.checkout('feat/pricing-v2');
  const ui       = design.system('cognifyz/ui');

  while (!brief.done) {
    await code();
    await review.byMentor();
    await polish();
  }

  return deploy('production'); // 🎉
}`}</code>
                </pre>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="rounded-lg glass py-3"><div className="text-foreground font-semibold">14</div><div className="text-muted-foreground">PRs merged</div></div>
                  <div className="rounded-lg glass py-3"><div className="text-foreground font-semibold">6</div><div className="text-muted-foreground">Reviews</div></div>
                  <div className="rounded-lg glass py-3"><div className="text-foreground font-semibold">A+</div><div className="text-muted-foreground">Score</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUALIFICATIONS */}
      <section className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHeader eyebrow="Required Qualifications" title={<>What you should bring <span className="gradient-text">to the table.</span></>} sub="You don't need to be an expert — but you should be curious and comfortable with the basics below." />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {skills.map((s) => (
              <span key={s} className="reveal inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium">
                <I.check className="h-4 w-4 text-brand" /> {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHeader eyebrow="Internship Roadmap" title={<>From application to <span className="gradient-text">certificate</span> — in 5 steps.</>} />
          <ol className="mt-14 grid gap-6 md:grid-cols-5">
            {roadmap.map((r, i) => (
              <li key={r.t} className="reveal relative" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="glass relative rounded-2xl p-5 transition hover:-translate-y-1 hover:border-brand/40">
                  <div className="font-display text-3xl font-black gradient-text">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="mt-2 text-base font-semibold">{r.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.d}</p>
                </div>
                {i < roadmap.length - 1 && (
                  <span className="absolute right-0 top-1/2 hidden h-px w-6 -translate-y-1/2 translate-x-3 bg-gradient-to-r from-brand/60 to-transparent md:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TECH */}
      <section className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHeader eyebrow="Technologies You'll Learn" title={<>The modern <span className="gradient-text">front-end stack.</span></>} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tech.map((t, i) => (
              <div key={t.name} className="reveal group glass relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1" style={{ transitionDelay: `${i * 40}ms` }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold">{t.name}</h3>
                  <I.code className="h-5 w-5 text-brand opacity-70 transition group-hover:scale-110" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-3/4 gradient-brand-bg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section id="stories" className="relative py-24">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHeader eyebrow="Success Stories" title={<>Interns who went on to <span className="gradient-text">do real things.</span></>} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((s, i) => (
              <figure key={s.n} className="reveal glass flex h-full flex-col justify-between rounded-2xl p-6" style={{ transitionDelay: `${i * 80}ms` }}>
                <blockquote className="text-foreground/90">"{s.q}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full gradient-brand-bg font-display text-sm font-bold text-primary-foreground">
                    {s.n.split(" ").map((x) => x[0]).join("")}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{s.n}</div>
                    <div className="truncate text-xs text-muted-foreground">{s.r}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-24">
        <div className="mx-auto w-[min(900px,92%)]">
          <SectionHeader eyebrow="FAQ" title={<>Questions, <span className="gradient-text">answered.</span></>} />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="glass overflow-hidden rounded-2xl">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-medium">{f.q}</span>
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-brand transition ${open ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLY FORM */}
      <section id="apply" className="relative py-24">
        <div className="mx-auto w-[min(1100px,92%)]">
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="absolute -top-20 right-0 -z-10 h-72 w-72 animate-blob bg-accent/20 blur-3xl" />
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Apply</p>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Submit your application.</h2>
                <p className="mt-3 text-muted-foreground">Takes under 2 minutes. We respond within 48 hours.</p>
                <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-3"><I.check className="h-4 w-4 text-brand" /> Free to apply, no hidden fees</li>
                  <li className="flex items-center gap-3"><I.check className="h-4 w-4 text-brand" /> Remote-friendly, work from anywhere</li>
                  <li className="flex items-center gap-3"><I.check className="h-4 w-4 text-brand" /> Mentor matched within your first week</li>
                </ul>
              </div>

              <form onSubmit={onSubmit} className="grid gap-4">
                <Field label="Full Name" name="name" required placeholder="Jane Cooper" />
                <Field label="Email" name="email" type="email" required placeholder="jane@email.com" />
                <Field label="Phone Number" name="phone" type="tel" required placeholder="+91 90000 00000" />
                <Field label="Skills" name="skills" placeholder="HTML, CSS, JavaScript, React…" />
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Resume</label>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/5 px-4 py-6 text-center text-sm text-muted-foreground transition hover:border-brand/50 hover:bg-white/[0.07]">
                    <I.brief className="mb-2 h-5 w-5 text-brand" />
                    <span><span className="text-foreground font-medium">Upload your resume</span> (PDF, DOC · placeholder)</span>
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                  </label>
                </div>
                <button type="submit" className="group mt-2 inline-flex items-center justify-center gap-2 rounded-xl gradient-brand-bg px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
                  {submitted ? "Application sent ✓" : "Submit Application"}
                  {!submitted && <I.arrow className="h-4 w-4 transition group-hover:translate-x-1" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="mx-auto w-[min(1100px,92%)]">
          <div className="hero-bg glass relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="absolute inset-0 -z-10 grid-bg opacity-50" />
            <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
              Start Your <span className="gradient-text">Career Journey</span> Today.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              The next cohort fills fast. Lock in your seat and start building this month.
            </p>
            <a href="#apply" className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl gradient-brand-bg px-7 py-4 text-sm font-semibold text-primary-foreground glow transition hover:brightness-110">
              Apply Now <I.arrow className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-20">
        <div className="mx-auto w-[min(1100px,92%)] grid gap-5 md:grid-cols-3">
          <ContactCard icon={I.mail} t="Email Us" v="contact@cognifyz.com" href="mailto:contact@cognifyz.com" />
          <ContactCard icon={I.globe} t="Website" v="www.cognifyz.com" href="https://www.cognifyz.com" />
          <ContactCard icon={I.link} t="LinkedIn" v="linkedin.com/company/cognifyz" href="https://linkedin.com" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative mt-12 border-t border-white/10 py-12">
        <div className="mx-auto grid w-[min(1200px,92%)] gap-10 md:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand-bg font-display text-base font-black text-primary-foreground">C</span>
              <span className="font-display text-lg font-bold">Cognifyz<span className="text-brand">.</span></span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Engineering tomorrow's talent through real-world internships.</p>
          </div>
          <FooterCol title="Program" links={[["About", "#about"], ["Why Cognifyz", "#why"], ["Roadmap", "#roadmap"], ["FAQ", "#faq"]]} />
          <FooterCol title="Contact" links={[["contact@cognifyz.com", "mailto:contact@cognifyz.com"], ["www.cognifyz.com", "https://www.cognifyz.com"], ["LinkedIn", "https://linkedin.com"]]} />
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">Follow</div>
            <div className="mt-4 flex gap-3">
              {[
                { i: I.link, href: "https://linkedin.com", l: "LinkedIn" },
                { i: I.x, href: "https://x.com", l: "X" },
                { i: I.ig, href: "https://instagram.com", l: "Instagram" },
                { i: I.gh, href: "https://github.com", l: "GitHub" },
              ].map(({ i: Ic, href, l }) => (
                <a key={l} href={href} aria-label={l} className="grid h-10 w-10 place-items-center rounded-xl glass text-foreground/80 transition hover:text-brand hover:-translate-y-0.5">
                  <Ic className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 w-[min(1200px,92%)] border-t border-white/10 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Cognifyz Technologies. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ───────────────────────── Subcomponents ───────────────────────── */
function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center reveal">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">{title}</h2>
      {sub && <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{sub}</p>}
    </div>
  );
}

function AboutCard({ icon: Ic, t, d }: { icon: any; t: string; d: string }) {
  return (
    <div className="reveal glass rounded-2xl p-6">
      <div className="grid h-11 w-11 place-items-center rounded-xl gradient-brand-bg text-primary-foreground">
        <Ic className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{t}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{d}</p>
    </div>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}{required && " *"}</label>
      <input
        id={name} name={name} type={type} required={required} placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-brand/60 focus:ring-2 focus:ring-brand/30"
      />
    </div>
  );
}

function ContactCard({ icon: Ic, t, v, href }: { icon: any; t: string; v: string; href: string }) {
  return (
    <a href={href} className="reveal glass group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:border-brand/40">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-brand-bg text-primary-foreground">
        <Ic className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t}</div>
        <div className="truncate font-medium text-foreground group-hover:text-brand">{v}</div>
      </div>
    </a>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">{title}</div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map(([l, h]) => (
          <li key={l}><a href={h} className="transition hover:text-brand">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
