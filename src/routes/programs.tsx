import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Magnet, Tilt } from "@/components/Cinematic";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs — Parul University | 200+ Courses Across Disciplines" },
      { name: "description", content: "Explore 200+ programs across Engineering, Medical, Management, Law, Design, Pharmacy and more at Parul University, Vadodara." },
      { property: "og:title", content: "Programs · Parul University" },
      { property: "og:description", content: "200+ programs. 626 courses. Your path forward." },
    ],
  }),
  component: ProgramsPage,
});

const FACULTIES = [
  { icon: "🔬", t: "Engineering & Technology", d: "Cutting-edge curriculum across CSE, AI/ML, Cyber Security, Mechanical, Civil, EC, IT, Robotics. Industry-led projects from semester one.", tags: ["B.Tech", "M.Tech", "Diploma", "PhD"], stat: "12,000+ students" },
  { icon: "💼", t: "Management & Commerce", d: "MBA in 20 specialisations · International dual-degree options · Live consultancy projects with Tata, Adani, Reliance.", tags: ["MBA", "BBA", "B.Com", "M.Com"], stat: "₹9 LPA top" },
  { icon: "⚕️", t: "Medical Sciences", d: "1,000-bed teaching hospital. Hands-on clinical rotations from year one. World-class simulation labs.", tags: ["MBBS", "BDS", "BAMS", "BHMS", "B.Sc Nursing"], stat: "1000-bed hospital" },
  { icon: "⚖️", t: "Law", d: "Moot court complex, internships at top tier firms, distinguished judges as visiting faculty. Real courtroom exposure.", tags: ["LLB", "LLM", "BBA-LLB", "BA-LLB"], stat: "100+ moot wins" },
  { icon: "🎨", t: "Design & Architecture", d: "Studio-first learning. Faculty from NID, NIFT, CEPT. Industry projects with H&M, IKEA, Lodha.", tags: ["B.Arch", "B.Design", "M.Arch", "M.Design"], stat: "Top-50 NIRF" },
  { icon: "💊", t: "Pharmacy", d: "PCI approved. Cutting-edge research labs. Recruiters: Zydus, Sun Pharma, Alembic, GSK, Cipla.", tags: ["B.Pharm", "M.Pharm", "Pharm.D", "PhD"], stat: "100% placement" },
  { icon: "🌾", t: "Agriculture", d: "ICAR accredited. 100-acre experimental farm. Modern greenhouses, food processing labs.", tags: ["B.Sc Agri", "M.Sc Agri", "Horticulture"], stat: "ICAR accredited" },
  { icon: "🎬", t: "Liberal Arts & Media", d: "Mass Comm, Film, Performing Arts, Psychology, English, Public Policy. State-of-the-art studios.", tags: ["BA", "MA", "BAJMC", "BFA"], stat: "Studio access" },
  { icon: "🧬", t: "Applied Sciences", d: "Biotechnology, Microbiology, Forensics, Physics, Chemistry, Maths. NABL-accredited labs.", tags: ["B.Sc", "M.Sc", "Integrated"], stat: "NABL labs" },
  { icon: "🏨", t: "Hospitality & Tourism", d: "Industry partnerships with Taj, Marriott, Hyatt. International placements across 30+ countries.", tags: ["BHM", "MHM", "B.Voc"], stat: "30+ countries" },
  { icon: "💻", t: "Computer Applications", d: "Cloud labs, AWS/Azure certifications, full-stack bootcamps. Tier-1 tech recruiters.", tags: ["BCA", "MCA", "M.Sc IT"], stat: "Tier-1 tech" },
  { icon: "🌍", t: "Online Learning (NAAC A++)", d: "UGC-approved fully online MBA, BCA, BBA, MA, M.Com, M.Sc, MSW. Global degree, your pace.", tags: ["Online MBA", "Online BCA", "Online MA"], stat: "100% online" },
];

function ProgramsPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-16 lg:pb-20 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="max-w-3xl">
            <div className="eyebrow mb-5 animate-fade-up">Academic Faculties · 12 Disciplines</div>
            <h1 className="font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.02] text-white animate-blur-in">
              Two Hundred <em className="italic text-gradient-gold">Paths</em>
              <br /><span className="outline-stroke">One Address</span>
            </h1>
            <p className="mt-7 max-w-2xl text-white/65 leading-relaxed text-lg font-light"
              style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.4s both" }}>
              From engineering to fine arts, medicine to media — explore 200+ UG, PG and doctoral
              programs designed with industry, taught by global faculty, built for outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="relative py-14 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACULTIES.map((f, i) => (
            <div key={f.t} className={`reveal delay-${(i % 3) + 1}`}>
              <Tilt>
                <div className="relative h-full glass-dark rounded-2xl p-7 group overflow-hidden hover:shadow-gold transition-shadow duration-500">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "var(--grad-radial-gold)" }} />
                  <div className="tilt-inner relative">
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-14 h-14 grid place-items-center rounded-xl bg-[var(--gold)]/15 border border-[var(--gold)]/30 text-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                        {f.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold">{f.stat}</div>
                      </div>
                    </div>
                    <h3 className="font-display text-2xl text-white mb-2.5">{f.t}</h3>
                    <p className="text-sm text-white/55 leading-relaxed mb-5 font-light">{f.d}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {f.tags.map((t) => (
                        <span key={t} className="text-[0.68rem] px-2.5 py-1 rounded-full bg-[var(--gold)]/10 text-[var(--gold-2)] border border-[var(--gold)]/20 font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-16 sm:py-20 lg:py-28 px-5 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center reveal">
          <h2 className="sec-title text-white">Found Your <em>Calling?</em></h2>
          <p className="mt-5 text-white/60 leading-relaxed">
            Talk to an admissions counsellor or apply directly. Decisions in 48 hours.
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Magnet><Link to="/connect" className="btn-magnet btn-primary">Apply Now</Link></Magnet>
            <Magnet><Link to="/connect" className="btn-magnet btn-ghost">Talk to Us</Link></Magnet>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
