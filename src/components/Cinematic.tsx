import { useEffect, useRef, useState } from "react";

/** Custom cursor with hover detection */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx, dy = my, rx = mx, ry = my;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const tick = () => {
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate(${dx}px, ${dy}px) translate(-50%,-50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, .magnet, [data-cursor='hover'], input, textarea")) {
        document.body.classList.add("hovering");
      }
    };
    const out = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, .magnet, [data-cursor='hover'], input, textarea")) {
        document.body.classList.remove("hovering");
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}

/** Reveal-on-scroll hook */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Cinematic intro loader */
export function Loader() {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOut(true), 1900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-5 bg-[var(--navy-deep)] transition-all duration-700 ${
        out ? "opacity-0 pointer-events-none" : ""
      }`}
      aria-hidden={out}
    >
      <div className="absolute inset-0 opacity-40" style={{ background: "var(--grad-aurora)" }} />
      <div className="relative w-20 h-20 grid place-items-center rounded-full border border-[var(--gold)]/30 animate-pulse-ring">
        <svg viewBox="0 0 24 24" className="w-9 h-9 fill-[var(--gold-2)]">
          <path d="M12 2L2 7l10 5 10-5-10-5zm0 7L4 5.5V13l8 4 8-4V5.5L12 9zm-7 7v3l7 3.5L19 19v-3l-7 3.5L5 16z" />
        </svg>
      </div>
      <div className="font-display text-3xl text-white animate-fade-up relative">Parul University</div>
      <div className="text-[0.65rem] tracking-[0.4em] uppercase text-[var(--gold-2)] relative">
        Yahan Possible Hai
      </div>
      <div className="w-44 h-[2px] bg-white/10 rounded overflow-hidden relative">
        <div className="loader-bar" />
      </div>
    </div>
  );
}

/** 3D tilt wrapper */
export function Tilt({ children, className = "", strength = 6 }: { children: React.ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  const tick = () => {
    const el = ref.current;
    if (!el) return;
    current.current.x += (target.current.x - current.current.x) * 0.08;
    current.current.y += (target.current.y - current.current.y) * 0.08;
    el.style.transform = `perspective(1200px) rotateY(${current.current.x * strength}deg) rotateX(${-current.current.y * strength}deg)`;
    el.style.setProperty("--mx", `${(current.current.x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(current.current.y + 0.5) * 100}%`);
    if (Math.abs(target.current.x - current.current.x) > 0.001 || Math.abs(target.current.y - current.current.y) > 0.001) {
      raf.current = requestAnimationFrame(tick);
    } else {
      raf.current = null;
    }
  };

  const ensureTick = () => {
    if (raf.current == null) raf.current = requestAnimationFrame(tick);
  };

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    target.current.x = (e.clientX - r.left) / r.width - 0.5;
    target.current.y = (e.clientY - r.top) / r.height - 0.5;
    ensureTick();
  };
  const onLeave = () => {
    target.current.x = 0;
    target.current.y = 0;
    ensureTick();
  };

  useEffect(() => () => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
  }, []);

  return (
    <div style={{ perspective: "1200px" }} className={className}>
      <div ref={ref} className="tilt-card" onMouseMove={onMove} onMouseLeave={onLeave} style={{ willChange: "transform" }}>
        {children}
      </div>
    </div>
  );
}

/** Magnetic effect on element */
export function Magnet({ children, strength = 0.35, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`magnet inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

/** Animated gradient orbs background + grain */
export function OrbsBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--navy-deep)]">
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-[120px] opacity-30 animate-float-orb"
        style={{ background: "var(--gold)" }} />
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 animate-float-orb"
        style={{ background: "var(--navy-2)", animationDelay: "-7s" }} />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 animate-float-orb"
        style={{ background: "var(--gold-2)", animationDelay: "-14s" }} />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }} />
      <div className="absolute inset-0 grain" />
    </div>
  );
}

/** Scroll progress bar */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tick = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      if (ref.current) ref.current.style.transform = `scaleX(${scrolled / 100})`;
    };
    window.addEventListener("scroll", tick, { passive: true });
    return () => window.removeEventListener("scroll", tick);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[800] bg-transparent">
      <div
        ref={ref}
        className="h-full origin-left"
        style={{ background: "var(--grad-gold)", transform: "scaleX(0)" }}
      />
    </div>
  );
}

/** Marquee ticker */
export function Marquee({ items, duration = 40, className = "" }: { items: string[]; duration?: number; className?: string }) {
  const list = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-ticker"
        style={{ ["--dur" as never]: `${duration}s` }}
      >
        {list.map((t, i) => (
          <span key={i} className="flex items-center px-8 text-sm tracking-[0.3em] uppercase text-white/50 whitespace-nowrap">
            {t}
            <span className="ml-8 text-[var(--gold)]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Animated particle constellation network — canvas */
export function ParticleField({ density = 70 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = (c.width = c.offsetWidth * devicePixelRatio);
    let h = (c.height = c.offsetHeight * devicePixelRatio);
    const dpr = devicePixelRatio;
    let mouseX = -9999, mouseY = -9999;

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    const pts: P[] = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25 * dpr,
      vy: (Math.random() - 0.5) * 0.25 * dpr,
      r: (Math.random() * 1.4 + 0.4) * dpr,
    }));

    const onMove = (e: MouseEvent) => {
      const r = c.getBoundingClientRect();
      mouseX = (e.clientX - r.left) * dpr;
      mouseY = (e.clientY - r.top) * dpr;
    };
    const onLeave = () => { mouseX = mouseY = -9999; };
    const onResize = () => {
      w = c.width = c.offsetWidth * dpr;
      h = c.height = c.offsetHeight * dpr;
    };

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      // links
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        // mouse repulsion
        const mdx = a.x - mouseX, mdy = a.y - mouseY;
        const md2 = mdx * mdx + mdy * mdy;
        if (md2 < 22000 * dpr * dpr) {
          const f = (1 - md2 / (22000 * dpr * dpr)) * 0.6;
          a.x += (mdx / Math.sqrt(md2 + 1)) * f * 4;
          a.y += (mdy / Math.sqrt(md2 + 1)) * f * 4;
        }

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const max = 14000 * dpr * dpr;
          if (d2 < max) {
            const o = 1 - d2 / max;
            ctx.strokeStyle = `rgba(212, 175, 105, ${o * 0.35})`;
            ctx.lineWidth = 0.6 * dpr;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(232, 200, 140, 0.85)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [density]);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />;
}

/** Spotlight that follows the cursor inside its container */
export function Spotlight({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", move);
    return () => el.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          "radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), oklch(0.82 0.14 82 / 0.18), transparent 60%)",
      }}
    />
  );
}

/** Number that counts up when in view */
export function CountUp({ to, suffix = "", prefix = "", duration = 1800, className = "" }: { to: number; suffix?: string; prefix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          const t0 = performance.now();
          const step = (t: number) => {
            const p = Math.min((t - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.floor(eased * to));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref} className={className}>{prefix}{n.toLocaleString()}{suffix}</span>;
}

/** Parallax — translates content based on scroll position */
export function Parallax({ children, speed = 0.15, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${center * -speed}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);
  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
}

/** 3D rotating logo carousel */
export function LogoRing({ logos }: { logos: string[] }) {
  const r = 220;
  return (
    <div className="logo-ring-stage">
      <div className="logo-ring-floor" aria-hidden />
      <div className="logo-ring">
        {logos.map((l, i) => {
          const angle = (i / logos.length) * 360;
          return (
            <div
              key={l}
              className="logo-ring-item"
              style={{ transform: `rotateY(${angle}deg) translateZ(${r}px)` }}
            >
              <span className="logo-chip font-display text-xl whitespace-nowrap">
                {l}
              </span>
            </div>
          );
        })}
      </div>
      <div className="logo-ring-glow" aria-hidden />
    </div>
  );
}
