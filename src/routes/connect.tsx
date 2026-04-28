import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { Magnet, Tilt } from "@/components/Cinematic";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Connect — Parul University | Apply & Get In Touch" },
      { name: "description", content: "Apply to Parul University 2025–26. Talk to admissions, schedule a campus visit, or find us on social media." },
      { property: "og:title", content: "Connect · Parul University" },
      { property: "og:description", content: "Apply, visit, ask. We're here." },
    ],
  }),
  component: ConnectPage,
});

const SOCIAL = [
  { l: "Instagram", c: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", h: "@paruluniversity" },
  { l: "X / Twitter", c: "#000", h: "@parul_univ" },
  { l: "Facebook", c: "#1877f2", h: "/ParulUniversity" },
  { l: "YouTube", c: "#ff0000", h: "/@paruluniversity" },
  { l: "LinkedIn", c: "#0a66c2", h: "/parul-university" },
  { l: "WhatsApp", c: "#25d366", h: "Chat now" },
];

function ConnectPage() {
  const [done, setDone] = useState(false);
  return (
    <SiteShell>
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-14 lg:pb-16 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto text-center">
          <div className="eyebrow inline-flex justify-center mb-5 animate-fade-up">Admissions Open · 2025–26</div>
          <h1 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[1.02] text-white animate-blur-in">
            Let's Make It<br /><em className="italic text-gradient-gold">Possible</em>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-white/60 text-lg font-light"
            style={{ animation: "fade-up 0.8s var(--ease-out-soft) 0.4s both" }}>
            Tell us a bit about yourself. An admissions counsellor will reach out within 24 hours.
          </p>
        </div>
      </section>

      <section className="relative py-12 sm:py-14 lg:py-16 px-5 sm:px-6 lg:px-12">
        <div className="max-w-[1480px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-10">
          {/* Form */}
          <div className="reveal">
            <Tilt>
              <form
                onSubmit={(e) => { e.preventDefault(); setDone(true); }}
                className="glass-dark rounded-3xl p-8 lg:p-10 space-y-5 shadow-deep"
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Full Name" name="name" placeholder="Riya Sharma" />
                  <Field label="Phone" name="phone" placeholder="+91 98765 43210" />
                </div>
                <Field label="Email" name="email" type="email" placeholder="riya@email.com" />
                <div className="grid md:grid-cols-2 gap-5">
                  <SelectField label="Interested Faculty" options={["Engineering", "Management", "Medical", "Law", "Design", "Pharmacy", "Other"]} />
                  <SelectField label="Program Level" options={["UG (Bachelor's)", "PG (Master's)", "PhD", "Diploma", "Online"]} />
                </div>
                <Field label="City / State" name="city" placeholder="Vadodara, Gujarat" />
                <div>
                  <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold">Message</label>
                  <textarea
                    rows={4}
                    placeholder="What would you like to know?"
                    className="mt-2 w-full bg-white/5 border border-[var(--gold)]/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] focus:bg-white/10 transition resize-none"
                  />
                </div>
                <Magnet>
                  <button type="submit" className="btn-magnet btn-primary w-full justify-center">
                    {done ? "✓ Sent! We'll be in touch" : "Submit Inquiry"}
                  </button>
                </Magnet>
              </form>
            </Tilt>
          </div>

          {/* Side info */}
          <div className="space-y-5">
            <div className="reveal delay-1 glass-dark rounded-2xl p-7">
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold mb-4">Admissions Office</div>
              <div className="space-y-3 text-white/75">
                <div>📞 <a className="hover:text-[var(--gold-2)]" href="tel:+91xxxxxxxxxx">+91 xxxxx xxxxx</a></div>
                <div>✉️ <a className="hover:text-[var(--gold-2)]" href="mailto:admission@paruluniversity.ac.in">admission@paruluniversity.ac.in</a></div>
                <div>📍 P.O. Limda, Ta. Waghodia<br />Vadodara — 391760, Gujarat</div>
              </div>
            </div>

            <div className="reveal delay-2 glass-dark rounded-2xl p-7">
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold mb-4">Quick Stats</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { n: "24h", l: "Reply Time" },
                  { n: "100%", l: "Scholarships" },
                  { n: "48h", l: "Decisions" },
                  { n: "Free", l: "Campus Tours" },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl bg-[var(--gold)]/5 border border-[var(--gold)]/15 p-3">
                    <div className="font-display text-2xl text-gradient-gold">{s.n}</div>
                    <div className="text-[0.6rem] tracking-[0.25em] uppercase text-white/50 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal delay-3 glass-dark rounded-2xl p-7">
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold mb-4">Find Us Online</div>
              <div className="grid grid-cols-3 gap-3">
                {SOCIAL.map((s) => (
                  <a key={s.l} className="group relative aspect-square rounded-xl overflow-hidden border border-[var(--gold)]/20 cursor-none flex flex-col items-center justify-center gap-1 transition-transform hover:-translate-y-1">
                    <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500" style={{ background: s.c }} />
                    <span className="relative text-[0.62rem] tracking-[0.2em] uppercase text-white/70 group-hover:text-white font-semibold">{s.l}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Field({ label, name, placeholder, type = "text" }: { label: string; name: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="mt-2 w-full bg-white/5 border border-[var(--gold)]/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] focus:bg-white/10 transition"
      />
    </div>
  );
}
function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)] font-semibold">{label}</label>
      <select
        required
        className="mt-2 w-full bg-white/5 border border-[var(--gold)]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--gold)] focus:bg-white/10 transition appearance-none"
      >
        <option value="" className="bg-[var(--navy-deep)]">Choose…</option>
        {options.map((o) => <option key={o} className="bg-[var(--navy-deep)]">{o}</option>)}
      </select>
    </div>
  );
}
