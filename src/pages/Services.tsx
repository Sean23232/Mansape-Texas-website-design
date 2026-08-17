import { useEffect } from "react";
import { Clock, Info } from "lucide-react";

const categories = [
  {
    title: "Face",
    services: [
      { name: "Eyebrow Shaping & Grooming", desc: "Precision shaping for a clean, defined brow line.", duration: "30 min", price: "[$XX]" },
      { name: "Nose Hair Removal", desc: "Clean, comfortable removal using refined technique.", duration: "15 min", price: "[$XX]" },
      { name: "Ear Hair Removal", desc: "Discreet, precise treatment for a polished appearance.", duration: "15 min", price: "[$XX]" },
      { name: "Upper Lip Hair Removal", desc: "Smooth, consistent results with minimal irritation.", duration: "20 min", price: "[$XX]" },
    ],
  },
  {
    title: "Body — Targeted",
    services: [
      { name: "Arm Hair Removal", desc: "Full arm or half-arm sessions tailored to your needs.", duration: "45–60 min", price: "[$XX]" },
      { name: "Back & Shoulder Hair Removal", desc: "Comprehensive treatment for a clean, smooth back.", duration: "60 min", price: "[$XX]" },
      { name: "Chest & Abdomen Hair Removal", desc: "Precise treatment across the torso for consistent results.", duration: "45–60 min", price: "[$XX]" },
      { name: "Leg Hair Removal", desc: "Full or targeted leg sessions with refined technique.", duration: "60–90 min", price: "[$XX]" },
    ],
  },
  {
    title: "Body — Full Packages",
    services: [
      { name: "Full Body Hair Removal — Standard", desc: "Complete treatment across all body zones. Recommended for first-time clients.", duration: "2.5–3 hrs", price: "[$XXX]" },
      { name: "Full Body Hair Removal — Extended", desc: "Comprehensive session including detailed touch-up zones and aftercare guidance.", duration: "3–3.5 hrs", price: "[$XXX]" },
      { name: "Full Body Package — 4 Sessions", desc: "Pre-paid package for consistent, long-term results with priority scheduling.", duration: "Varies", price: "[$XXXX]" },
    ],
  },
  {
    title: "Skin & Advanced Care",
    services: [
      { name: "Advanced Men's Facial", desc: "Deep cleanse, exfoliation, and hydration using clinical-grade products.", duration: "60 min", price: "[$XX]" },
      { name: "Skin Rejuvenation Treatment", desc: "Targeted correction for tone, texture, and hydration levels.", duration: "45 min", price: "[$XX]" },
      { name: "Beard Conditioning & Shaping", desc: "Precision styling, conditioning, and maintenance for a refined beard.", duration: "30 min", price: "[$XX]" },
      { name: "Manicure & Pedicure — Men's", desc: "Clean, professional nail care with detail-oriented finishing.", duration: "30 min", price: "[$XX]" },
    ],
  },
];

export default function Services() {
  useEffect(() => { document.title = "Hair Removal Options — ManScape Texas"; }, []);
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-charcoal pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden" aria-label="Services Hero">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-4">Service Menu</span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-8xl font-light leading-[0.92] text-cream mb-6">Hair Removal Options</h1>
          <p className="text-cream/60 text-base md:text-xl leading-relaxed max-w-2xl">
            Each treatment is performed with refined technique for precise, consistent results. All appointments are tailored to your skin type, hair density, and personal goals.
          </p>
        </div>
      </section>

      {/* Sticky Request Button */}
      <div className="sticky top-[72px] z-30 bg-ink/95 backdrop-blur-md border-b border-white/[0.06] shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-cream/50">
            <Info size={14} className="text-gold" />
            <span>Services by appointment. Same-day via text. Times approximate.</span>
          </div>
          <a href="#" className="bg-gold text-ink px-5 py-2 text-[11px] uppercase tracking-[0.15em] font-bold rounded-sm hover:bg-cream transition-colors shadow-md shadow-gold/10 whitespace-nowrap">Request Appointment</a>
        </div>
      </div>

      {/* Menu */}
      <section className="bg-ink py-20 lg:py-28" aria-label="Menu">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 space-y-24 lg:space-y-32">
          {categories.map((cat) => (
            <div key={cat.title}>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
                <h2 className="font-condensed text-gold text-lg md:text-xl tracking-[0.2em] uppercase whitespace-nowrap">{cat.title}</h2>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {cat.services.map((svc) => (
                  <div key={svc.name} className="bg-card border border-white/[0.05] rounded-sm p-6 lg:p-8 hover:border-gold/20 transition-all group">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="font-display text-xl md:text-2xl text-cream group-hover:text-gold transition-colors">{svc.name}</h3>
                      <span className="text-gold text-sm font-medium whitespace-nowrap font-sans">{svc.price}</span>
                    </div>
                    <p className="text-cream/50 text-sm leading-relaxed mb-3">{svc.desc}</p>
                    <div className="flex items-center gap-2 text-xs text-cream/40">
                      <Clock size={12} />
                      <span>{svc.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons / Upsells */}
      <section className="bg-charcoal py-24 lg:py-32 border-y border-white/[0.05]" aria-label="Upsells">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl md:text-5xl font-light text-cream mb-4">Related Treatments</h2>
          <p className="text-cream/50 text-base md:text-lg leading-relaxed mb-12 max-w-2xl">Enhance your session with targeted skincare, conditioning, or maintenance treatments.</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Advanced Men's Facial", desc: "Clinical-grade cleanse, exfoliation, and hydration.", price: "[$XX]" },
              { title: "Skin Rejuvenation", desc: "Targeted correction for tone, texture, and hydration.", price: "[$XX]" },
              { title: "Beard Conditioning", desc: "Precision shaping, conditioning, and maintenance.", price: "[$XX]" },
            ].map((item) => (
              <div key={item.title} className="bg-ink border border-white/[0.06] rounded-sm p-7 hover:border-gold/30 transition-all">
                <h3 className="font-display text-xl text-cream mb-2">{item.title}</h3>
                <p className="text-cream/50 text-sm leading-relaxed mb-4">{item.desc}</p>
                <span className="text-xs uppercase tracking-[0.15em] text-gold font-medium">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink py-24 lg:py-32" aria-label="FAQ">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl md:text-4xl font-light text-cream mb-2">Frequently Asked</h2>
          <p className="text-cream/50 text-sm mb-10">Quick answers to help you prepare for your visit.</p>
          <div className="space-y-6">
            {[
              { q: "What is your appointment policy?", a: "Appointments take priority. Same-day requests are welcome via text, but we recommend booking in advance to secure your preferred time." },
              { q: "What should I expect at my first visit?", a: "A brief consultation to discuss your goals, skin type, and any concerns. Your treatment will be tailored from the start. All sessions are performed with discretion and care." },
              { q: "Is the studio discreet and private?", a: "Absolutely. Each session is private, professional, and conducted in a calm, refined environment. Your comfort and privacy are central to everything we do." },
              { q: "Can I book a full body package?", a: "Yes. We offer full body packages and multi-session pricing. Contact us or request an appointment to discuss the right plan for you." },
            ].map((faq) => (
              <div key={faq.q} className="bg-card border border-white/[0.05] rounded-sm p-6 lg:p-8">
                <h3 className="font-display text-lg text-cream mb-2">{faq.q}</h3>
                <p className="text-cream/60 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <section className="bg-charcoal py-12 border-y border-gold/20" aria-label="Coming Soon">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="bg-gold/10 border border-gold/30 rounded-sm px-6 py-4 text-center md:text-left flex-1">
            <span className="font-condensed text-gold text-xs tracking-[0.25em] uppercase block mb-1">Coming Soon</span>
            <h3 className="font-display text-2xl text-cream">Men's Hair System — Hair Piece Installation</h3>
          </div>
          <p className="text-cream/60 text-sm leading-relaxed md:text-right md:max-w-md">Advanced hair replacement services for a refined, natural look. Launching soon — stay tuned for details.</p>
        </div>
      </section>
    </div>
  );
}
