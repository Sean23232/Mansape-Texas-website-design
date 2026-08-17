import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Award, ShieldCheck, HeartPulse, Sparkles, ChevronRight } from "lucide-react";

const pillars = [
  { icon: ShieldCheck, title: "Discretion", desc: "Private sessions in a calm, refined environment. Your comfort and privacy are always central." },
  { icon: Award, title: "Precision", desc: "Every treatment is tailored to your skin, hair type, and goals — with consistent, refined technique." },
  { icon: HeartPulse, title: "Comfort", desc: "Soft lighting, quiet atmosphere, and personalized attention from the moment you arrive." },
  { icon: Sparkles, title: "Consistency", desc: "Results you can rely on — session after session — with long-term plans built for you." },
];

export default function About() {
  useEffect(() => { document.title = "About Us — ManScape Texas"; }, []);
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-charcoal pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden" aria-label="About Hero">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/about-portrait.jpg" alt="ManScape Texas founder" className="w-full h-full object-cover grayscale" loading="eager" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/60" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-4">About Us</span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.92] text-cream mb-8">About ManScape Texas</h1>
          <p className="text-cream/70 text-base md:text-xl leading-relaxed max-w-2xl">A refined men's grooming and body treatment studio built for men who take care of themselves — with precision, discretion, and care.</p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ink py-24 lg:py-32" aria-label="Story">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light leading-[1.1] text-cream mb-6">The Studio & The Founder</h2>
            <div className="gold-line w-24 mb-8" />
            <p className="text-cream/70 text-base leading-[1.75] mb-5">
              ManScape Texas was founded with a clear vision: to give men a private, professional, and refined space to take care of their body — without the clinical feel of a medical office or the casual vibe of a standard salon.
            </p>
            <p className="text-cream/70 text-base leading-[1.75] mb-5">
              Marilu brings years of experience, licensing, and certification to every session. As an ASCP member with advanced training in men's grooming and body treatments, she works with all body types and age groups — delivering consistent results with a calm, personal approach.
            </p>
            <p className="text-cream/60 text-base leading-[1.75]">
              The studio in McKinney is designed as a quiet retreat: dark tones, warm gold lighting, premium materials, and an atmosphere where men can relax, recharge, and reset.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl shadow-black/50">
              <img src="/images/about-portrait.jpg" alt="Marilu, founder of ManScape Texas" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-5 -right-2 w-28 h-28 border border-gold/20 rounded-sm hidden lg:block" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Passion Full */}
      <section className="bg-charcoal py-24 lg:py-28 border-y border-white/[0.05]" aria-label="Passion">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-6">Our Passion</span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-cream mb-8">Our Passion for ManScaping</h2>
          <div className="gold-line w-24 mx-auto mb-8" />
          <p className="text-cream/70 text-base md:text-xl leading-[1.7] max-w-3xl mx-auto mb-5">
            Highly trained, licensed professionals working with all body types and age groups. ManScape Texas is part of an essential self-care routine — physical appearance is the top priority.
          </p>
          <p className="text-cream/50 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-10">
            Whether you're a first-time client or a long-time regular, the experience is built around you — your goals, your comfort, and your results. We believe grooming should feel like an investment in yourself, not a chore.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-ink px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold rounded-sm hover:bg-cream transition-colors shadow-xl shadow-gold/15">
            Schedule Appointment <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-ink py-24 lg:py-32" aria-label="Pillars">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-3">What We Stand For</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-cream">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => (
              <div key={p.title} className="bg-card border border-white/[0.06] rounded-sm p-8 text-center hover:border-gold/20 transition-all hover:-translate-y-1">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-ink border border-white/[0.08] flex items-center justify-center text-gold shadow-inner shadow-gold/5">
                  <p.icon size={24} />
                </div>
                <h3 className="font-display text-2xl text-cream mb-3">{p.title}</h3>
                <p className="text-cream/60 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Re-feature */}
      <section className="bg-charcoal py-24 lg:py-28" aria-label="Testimonials">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 text-center mb-14">
          <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-3">Client Words</span>
          <h2 className="font-display text-3xl md:text-5xl font-light text-cream">Trusted By Men Who Take Care</h2>
        </div>
        <div className="max-w-5xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-6">
          {[
            { quote: "Five years and still coming back. The consistency, the discretion, and the results are unmatched in North Texas.", name: "Derek R.", tag: "Loyal Client — 5 Years" },
            { quote: "Clean. Professional. The environment alone makes you feel like you're in a premium retreat rather than a clinic.", name: "Marcus T.", tag: "Regular Client" },
            { quote: "As a competitive bodybuilder, precision matters. Marilu delivers exactly what she promises — professional, consistent, and precise.", name: "Jordan P.", tag: "Athlete / Bodybuilder" },
          ].map((t) => (
            <div key={t.name} className="bg-ink border border-white/[0.06] rounded-sm p-8 text-left relative">
              <div className="text-gold/30 text-5xl font-display leading-none mb-4">"</div>
              <blockquote className="text-cream/90 text-base leading-relaxed mb-6 font-display italic">{t.quote}</blockquote>
              <div className="border-t border-white/[0.08] pt-4">
                <p className="font-display text-lg text-cream">{t.name}</p>
                <p className="text-xs text-gold uppercase tracking-[0.15em] font-medium">{t.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
