import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--gold)]/15 bg-[var(--navy-deep)] pt-20 pb-10 px-6 lg:px-12 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[180px] opacity-15"
        style={{ background: "var(--gold)" }} />
      <div className="relative max-w-[1480px] mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
          <div>
            <div className="font-display text-2xl text-white">
              Parul University
              <span className="block font-sans text-[0.6rem] tracking-[0.35em] uppercase text-[var(--gold-2)] mt-1">
                Yahan Possible Hai
              </span>
            </div>
            <p className="mt-5 text-sm text-white/55 leading-relaxed max-w-sm">
              India's youngest NAAC A++ university. 34,000+ students, 200+ programs, 150-acre campus
              in Vadodara — where every dream finds its path.
            </p>
            <div className="mt-6 flex gap-3">
              {["IG", "X", "in", "YT"].map((l) => (
                <a key={l} className="w-10 h-10 grid place-items-center rounded-full border border-[var(--gold)]/25 text-[var(--gold-2)] text-xs font-bold hover:bg-[var(--gold)] hover:text-[var(--navy-deep)] transition-colors duration-300">
                  {l}
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="Explore" items={[
            { to: "/", label: "Home" },
            { to: "/programs", label: "Programs" },
            { to: "/about", label: "About" },
            { to: "/placements", label: "Placements" },
          ]} />
          <FooterCol title="Campus" items={[
            { to: "/hostels", label: "Hostels" },
            { to: "/connect", label: "Contact" },
            { to: "/connect", label: "Apply" },
            { to: "/connect", label: "Visit" },
          ]} />
          <div>
            <h5 className="text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold mb-5">Reach Us</h5>
            <ul className="space-y-2 text-sm text-white/55">
              <li>P.O. Limda, Ta. Waghodia</li>
              <li>Vadodara — 391760</li>
              <li>Gujarat, India</li>
              <li className="pt-2 text-[var(--gold-2)]">+91 xxxxx xxxxx</li>
              <li className="text-[var(--gold-2)]">admission@paruluniversity.ac.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--gold)]/12 pt-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-white/30">© 2026 Parul University. All rights reserved.</span>
          <span className="font-display italic text-[var(--gold-2)]">"Yahan Possible Hai"</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h5 className="text-[0.65rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold mb-5">{title}</h5>
      <ul className="space-y-2">
        {items.map((i, k) => (
          <li key={k}>
            <Link to={i.to} className="text-sm text-white/55 hover:text-white transition-colors relative inline-block group">
              {i.label}
              <span className="absolute left-0 -bottom-px h-px w-0 bg-[var(--gold)] group-hover:w-full transition-all duration-300" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
