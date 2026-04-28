import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Magnet, Tilt } from "@/components/Cinematic";
import campus from "@/assets/hero-campus.jpg";
import library from "@/assets/gallery-library.jpg";
import lab from "@/assets/gallery-lab.jpg";
import sports from "@/assets/gallery-sports.jpg";
import medical from "@/assets/gallery-medical.jpg";
import fest from "@/assets/gallery-fest.jpg";
import convocation from "@/assets/gallery-convocation.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Parul University | India's Youngest NAAC A++" },
      { name: "description", content: "Established 2009. NAAC A++. NIRF Top 50 Innovation. 700+ global tie-ups. Discover Parul University's story." },
      { property: "og:title", content: "About · Parul University" },
      { property: "og:description", content: "A legacy built on excellence." },
      { property: "og:image", content: campus },
    ],
  }),
  component: AboutPage,
});

const TIMELINE = [
  { y: "2009", t: "Founded in Vadodara", d: "Parul Group of Institutes establishes its first campus on 50 acres." },
  { y: "2015", t: "University Status", d: "Recognised as Parul University by Gujarat State Government." },
  { y: "2019", t: "WASC Accreditation", d: "First Indian private university accredited by WASC (USA)." },
  { y: "2022", t: "NAAC A++ in 1st Cycle", d: "Youngest private university to receive A++ in first cycle." },
  { y: "2024", t: "NIRF Top 50 Innovation", d: "All-India Top 50 ranking. 700+ international collaborations." },
  { y: "2025", t: "SIH Host · MS Dhoni Visit", d: "Smart India Hackathon official host. MS Dhoni felicitation." },
];

function AboutPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 lg:pb-24 px-5 sm:px-6 lg:px-12 overflow-hidden">
        <div className="max-w-[1480px] mx-auto grid lg:grid-cols-[1.3fr_1fr] gap-16 items-end">
          <div>
            <div className="eyebrow mb-5 animate-fade-up">Established · 2009</div>
            <h1 className="font-display text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.02] text-white animate-blur-in">
              A Legacy <em className="italic text-gradient-gold">Built</em>
              <br />on <span className="outline-stroke">Excellence</span>
            </h1>
            <p className="mt-7 max-w-xl text-white/65 leading-relaxed text-lg font-light"
              style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.4s both" }}>
              From a single campus in Vadodara to India's most dynamic private university —
              Parul has redefined what's possible for 34,000+ students across 50+ countries.
            </p>
          </div>
          <Tilt className="reveal">
            <div className="img-frame">
              <img src={campus} alt="Parul University campus" loading="lazy" className="w-full aspect-[4/3] object-cover" width={800} height={600} />
            </div>
          </Tilt>
        </div>
      </section>

      {/* Vision pillars */}
      <section className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="reveal eyebrow mb-4">Our Foundation</div>
              <h2 className="reveal delay-1 sec-title text-white">Three Pillars,<br /><em>One Vision</em></h2>
            </div>
            <p className="reveal delay-2 text-white/60 leading-relaxed lg:mt-auto max-w-md">
              Built on the principles of accessible excellence, global perspective and
              outcome-driven education.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { t: "Innovation", d: "NIRF Top 50 in Innovation. 200+ active research projects. ₹50Cr+ in research grants secured.", n: "01" },
              { t: "Inclusion", d: "Students from 50+ countries. Scholarships up to 100%. Diverse disciplines, one campus.", n: "02" },
              { t: "Impact", d: "24,000+ alumni placed. 700+ global partners. Real outcomes, every batch.", n: "03" },
            ].map((p, i) => (
              <div key={p.t} className={`reveal delay-${i + 1}`}>
                <Tilt>
                  <div className="relative h-full glass-dark rounded-2xl p-8 overflow-hidden group hover:shadow-gold transition-shadow duration-500">
                    <div className="tilt-inner relative">
                      <div className="font-display text-7xl text-[var(--gold)]/20 leading-none mb-4">{p.n}</div>
                      <h3 className="font-display text-3xl text-white mb-3">{p.t}</h3>
                      <p className="text-sm text-white/55 leading-relaxed font-light">{p.d}</p>
                    </div>
                  </div>
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="text-center mb-16">
            <div className="reveal eyebrow inline-flex justify-center mb-4">Milestones</div>
            <h2 className="reveal delay-1 sec-title text-white">Sixteen Years.<br /><em>Countless Firsts.</em></h2>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/40 to-transparent" />
            {TIMELINE.map((t, i) => (
              <div key={t.y} className={`reveal delay-${(i % 4) + 1} relative grid md:grid-cols-2 gap-8 mb-12 items-center ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}>
                <div className={`relative pl-12 md:pl-0 md:pr-12 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`} style={{ direction: "ltr" }}>
                  <div className="font-display text-5xl text-gradient-gold leading-none">{t.y}</div>
                  <div className="mt-2 font-display text-xl text-white">{t.t}</div>
                  <p className="mt-2 text-sm text-white/55 leading-relaxed">{t.d}</p>
                </div>
                <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2">
                  <div className="w-4 h-4 rounded-full bg-[var(--gold)] shadow-[0_0_24px_var(--gold)] animate-pulse-ring" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus collage */}
      <section className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="text-center mb-14">
            <div className="reveal eyebrow inline-flex justify-center mb-4">Campus Life</div>
            <h2 className="reveal delay-1 sec-title text-white">A World <em>Within</em> a World</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: library, alt: "Library", cap: "Library", span: "lg:col-span-2 lg:row-span-2" },
              { src: lab, alt: "Research Lab", cap: "Research Labs" },
              { src: sports, alt: "Sports", cap: "Sports Complex" },
              { src: medical, alt: "Hospital", cap: "Teaching Hospital" },
              { src: fest, alt: "Cultural Fest", cap: "Annual Fest" },
              { src: convocation, alt: "Convocation", cap: "Convocation 2025", span: "lg:col-span-2" },
            ].map((g, i) => (
              <div key={i} className={`reveal delay-${(i % 4) + 1} ${g.span ?? ""}`}>
                <div className="img-frame group h-full">
                  <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover aspect-[4/3]" width={800} height={600} />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[var(--navy-deep)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold">{g.cap}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="reveal max-w-3xl mx-auto text-center">
          <h2 className="sec-title text-white">Ready to <em>Begin?</em></h2>
          <p className="mt-5 text-white/60 leading-relaxed">Join the legacy. Write your chapter.</p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Magnet><Link to="/connect" className="btn-magnet btn-primary">Apply Now</Link></Magnet>
            <Magnet><Link to="/programs" className="btn-magnet btn-ghost">View Programs</Link></Magnet>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
