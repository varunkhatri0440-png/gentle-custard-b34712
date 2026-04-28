import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { CountUp, LogoRing, Magnet, Marquee, Parallax, Tilt } from "@/components/Cinematic";
import heroCampus from "@/assets/hero-campus.jpg";
import studentPortrait from "@/assets/student-portrait.jpg";
import galleryConvocation from "@/assets/gallery-convocation.jpg";
import galleryLibrary from "@/assets/gallery-library.jpg";
import gallerySports from "@/assets/gallery-sports.jpg";
import galleryLab from "@/assets/gallery-lab.jpg";
import galleryMedical from "@/assets/gallery-medical.jpg";
import galleryFest from "@/assets/gallery-fest.jpg";



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Parul University — Yahan Possible Hai | NAAC A++ Vadodara" },
      { name: "description", content: "Join 34,000+ students at India's youngest NAAC A++ university. 200+ programs, 2,200+ recruiters, ₹60 LPA top package. Apply 2025–26." },
      { property: "og:title", content: "Parul University — Yahan Possible Hai" },
      { property: "og:description", content: "Where every dream finds its path." },
      { property: "og:image", content: heroCampus },
      { name: "twitter:image", content: heroCampus },
    ],
  }),
  component: Home,
});

const STATS = [
  { n: "70K+", l: "Students" },
  { n: "300+", l: "Programs" },
  { n: "₹60 LPA", l: "Top Package" },
  { n: "2200+", l: "Recruiters" },
];

const HIGHLIGHTS = [
  { n: "150+", l: "Acre Campus" },
  { n: "85+", l: "Countries" },
  { n: "6000+", l: "Intl. Students" },
  { n: "30K+", l: "Alumni" },
];


function Home() {
  return (
    <SiteShell>
      <Hero />
      <TickerStrip />
      <RankingsBand />
      <ProgramsPreview />
      <FacultiesGrid />
      <ScrollBigBand />
      <CampusGallery />
      <InfrastructureBlock />
      <AboutBlock />
      <InternationalBlock />
      <PlacementsBlock />
      <RecruiterRing />
      <ScholarshipsBlock />
      <MilestonesBlock />
      <Testimonials />
      <CTA />
    </SiteShell>
  );
}


function Hero() {
  return (
    <section className="relative min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-6 lg:px-12 overflow-hidden">
      <div className="monogram top-10 -left-10 opacity-60 hidden sm:block">PU</div>
      <div className="absolute inset-0 -z-10">
        <div className="aurora" />
      </div>
      <div className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }} />
      <div className="absolute top-1/3 -right-60 w-[700px] h-[700px] rounded-full opacity-20 animate-spin-slow"
        style={{ background: "var(--grad-radial-gold)" }} />

      <div className="relative max-w-[1480px] mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
            <span className="text-[0.65rem] tracking-[0.32em] uppercase text-[var(--gold-2)] font-semibold">
              NAAC A++ · 3.55 CGPA · Estd. 2015
            </span>
          </div>

          <h1 className="font-display mt-7 leading-[1.02] tracking-[-0.02em] text-white text-[clamp(3rem,7vw,6.4rem)] animate-blur-in">
            Where Every <em className="italic text-gradient-gold">Dream</em>
            <br /> <span className="outline-stroke">Finds</span> Its Path
          </h1>

          <p className="mt-7 max-w-xl text-base lg:text-lg text-white/65 leading-relaxed font-light"
            style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.4s both" }}>
            Parul University, Vadodara — 70,000+ students from 85+ countries, 300+ programs across
            34 institutes, on a 150-acre eco-friendly campus with a 1,500+ bed teaching hospital.
          </p>


          <div className="mt-10 flex flex-wrap gap-4"
            style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.55s both" }}>
            <Magnet>
              <Link to="/programs" className="btn-magnet btn-primary">
                Explore Programs
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-6-6l6 6-6 6" /></svg>
              </Link>
            </Magnet>
            <Magnet>
              <Link to="/about" className="btn-magnet btn-ghost">Our Story</Link>
            </Magnet>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 rounded-2xl overflow-hidden glass"
            style={{ animation: "fade-up 0.9s var(--ease-out-soft) 0.7s both" }}>
            {STATS.map((s, i) => (
              <div key={i} className="relative p-5 text-center group hover:bg-[var(--gold)]/10 transition-colors duration-300 border-r border-b border-[var(--gold)]/10 last:border-r-0">
                <div className="font-display text-3xl text-white">{s.n}</div>
                <div className="text-[0.65rem] tracking-[0.25em] uppercase text-white/55 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative animate-blur-in" style={{ animationDelay: "0.4s" }}>
          <div className="relative ml-auto max-w-[480px]">
            <Tilt strength={3} className="">
              <div className="img-frame group">
                <div className="ken-burns h-full w-full">
                  <img
                    src={heroCampus}
                    alt="Parul University campus at golden hour"
                    className="w-full aspect-[4/5] object-cover"
                    width={800}
                    height={1000}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/75 via-[var(--navy-deep)]/10 to-transparent pointer-events-none" />
                <div className="grain" />
                <div className="sheen" />
                <div className="corners"><span /></div>
              </div>
            </Tilt>

            {/* Stable overlays — outside Tilt so they don't shake */}
            <div className="pointer-events-none absolute top-6 left-6 right-6 flex items-start justify-between">
              <div className="px-3 py-1.5 rounded-full glass-dark text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold-2)] transition-all duration-500 hover:bg-[var(--gold)]/15">
                Vadodara · Gujarat
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-2xl p-5 flex items-center gap-4 transition-transform duration-700 ease-out hover:translate-y-[-2px]">
              <img
                src={studentPortrait}
                alt=""
                loading="lazy"
                className="w-14 h-14 rounded-full object-cover border-2 border-[var(--gold)]"
                width={56}
                height={56}
              />
              <div>
                <div className="font-display text-xl text-white leading-tight">A++ NAAC</div>
                <div className="text-[0.62rem] tracking-[0.25em] uppercase text-white/50">First-cycle accreditation</div>
              </div>
            </div>

            {/* floating badges */}
            <div className="hidden md:flex absolute -top-6 -left-8 animate-float-y flex-col items-center glass-dark rounded-2xl px-5 py-4 shadow-deep">
              <div className="font-display text-3xl text-gradient-gold leading-none">#1</div>
              <div className="text-[0.55rem] tracking-[0.3em] uppercase text-white/55 mt-1">Innovation Gujarat</div>
            </div>
            <div className="hidden md:flex absolute -bottom-6 -right-4 animate-float-y flex-col items-center glass-dark rounded-2xl px-5 py-4 shadow-deep" style={{ animationDelay: "1s" }}>
              <div className="font-display text-3xl text-gradient-gold leading-none">700+</div>
              <div className="text-[0.55rem] tracking-[0.3em] uppercase text-white/55 mt-1">Global Tie-ups</div>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3 text-white/40">
        <span className="text-[0.6rem] tracking-[0.4em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </div>
    </section>
  );
}

function TickerStrip() {
  return (
    <div className="relative border-y border-[var(--gold)]/15 bg-[var(--navy)]/60 backdrop-blur-sm py-5">
      <Marquee
        duration={45}
        items={[
          "NAAC A++ Accredited",
          "Engineering",
          "Management",
          "Medical Sciences",
          "Law",
          "Pharmacy",
          "Design",
          "Architecture",
          "Smart India Hackathon 2025 Host",
          "MS Dhoni Felicitation 2025",
          "Yahan Possible Hai",
        ]}
      />
    </div>
  );
}

const PROGRAMS = [
  { icon: "🔬", t: "Engineering & Technology", d: "B.Tech in CSE, AI/ML, Civil, Mechanical, EC & IT. 160+ IIT/NIT faculty. 90%+ placement record.", tags: ["B.Tech", "M.Tech", "PhD"] },
  { icon: "💼", t: "Management & Business", d: "MBA in 20 specialisations including international options in France, UK & Japan. Top package ₹9 LPA.", tags: ["MBA", "BBA", "Online MBA"] },
  { icon: "⚕️", t: "Medical Sciences", d: "1,000-bed teaching hospital. MBBS, BDS, BAMS, Nursing with world-class clinical exposure.", tags: ["MBBS", "BDS", "BAMS"] },
  { icon: "⚖️", t: "Law", d: "Rigorous legal education with moot courts, internship programs and real courtroom exposure.", tags: ["LLB", "LLM", "BBA-LLB"] },
  { icon: "🎨", t: "Design & Architecture", d: "Industry-recognised programs in Interior Design, Architecture, Fashion and Industrial Design.", tags: ["B.Arch", "B.Design", "M.Arch"] },
  { icon: "💊", t: "Pharmacy & Sciences", d: "UGC-approved programs with cutting-edge research labs. Top recruiters: Zydus, Sun Pharma, GSK.", tags: ["B.Pharm", "M.Pharm", "M.Sc"] },
];

function ProgramsPreview() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div className="reveal">
            <div className="eyebrow mb-4">Academic Excellence</div>
            <h2 className="sec-title text-white">Choose Your<br /><em>Path Forward</em></h2>
          </div>
          <p className="reveal delay-1 text-white/60 max-w-md leading-relaxed">
            50+ degree programs across 626 courses. From engineering to arts, medicine to management
            — your future starts here.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAMS.map((p, i) => (
            <div key={p.t} className={`reveal delay-${(i % 3) + 1}`}>
              <Tilt>
                <div className="relative h-full glass-dark rounded-2xl p-8 overflow-hidden group cursor-none transition-shadow duration-500 hover:shadow-gold">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "var(--grad-radial-gold)" }} />
                  <div className="tilt-inner relative">
                    <div className="w-14 h-14 grid place-items-center rounded-xl bg-[var(--gold)]/15 border border-[var(--gold)]/30 text-2xl mb-6 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      {p.icon}
                    </div>
                    <h3 className="font-display text-2xl text-white mb-3">{p.t}</h3>
                    <p className="text-sm text-white/55 leading-relaxed mb-5 font-light">{p.d}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="text-[0.7rem] px-3 py-1 rounded-full bg-[var(--gold)]/10 text-[var(--gold-2)] border border-[var(--gold)]/20 font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ background: "var(--grad-gold)" }} />
                </div>
              </Tilt>
            </div>
          ))}
        </div>
        <div className="text-center mt-14 reveal">
          <Magnet>
            <Link to="/programs" className="btn-magnet btn-ghost">View All Programs</Link>
          </Magnet>
        </div>
      </div>
    </section>
  );
}

function ScrollBigBand() {
  const items = ["Parul University", "Yahan Possible Hai", "NAAC A++", "Vadodara · 2009", "Innovation First"];
  const list = [...items, ...items, ...items];
  return (
    <section className="relative py-20 bg-gradient-to-b from-transparent via-[var(--navy)]/40 to-transparent overflow-hidden">
      <div className="flex w-max animate-ticker" style={{ ["--dur" as never]: "35s" }}>
        {list.map((t, i) => (
          <div key={i} className="flex items-center gap-12 pr-12">
            <span className="stroke-text font-display text-[clamp(4rem,10vw,9rem)] font-semibold leading-none">{t}</span>
            <span className="text-5xl text-[var(--gold)]/50">◆</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutBlock() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="reveal">
          <Tilt>
            <div className="relative rounded-3xl p-12 overflow-hidden bg-gradient-to-br from-[var(--navy)] to-[var(--navy-2)] shadow-deep border border-[var(--gold)]/20">
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full animate-spin-slow"
                style={{ background: "radial-gradient(circle, var(--gold)/0.18, transparent 60%)" }} />
              <div className="tilt-inner relative">
                <div className="text-7xl font-display text-[var(--gold-2)] leading-none">"</div>
                <p className="font-display text-2xl italic text-white leading-snug -mt-4">
                  Education is not preparation for life — it <em className="text-[var(--gold-2)]">is</em> life itself.
                  At Parul, every single day is an education.
                </p>
                <div className="mt-6 text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold">
                  — Vadodara · Gujarat
                </div>
                <div className="mt-10 grid grid-cols-2 gap-3">
                  {HIGHLIGHTS.map((h) => (
                    <div key={h.l} className="rounded-xl bg-white/5 border border-white/10 p-4 hover:bg-[var(--gold)]/10 transition-colors duration-300">
                      <div className="font-display text-2xl text-gradient-gold">{h.n}</div>
                      <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-1">{h.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Tilt>
        </div>
        <div>
          <div className="reveal eyebrow mb-4">Our Story</div>
          <h2 className="reveal delay-1 sec-title text-white">A Legacy Built<br />on <em>Excellence</em></h2>
          <p className="reveal delay-2 mt-6 text-white/65 leading-relaxed font-light">
            Established in 2009 and recognised as India's youngest private university to receive
            NAAC A++ accreditation in its first cycle, Parul has become Gujarat's most dynamic
            centre of learning.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "India's youngest university with NAAC A++ in first cycle",
              "Smart India Hackathon 2025 — Official Host Institution",
              "NIRF All India Top 50 Innovation Ranking 2024",
              "WASC (USA) & QAA (UK) International Accreditations",
              "700+ global university collaborations across 3 continents",
            ].map((f, i) => (
              <li key={i} className={`reveal delay-${Math.min(i + 1, 5)} flex items-start gap-3 text-white/75 group`}>
                <span className="mt-1 grid place-items-center w-6 h-6 rounded-full bg-[var(--gold)]/15 border border-[var(--gold)]/40 transition-transform group-hover:scale-110">
                  <svg viewBox="0 0 12 12" className="w-3 h-3"><path d="M2 6l3 3 5-5" stroke="var(--gold)" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
                </span>
                <span className="text-sm">{f}</span>
              </li>
            ))}
          </ul>
          <div className="reveal mt-10 flex gap-4 flex-wrap">
            <Magnet><Link to="/placements" className="btn-magnet btn-primary">View Placements</Link></Magnet>
            <Magnet><Link to="/connect" className="btn-magnet btn-ghost">Apply Now</Link></Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlacementsBlock() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-14">
          <div>
            <div className="reveal eyebrow mb-4">Career Outcomes</div>
            <h2 className="reveal delay-1 sec-title text-white"><em>Placement</em><br />Excellence</h2>
          </div>
          <p className="reveal delay-2 text-white/60 max-w-sm">
            2,212 students placed. 2,200+ recruiters. ₹60 LPA highest package. Real results,
            every year.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 reveal">
            <Tilt>
              <div className="relative rounded-3xl p-10 lg:p-14 overflow-hidden bg-gradient-to-br from-[var(--navy)] to-[var(--navy-deep)] border border-[var(--gold)]/20 shadow-deep">
                <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-30 animate-spin-slow"
                  style={{ background: "radial-gradient(circle, var(--gold)/0.2, transparent 60%)" }} />
                <div className="tilt-inner relative grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="font-display text-7xl text-gradient-gold leading-none">₹60 LPA</div>
                    <div className="mt-3 text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold">Highest Package 2025–26 · Microsoft</div>
                    <p className="mt-5 text-white/60 leading-relaxed text-sm font-light">
                      Consistent year-on-year growth — from ₹18 LPA in 2019 to ₹60 LPA in 2026.
                      Parul's placement record speaks for itself.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { n: "₹4.5 LPA", l: "Avg Package 2024" },
                      { n: "900+", l: "Dream Offers 2025" },
                      { n: "100+", l: "Super Dream Offers" },
                    ].map((s) => (
                      <div key={s.l} className="glass rounded-xl p-4 hover:bg-[var(--gold)]/10 transition">
                        <div className="font-display text-2xl text-white">{s.n}</div>
                        <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/55 mt-1">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </div>

          <div className="reveal delay-1 grid grid-cols-2 lg:grid-cols-1 gap-6">
            {[
              { n: "2200+", l: "Recruiters 2024" },
              { n: "2,212", l: "Students Placed" },
              { n: "85–90%", l: "Placement Rate" },
              { n: "₹45 LPA", l: "2nd Highest 2025" },
            ].map((s) => (
              <div key={s.l} className="glass-dark rounded-2xl p-6 hover:border-[var(--gold)]/40 transition-colors group">
                <div className="font-display text-3xl text-white group-hover:text-gradient-gold transition-all">{s.n}</div>
                <div className="text-[0.62rem] tracking-[0.28em] uppercase text-white/50 mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 reveal glass-dark rounded-2xl p-8">
          <div className="text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold mb-5">Top Recruiters 2025</div>
          <div className="flex flex-wrap gap-2">
            {["Microsoft", "Amazon", "TCS", "IBM", "Wipro", "Accenture", "PwC", "Tech Mahindra", "Infosys", "Adani", "Godrej", "Amul", "Flipkart", "ICICI", "Deloitte", "L&T", "Zydus", "Asian Paints", "Reliance", "Sun Pharma"].map((r) => (
              <span key={r} className="text-xs px-3.5 py-1.5 rounded-full glass text-white/75 hover:bg-[var(--gold)] hover:text-[var(--navy-deep)] transition-all duration-300 cursor-default">
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { q: "Parul changed how I see myself. From a small town to interning at Microsoft in three years.", a: "Riya S.", r: "B.Tech CSE · '25" },
    { q: "The medical exposure is unmatched. Real patients, real cases, world-class faculty.", a: "Aarav P.", r: "MBBS · '24" },
    { q: "I built my fashion label during my B.Design. The studio culture here is genuinely electric.", a: "Meera K.", r: "B.Design · '23" },
  ];
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="text-center mb-16">
          <div className="reveal eyebrow justify-center mx-auto mb-4 inline-flex">Voices</div>
          <h2 className="reveal delay-1 sec-title text-white">Stories From <em>Campus</em></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={i} className={`reveal delay-${i + 1}`}>
              <Tilt>
                <div className="h-full glass-dark rounded-2xl p-8 relative overflow-hidden group">
                  <div className="absolute -top-8 -left-2 font-display text-[8rem] leading-none text-[var(--gold)]/15 group-hover:text-[var(--gold)]/30 transition">"</div>
                  <div className="tilt-inner relative">
                    <p className="font-display italic text-xl text-white/85 leading-snug mb-6">{t.q}</p>
                    <div className="font-display text-lg text-gradient-gold">{t.a}</div>
                    <div className="text-[0.62rem] tracking-[0.3em] uppercase text-white/50 mt-1">{t.r}</div>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 px-5 sm:px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={galleryConvocation} alt="" loading="lazy" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-deep)] via-[var(--navy-deep)]/85 to-[var(--navy-deep)]" />
      </div>
      <div className="relative max-w-3xl mx-auto text-center">
        <div className="reveal eyebrow justify-center inline-flex mb-5">Admissions Open · 2025–26</div>
        <h2 className="reveal delay-1 sec-title text-white">
          Your <em>Possible</em><br />Starts Today
        </h2>
        <p className="reveal delay-2 mt-6 text-white/65 max-w-xl mx-auto leading-relaxed font-light">
          Applications close soon. Limited seats across Engineering, Medical, Management, Design,
          Law and more. Begin your application in under 5 minutes.
        </p>
        <div className="reveal delay-3 mt-10 flex justify-center gap-4 flex-wrap">
          <Magnet><Link to="/connect" className="btn-magnet btn-primary">Start Application</Link></Magnet>
          <Magnet><Link to="/programs" className="btn-magnet btn-ghost">Browse Programs</Link></Magnet>
        </div>
        <div className="reveal delay-4 mt-14 flex justify-center gap-12 flex-wrap text-sm text-white/45">
          <div className="flex items-center gap-2"><span className="text-[var(--gold-2)]">●</span> Scholarships up to 100%</div>
          <div className="flex items-center gap-2"><span className="text-[var(--gold-2)]">●</span> EMI options available</div>
          <div className="flex items-center gap-2"><span className="text-[var(--gold-2)]">●</span> 100% placement assistance</div>
        </div>
      </div>
    </section>
  );
}

function CampusGallery() {
  const tiles = [
    { src: galleryLibrary, label: "Central Library", tag: "5 floors · 200K+ books" },
    { src: gallerySports, label: "Sports Complex", tag: "Cricket · Football · Athletics" },
    { src: galleryLab, label: "Innovation Labs", tag: "AI · IoT · Robotics" },
    { src: galleryConvocation, label: "Convocation Plaza", tag: "Class of 2025" },
  ];
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12 overflow-hidden">
      <div className="max-w-[1480px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="reveal eyebrow mb-4">Inside the Campus</div>
            <h2 className="reveal delay-1 sec-title text-white">A 150-Acre <em>City</em><br />of Possibility</h2>
          </div>
          <p className="reveal delay-2 text-white/55 max-w-md leading-relaxed">
            From research labs to residential hubs — Parul's campus is a full ecosystem
            engineered for ambition.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tiles.map((t, i) => (
            <div key={t.label} className={`reveal delay-${(i % 4) + 1}`}>
              <Parallax speed={0.06}>
                <Tilt strength={10}>
                  <div className="img-frame group sweep aspect-[3/4]">
                    <img src={t.src} alt={t.label} loading="lazy" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)] via-[var(--navy-deep)]/40 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5">
                      <div className="text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold mb-1.5">
                        {t.tag}
                      </div>
                      <div className="font-display text-2xl text-white leading-tight">{t.label}</div>
                    </div>
                  </div>
                </Tilt>
              </Parallax>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecruiterRing() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12 overflow-hidden">
      <div className="max-w-[1480px] mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
        <div>
          <div className="reveal eyebrow mb-4">Industry Network</div>
          <h2 className="reveal delay-1 sec-title text-white">2,200+ Recruiters.<br /><em>One Campus.</em></h2>
          <p className="reveal delay-2 mt-6 text-white/65 leading-relaxed font-light max-w-md">
            From Microsoft and Amazon to Reliance and Sun Pharma — the world's most ambitious
            companies hire from Parul every season.
          </p>
          <div className="reveal delay-3 mt-10 grid grid-cols-3 gap-4 max-w-md">
            <div className="glass-dark rounded-2xl p-5 stat-glow">
              <div className="font-display text-3xl text-gradient-gold leading-none">
                <CountUp to={2200} suffix="+" />
              </div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-2">Recruiters</div>
            </div>
            <div className="glass-dark rounded-2xl p-5 stat-glow" style={{ animationDelay: "1s" }}>
              <div className="font-display text-3xl text-gradient-gold leading-none">
                <CountUp to={2212} />
              </div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-2">Placed</div>
            </div>
            <div className="glass-dark rounded-2xl p-5 stat-glow" style={{ animationDelay: "2s" }}>
              <div className="font-display text-3xl text-gradient-gold leading-none">
                <CountUp to={60} suffix=" L" />
              </div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-2">Top CTC</div>
            </div>
          </div>
        </div>
        <div className="reveal hidden md:block min-w-0 relative">
          <LogoRing logos={["Microsoft", "Amazon", "TCS", "IBM", "Wipro", "Accenture", "PwC", "Infosys", "Adani", "Deloitte", "L&T", "Reliance"]} />
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━ Real Parul University data sections ━━━━━━━━━ */

function RankingsBand() {
  const ranks = [
    { v: "NAAC A++", l: "3.55 CGPA · 1st Cycle" },
    { v: "QS 5★", l: "Teaching · Employability" },
    { v: "NIRF Top 100", l: "Pharmacy & Innovation" },
    { v: "WASC + QAA", l: "USA & UK Recognised" },
    { v: "UGC 12-B", l: "Section 2(f) Recognised" },
    { v: "ARIIA Excellent", l: "MoE Innovation Rank" },
  ];
  return (
    <section className="relative py-14 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="text-center mb-12">
          <div className="reveal eyebrow inline-flex justify-center mb-4">Recognitions</div>
          <h2 className="reveal delay-1 sec-title text-white">Accredited. <em>Globally.</em></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {ranks.map((r, i) => (
            <div key={r.v} className={`reveal delay-${(i % 5) + 1} glass-dark rounded-2xl p-5 text-center hover:bg-[var(--gold)]/10 transition-colors group sweep`}>
              <div className="font-display text-xl text-gradient-gold leading-tight">{r.v}</div>
              <div className="text-[0.58rem] tracking-[0.25em] uppercase text-white/55 mt-2">{r.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FACULTIES = [
  { t: "Engineering & Technology", c: "60+", d: "B.Tech, M.Tech, Diploma — CSE, AI/ML, Cyber, Civil, Mech, EC, Chemical, Aero, Petroleum." },
  { t: "Medicine (MBBS)", c: "Parul Institute of Medical Sciences", d: "1,500+ bed teaching hospital. NMC approved. Clinical training from year one." },
  { t: "Homoeopathy & AYUSH", c: "BHMS, BAMS", d: "Government recognised AYUSH institutes with hospitals on campus." },
  { t: "Dental", c: "BDS, MDS", d: "Parul Institute of Dentistry — full-spectrum clinical & lab facilities." },
  { t: "Pharmacy", c: "B.Pharm, M.Pharm, D.Pharm", d: "AICTE & PCI approved. Industry tie-ups with Sun Pharma, Zydus, Cadila." },
  { t: "Nursing & Physiotherapy", c: "BSc, MSc, BPT", d: "Parul Institute of Nursing — INC approved. Strong clinical posting network." },
  { t: "Management & Commerce", c: "MBA, BBA, B.Com, M.Com", d: "20+ MBA specialisations. Twin-degree options with EU & UK partners." },
  { t: "Law", c: "BA-LLB, BBA-LLB, LLM", d: "Parul Institute of Law — moot courts, internships with Tier-1 firms." },
  { t: "Architecture & Design", c: "B.Arch, B.Design, M.Des", d: "COA approved. Studios for fashion, interior, industrial & UX design." },
  { t: "Arts, Humanities & Social Sciences", c: "BA, MA, MSW", d: "Psychology, English, Economics, Sociology, Mass Communication." },
  { t: "Applied & Pure Sciences", c: "BSc, MSc, PhD", d: "Physics, Chemistry, Microbiology, Biotech, Forensic Science." },
  { t: "Agriculture & Allied Sciences", c: "BSc, MSc", d: "ICAR-aligned curriculum, on-campus farms & food processing labs." },
  { t: "Hotel Management & Tourism", c: "BHMCT, BBA-Tourism", d: "AICTE approved. Industrial training with Marriott, Taj & ITC group." },
  { t: "Liberal Studies & Performing Arts", c: "BA, B.Voc", d: "Music, theatre, classical dance & contemporary studies." },
];

function FacultiesGrid() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-14">
          <div>
            <div className="reveal eyebrow mb-4">14 Faculties · 34 Institutes</div>
            <h2 className="reveal delay-1 sec-title text-white">Every <em>Discipline.</em><br />One University.</h2>
          </div>
          <p className="reveal delay-2 text-white/60 max-w-sm">
            From MBBS to MBA, Architecture to AI — explore 300+ programmes across India's most
            multidisciplinary private university.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FACULTIES.map((f, i) => (
            <div key={f.t} className={`reveal delay-${(i % 3) + 1}`}>
              <div className="glass-dark rounded-2xl p-6 h-full hover:bg-[var(--gold)]/8 transition-colors group glow-border relative">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display text-lg text-white leading-snug">{f.t}</h3>
                  <span className="shrink-0 text-[0.6rem] tracking-[0.2em] uppercase text-[var(--gold-2)] border border-[var(--gold)]/30 rounded-full px-2.5 py-1">
                    {f.c}
                  </span>
                </div>
                <p className="text-sm text-white/55 leading-relaxed font-light">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfrastructureBlock() {
  const items = [
    { n: "150", u: "Acres", l: "Eco-friendly green campus in Waghodia, Vadodara" },
    { n: "1,500+", u: "Beds", l: "Parul Sevashram multi-speciality teaching hospital" },
    { n: "200K+", u: "Books", l: "Central library + 14 institute libraries, e-journals" },
    { n: "120+", u: "Labs", l: "Research, simulation & innovation labs across faculties" },
    { n: "10+", u: "Hostels", l: "Separate boys & girls hostels — AC/non-AC, mess, security" },
    { n: "9", u: "Sports", l: "Cricket, football, athletics, basketball, swimming, gym" },
    { n: "80+", u: "Clubs", l: "Cultural, technical, literary, social-impact & startup clubs" },
    { n: "₹150 Cr+", u: "R&D", l: "Funded research projects, patents & incubation grants" },
  ];
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="text-center mb-14">
          <div className="reveal eyebrow inline-flex justify-center mb-4">Infrastructure</div>
          <h2 className="reveal delay-1 sec-title text-white">Built for <em>Possibility</em></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((it, i) => (
            <div key={it.l} className={`reveal delay-${(i % 4) + 1}`}>
              <div className="glass-dark rounded-2xl p-6 h-full sweep group hover:border-[var(--gold)]/40 transition">
                <div className="flex items-baseline gap-2">
                  <div className="font-display text-4xl text-gradient-gold leading-none">{it.n}</div>
                  <div className="text-[0.6rem] tracking-[0.25em] uppercase text-[var(--gold-2)]">{it.u}</div>
                </div>
                <p className="text-xs text-white/55 mt-3 leading-relaxed">{it.l}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InternationalBlock() {
  const partners = [
    "Bond University, Australia", "California State University, USA", "Coventry University, UK",
    "Curtin University, Australia", "Glasgow Caledonian, UK", "IPAG Business School, France",
    "James Cook University, Singapore", "Kingston University, UK", "La Trobe University, Australia",
    "Tokyo International University, Japan", "University of Bedfordshire, UK", "University of South Wales, UK",
  ];
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-30">
        <img src={galleryFest} alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-deep)]/95 via-[var(--navy-deep)]/85 to-[var(--navy-deep)]" />
      </div>
      <div className="max-w-[1480px] mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-14">
        <div>
          <div className="reveal eyebrow mb-4">Global Reach</div>
          <h2 className="reveal delay-1 sec-title text-white">A Truly<br /><em>International</em> Campus</h2>
          <p className="reveal delay-2 mt-6 text-white/65 leading-relaxed font-light max-w-md">
            6,000+ international students from 85+ countries. 300+ academic partnerships across
            42+ countries. Twin-degree, semester exchange, summer school & global immersion
            programs with top universities in USA, UK, Australia, France, Japan & more.
          </p>
          <div className="reveal delay-3 mt-10 grid grid-cols-3 gap-4 max-w-md">
            <div className="glass-dark rounded-2xl p-5">
              <div className="font-display text-3xl text-gradient-gold"><CountUp to={6000} suffix="+" /></div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-2">Intl. Students</div>
            </div>
            <div className="glass-dark rounded-2xl p-5">
              <div className="font-display text-3xl text-gradient-gold"><CountUp to={85} suffix="+" /></div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-2">Countries</div>
            </div>
            <div className="glass-dark rounded-2xl p-5">
              <div className="font-display text-3xl text-gradient-gold"><CountUp to={300} suffix="+" /></div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-2">Partners</div>
            </div>
          </div>
        </div>
        <div className="reveal">
          <div className="text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold mb-5">Select Global Partners</div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {partners.map((p, i) => (
              <div key={p} className="glass-dark rounded-xl px-4 py-3 text-sm text-white/75 hover:bg-[var(--gold)]/10 hover:text-white transition-colors flex items-center gap-3">
                <span className="text-[var(--gold-2)]">◇</span>
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScholarshipsBlock() {
  const schemes = [
    { t: "Merit Scholarships", v: "Up to 100%", d: "For board toppers, JEE/NEET high scorers and university merit ranks." },
    { t: "Sports Scholarships", v: "Up to 100%", d: "International, national and state-level athletes across 9 disciplines." },
    { t: "Defence Scholarships", v: "Up to 50%", d: "Wards of armed forces, paramilitary & ex-servicemen of India." },
    { t: "Cultural Scholarships", v: "Up to 50%", d: "Recognised performers in classical music, dance, theatre & fine arts." },
    { t: "Differently Abled", v: "Up to 100%", d: "Support for students with documented physical disabilities." },
    { t: "Single Girl Child", v: "Up to 25%", d: "Empowering education for the only girl child of the family." },
  ];
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] items-end gap-8 mb-14">
          <div>
            <div className="reveal eyebrow mb-4">Financial Aid</div>
            <h2 className="reveal delay-1 sec-title text-white"><em>Scholarships</em><br />Worth ₹50 Cr+ Annually</h2>
          </div>
          <p className="reveal delay-2 text-white/60 max-w-sm">
            Parul University awards scholarships to thousands of students each year, ensuring
            no dream is limited by financial constraints.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {schemes.map((s, i) => (
            <div key={s.t} className={`reveal delay-${(i % 3) + 1}`}>
              <Tilt strength={8}>
                <div className="glass-dark rounded-2xl p-7 h-full relative overflow-hidden group glow-border">
                  <div className="text-[0.62rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold mb-3">{s.t}</div>
                  <div className="font-display text-4xl text-gradient-gold leading-none mb-4">{s.v}</div>
                  <p className="text-sm text-white/55 leading-relaxed">{s.d}</p>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MilestonesBlock() {
  const ms = [
    { y: "1989", t: "Genesis", d: "Dr. Parul Patel founds PASM Trust to deliver value-driven education in Gujarat." },
    { y: "1993", t: "First College", d: "Parul Institutes begin operations — pharmacy and engineering programs launched." },
    { y: "2009", t: "Campus Expansion", d: "Move to the 150-acre integrated Waghodia campus near Vadodara." },
    { y: "2015", t: "University Status", d: "Parul University officially established by Gujarat State Legislature." },
    { y: "2022", t: "NAAC A++", d: "Awarded NAAC A++ with 3.55 CGPA in first assessment cycle — among the youngest in India." },
    { y: "2024", t: "Global Recognition", d: "QS 5-Star rating, WASC (USA) & QAA (UK) accreditations achieved." },
    { y: "2025", t: "SIH Host", d: "Official host for Smart India Hackathon 2025 Grand Finale." },
    { y: "2026", t: "70K+ Strong", d: "Crosses 70,000 students from 85+ countries across 34 institutes." },
  ];
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
      <div className="max-w-[1480px] mx-auto">
        <div className="text-center mb-16">
          <div className="reveal eyebrow inline-flex justify-center mb-4">Our Journey</div>
          <h2 className="reveal delay-1 sec-title text-white">From <em>1989</em> to Today</h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/40 to-transparent hidden md:block" />
          <div className="space-y-10">
            {ms.map((m, i) => (
              <div key={m.y} className={`reveal grid md:grid-cols-2 gap-6 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                <div className="md:[direction:ltr]">
                  <div className="glass-dark rounded-2xl p-6 hover:bg-[var(--gold)]/8 transition group">
                    <div className="font-display text-5xl text-gradient-gold leading-none">{m.y}</div>
                    <div className="font-display text-2xl text-white mt-3">{m.t}</div>
                    <p className="text-sm text-white/55 mt-3 leading-relaxed">{m.d}</p>
                  </div>
                </div>
                <div className="hidden md:flex justify-center">
                  <div className="w-4 h-4 rounded-full bg-[var(--gold)] shadow-glow animate-pulse-ring" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
