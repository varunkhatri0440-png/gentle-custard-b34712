import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Magnet, Tilt } from "@/components/Cinematic";
import portrait from "@/assets/student-portrait.jpg";

export const Route = createFileRoute("/placements")({
  head: () => ({
    meta: [
      { title: "Placements — Parul University | ₹60 LPA Top Package" },
      { name: "description", content: "2,212 students placed. 2,200+ recruiters including Microsoft, Amazon, TCS, IBM. ₹60 LPA highest package 2025–26." },
      { property: "og:title", content: "Placement Excellence · Parul University" },
      { property: "og:description", content: "₹60 LPA. 2,200+ recruiters. Real outcomes." },
    ],
  }),
  component: PlacementsPage,
});

const TRENDS = [
  { y: "2019", v: 18 },
  { y: "2020", v: 24 },
  { y: "2021", v: 32 },
  { y: "2022", v: 42 },
  { y: "2023", v: 50 },
  { y: "2024", v: 55 },
  { y: "2025", v: 60 },
];

const RECRUITERS = ["Microsoft", "Amazon", "TCS", "IBM", "Wipro", "Accenture", "PwC", "Tech Mahindra", "Infosys", "Adani Group", "Godrej", "Amul", "Flipkart", "ICICI Bank", "Deloitte", "L&T", "Zydus", "Asian Paints", "Reliance", "Sun Pharma", "Capgemini", "Cognizant", "HCL", "Mindtree", "Bajaj"];

const STORIES = [
  { name: "Aarav Mehta", role: "SDE @ Microsoft", pkg: "₹60 LPA", course: "B.Tech CSE '25" },
  { name: "Priya Nair", role: "Consultant @ PwC", pkg: "₹24 LPA", course: "MBA Finance '25" },
  { name: "Rohan Shah", role: "Doctor @ Apollo", pkg: "Premier residency", course: "MBBS '24" },
  { name: "Ishaan Patel", role: "Architect @ Lodha", pkg: "₹14 LPA", course: "B.Arch '24" },
];

function PlacementsPage() {
  const max = Math.max(...TRENDS.map((t) => t.v));
  return (
    <SiteShell>
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-16 lg:pb-20 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-end">
            <div>
              <div className="eyebrow mb-5 animate-fade-up">Career Outcomes 2025–26</div>
              <h1 className="font-display text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.02] text-white animate-blur-in">
                Real Numbers.<br />
                <em className="italic text-gradient-gold">Real Careers.</em>
              </h1>
            </div>
            <p className="text-white/65 leading-relaxed text-lg font-light"
              style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.4s both" }}>
              ₹60 LPA highest. 2,200+ recruiters. 2,212 students placed across 50+ industries.
              Outcomes built on industry partnerships, mentorship and a relentless career
              ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Mega stat */}
      <section className="relative py-10 sm:py-12 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { n: "₹60 LPA", l: "Highest Package · Microsoft" },
              { n: "2,212", l: "Students Placed 2025" },
              { n: "2,200+", l: "Recruiters On-Campus" },
              { n: "85–90%", l: "Placement Rate" },
            ].map((s, i) => (
              <div key={s.l} className={`reveal delay-${i + 1}`}>
                <Tilt>
                  <div className="glass-dark rounded-2xl p-7 hover:shadow-gold transition-shadow duration-500 group">
                    <div className="font-display text-4xl lg:text-5xl text-gradient-gold leading-none">{s.n}</div>
                    <div className="mt-4 text-[0.62rem] tracking-[0.3em] uppercase text-white/55 font-semibold">{s.l}</div>
                  </div>
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth chart */}
      <section className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-end mb-12">
            <div>
              <div className="reveal eyebrow mb-4">Growth Trajectory</div>
              <h2 className="reveal delay-1 sec-title text-white">Top Package · <em>7 Years</em></h2>
              <p className="reveal delay-2 mt-5 text-white/55 leading-relaxed max-w-md">
                From ₹18 LPA in 2019 to ₹60 LPA in 2025 — over 3x growth as Parul deepens
                tier-1 recruiter relationships.
              </p>
            </div>
            <div className="reveal delay-2 glass-dark rounded-2xl p-8">
              <div className="grid grid-cols-7 gap-3 items-end h-64">
                {TRENDS.map((t, i) => {
                  const h = (t.v / max) * 100;
                  return (
                    <div key={t.y} className="flex flex-col items-center gap-2">
                      <div className="w-full flex-1 flex items-end">
                        <div
                          className="w-full rounded-t-md transition-all duration-1000 group relative"
                          style={{
                            height: `${h}%`,
                            background: i === TRENDS.length - 1
                              ? "var(--grad-gold)"
                              : "linear-gradient(180deg, var(--gold)/0.4, var(--gold)/0.15)",
                            animation: `fade-up 0.8s var(--ease-out-soft) ${i * 0.08}s both`,
                          }}
                        >
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[0.62rem] font-semibold text-[var(--gold-2)]">
                            ₹{t.v}L
                          </span>
                        </div>
                      </div>
                      <div className="text-[0.62rem] tracking-[0.18em] text-white/45 uppercase">{t.y}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiters */}
      <section className="relative py-14 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="text-center mb-12">
            <div className="reveal eyebrow inline-flex justify-center mb-4">2,200+ Recruiters</div>
            <h2 className="reveal delay-1 sec-title text-white">Who Hires <em>From Parul</em></h2>
          </div>
          <div className="reveal flex flex-wrap justify-center gap-2.5 max-w-5xl mx-auto">
            {RECRUITERS.map((r) => (
              <span key={r} className="text-sm px-4 py-2 rounded-full glass-dark text-white/75 hover:bg-[var(--gold)] hover:text-[var(--navy-deep)] hover:scale-110 transition-all duration-300 cursor-default font-medium border border-[var(--gold)]/20">
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="text-center mb-14">
            <div className="reveal eyebrow inline-flex justify-center mb-4">Class of 2025</div>
            <h2 className="reveal delay-1 sec-title text-white">Where <em>They</em> Are Now</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STORIES.map((s, i) => (
              <div key={s.name} className={`reveal delay-${i + 1}`}>
                <Tilt>
                  <div className="glass-dark rounded-2xl overflow-hidden group hover:shadow-gold transition-shadow duration-500">
                    <div className="relative h-56 overflow-hidden">
                      <img src={portrait} alt={s.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" width={400} height={500} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)] via-transparent to-transparent" />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full glass-dark text-[0.62rem] tracking-[0.25em] uppercase text-[var(--gold-2)] font-semibold">
                        {s.pkg}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="font-display text-xl text-white">{s.name}</div>
                      <div className="text-sm text-[var(--gold-2)] mt-1">{s.role}</div>
                      <div className="text-[0.65rem] tracking-[0.28em] uppercase text-white/45 mt-2">{s.course}</div>
                    </div>
                  </div>
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="reveal max-w-3xl mx-auto text-center">
          <h2 className="sec-title text-white">Build Your <em>Story</em> Next</h2>
          <p className="mt-5 text-white/60">Apply now — admissions open for 2025–26 across all faculties.</p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Magnet><Link to="/connect" className="btn-magnet btn-primary">Start Application</Link></Magnet>
            <Magnet><Link to="/programs" className="btn-magnet btn-ghost">Browse Programs</Link></Magnet>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
