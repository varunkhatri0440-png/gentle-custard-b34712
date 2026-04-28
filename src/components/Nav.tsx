import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Magnet } from "./Cinematic";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programs" },
  { to: "/about", label: "About" },
  { to: "/placements", label: "Placements" },
  { to: "/hostels", label: "Hostels" },
  { to: "/connect", label: "Connect" },
] as const;

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-[700] transition-all duration-500 ${
        stuck ? "py-3 bg-[var(--navy-deep)]/80 backdrop-blur-xl border-b border-[var(--gold)]/15" : "py-5"
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 grid place-items-center rounded-xl bg-gradient-to-br from-[var(--gold)] to-[var(--gold-3)] overflow-hidden shadow-gold transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[var(--navy-deep)] relative z-10 transition-transform duration-500 group-hover:rotate-[360deg]">
              <path d="M12 2L2 7l10 5 10-5-10-5zm0 7L4 5.5V13l8 4 8-4V5.5L12 9z" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-white">Parul</div>
            <div className="text-[0.55rem] tracking-[0.35em] uppercase text-[var(--gold-2)] font-semibold">University</div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => {
            const active = loc.pathname === n.to;
            return (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className={`relative block px-4 py-2 text-[0.78rem] font-medium tracking-[0.18em] uppercase overflow-hidden group ${
                    active ? "text-[var(--gold-2)]" : "text-white/70 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{n.label}</span>
                  <span
                    className="absolute inset-x-3 bottom-1 h-px bg-[var(--gold)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
                    style={{ transform: active ? "scaleX(1)" : undefined }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Magnet>
            <Link to="/connect" className="btn-magnet btn-primary">
              Apply 2025–26
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-6-6l6 6-6 6" /></svg>
            </Link>
          </Magnet>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-11 h-11 grid place-items-center rounded-full glass"
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-5 h-px bg-[var(--gold-2)] transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`block w-5 h-px bg-[var(--gold-2)] transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-px bg-[var(--gold-2)] transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {/* mobile drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] glass-dark border-t border-[var(--gold)]/15 transition-all duration-500 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="px-6 py-6 space-y-1">
          {NAV.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                className="block px-4 py-3 rounded-xl text-white/80 hover:bg-[var(--gold)]/10 hover:text-[var(--gold-2)] text-sm tracking-[0.2em] uppercase font-medium"
              >
                {n.label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link to="/connect" className="btn-magnet btn-primary w-full justify-center">Apply 2025–26</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
