import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Magnet, Tilt } from "@/components/Cinematic";
import h1 from "@/assets/hostel-1.jpg";
import h2 from "@/assets/hostel-2.jpg";
import h3 from "@/assets/hostel-3.jpg";

export const Route = createFileRoute("/hostels")({
  head: () => ({
    meta: [
      { title: "Hostels — Parul University | Premium Residential Living" },
      { name: "description", content: "AC and non-AC hostels for boys & girls. 24/7 security, gourmet dining, gym, laundry. Premium residential life at Parul University." },
      { property: "og:title", content: "Hostels · Parul University" },
      { property: "og:description", content: "Premium residential living for 18,000+ students." },
      { property: "og:image", content: h1 },
    ],
  }),
  component: HostelsPage,
});

const HOSTELS = [
  {
    img: h1, name: "Crystal Residency", type: "Boys & Girls · AC",
    rooms: "Single / Twin / Triple", capacity: "1,800 beds",
    amenities: ["AC", "Wi-Fi", "Laundry", "Study Hall", "Gym", "24/7 Security"],
  },
  {
    img: h2, name: "Sapphire Block", type: "Girls Only · Premium",
    rooms: "Twin Sharing", capacity: "1,200 beds",
    amenities: ["Wi-Fi", "Mess", "CCTV", "Recreation", "Power Backup", "Medical"],
  },
  {
    img: h3, name: "Pearl Tower", type: "Boys · Standard & AC",
    rooms: "Triple / Quad", capacity: "2,400 beds",
    amenities: ["Mess", "Wi-Fi", "Indoor Sports", "Common Room", "Laundry"],
  },
  {
    img: h1, name: "Emerald Heights", type: "PG Scholars · AC",
    rooms: "Single Sharing", capacity: "600 beds",
    amenities: ["Single", "Wi-Fi", "Workspace", "Cafe", "Library Access"],
  },
  {
    img: h2, name: "Ruby Residences", type: "Girls · Premium AC",
    rooms: "Twin Sharing", capacity: "900 beds",
    amenities: ["AC", "Cafe", "Yoga Hall", "Salon", "24/7 Wi-Fi"],
  },
  {
    img: h3, name: "Topaz Hostel", type: "Boys · Standard",
    rooms: "Quad Sharing", capacity: "1,500 beds",
    amenities: ["Mess", "Wi-Fi", "Sports Field", "Common Room"],
  },
];

const PERKS = [
  { i: "🛏", t: "Premium rooms", d: "AC and non-AC options. Single, twin, triple, quad sharing across modern blocks." },
  { i: "🍽", t: "Gourmet dining", d: "Multi-cuisine messes — North Indian, South Indian, Continental, Jain, Pure Veg." },
  { i: "🛡", t: "24/7 security", d: "CCTV, biometric access, female wardens, on-call medical, ambulance service." },
  { i: "🏋", t: "Fitness & wellness", d: "Gyms, yoga halls, sports courts, swimming pools — all included in hostel fees." },
  { i: "📚", t: "Study lounges", d: "Quiet zones, group study rooms, 24/7 Wi-Fi (1 Gbps), printing stations." },
  { i: "🎬", t: "Recreation", d: "Cinema rooms, indoor games, music rooms, outdoor amphitheatre." },
];

function HostelsPage() {
  return (
    <SiteShell>
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-16 lg:pb-20 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-end">
            <div>
              <div className="eyebrow mb-5 animate-fade-up">Residential Life · 18,000+ Beds</div>
              <h1 className="font-display text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.02] text-white animate-blur-in">
                Live <em className="italic text-gradient-gold">Premium</em>
                <br />Study <span className="outline-stroke">Better</span>
              </h1>
            </div>
            <p className="text-white/65 leading-relaxed text-lg font-light"
              style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.4s both" }}>
              Hotel-grade residences across the campus. From single AC suites to vibrant
              communal blocks — every option includes Wi-Fi, mess, security and round-the-clock
              support.
            </p>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="relative py-12 sm:py-14 lg:py-16 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PERKS.map((p, i) => (
            <div key={p.t} className={`reveal delay-${(i % 3) + 1}`}>
              <div className="glass-dark rounded-2xl p-7 h-full group hover:border-[var(--gold)]/40 transition">
                <div className="text-3xl mb-4">{p.i}</div>
                <h3 className="font-display text-xl text-white mb-2">{p.t}</h3>
                <p className="text-sm text-white/55 leading-relaxed font-light">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hostel grid */}
      <section className="relative py-14 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto">
          <div className="text-center mb-14">
            <div className="reveal eyebrow inline-flex justify-center mb-4">Choose Your Block</div>
            <h2 className="reveal delay-1 sec-title text-white">Six Premium <em>Residences</em></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOSTELS.map((h, i) => (
              <div key={h.name} className={`reveal delay-${(i % 3) + 1}`}>
                <Tilt>
                  <div className="glass-dark rounded-2xl overflow-hidden group hover:shadow-gold transition-shadow duration-500">
                    <div className="relative h-56 overflow-hidden">
                      <img src={h.img} alt={h.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" width={600} height={400} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/80 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass-dark text-[0.62rem] tracking-[0.25em] uppercase text-[var(--gold-2)] font-semibold">
                        {h.type}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl text-white">{h.name}</h3>
                      <div className="mt-3 flex flex-col gap-1.5 text-sm text-white/60">
                        <div className="flex items-center gap-2"><span className="text-[var(--gold)]">●</span> {h.rooms}</div>
                        <div className="flex items-center gap-2"><span className="text-[var(--gold)]">●</span> {h.capacity}</div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-[var(--gold)]/15 flex flex-wrap gap-1.5">
                        {h.amenities.map((a) => (
                          <span key={a} className="text-[0.65rem] px-2 py-1 rounded-full bg-[var(--gold)]/10 text-[var(--gold-2)] border border-[var(--gold)]/20 font-semibold">
                            {a}
                          </span>
                        ))}
                      </div>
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
          <h2 className="sec-title text-white">Reserve Your <em>Room</em></h2>
          <p className="mt-5 text-white/60">Allotment opens with your admission offer. Book a hostel tour during your campus visit.</p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Magnet><Link to="/connect" className="btn-magnet btn-primary">Apply & Book</Link></Magnet>
            <Magnet><Link to="/connect" className="btn-magnet btn-ghost">Schedule Visit</Link></Magnet>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
