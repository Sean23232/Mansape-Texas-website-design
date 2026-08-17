import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Scissors, Hand, Flower2, ChevronRight, Quote } from "lucide-react";

const services = [
  { icon: Sparkles, title: "Full Body Hair Removal", desc: "Comprehensive treatment across all body zones. Precise, consistent, and tailored to your skin and hair type.", price: "Starting at [$XX]" },
  { icon: Scissors, title: "Targeted Body Treatments", desc: "Focused sessions on arms, back, chest, legs, or any specific zone. Fast, precise, and effective.", price: "Starting at [$XX]" },
  { icon: Hand, title: "Facials & Skincare", desc: "Advanced men's facial treatments designed to cleanse, revive, and protect — from deep hydration to targeted correction.", price: "Starting at [$XX]" },
  { icon: Flower2, title: "Beard Care", desc: "Precision shaping, conditioning, and maintenance to keep your beard refined and healthy.", price: "Starting at [$XX]" },
  { icon: Sparkles, title: "Manicure & Pedicure", desc: "Clean, professional nail care with attention to detail — trim, shape, and finish for a polished look.", price: "Starting at [$XX]" },
];

const testimonials = [
  { quote: "Five years and still coming back. The consistency, the discretion, and the results are unmatched in North Texas.", name: "Derek R.", tag: "Loyal Client — 5 Years" },
  { quote: "Clean. Professional. The environment alone makes you feel like you're in a premium retreat rather than a clinic.", name: "Marcus T.", tag: "Regular Client" },
  { quote: "As a competitive bodybuilder, precision matters. Marilu delivers exactly what she promises — professional, consistent, and precise.", name: "Jordan P.", tag: "Athlete / Bodybuilder" },
];

export default function Home() {
  useEffect(() => { document.title = "ManScape Texas — Men's Grooming & Body Treatment Studio"; }, []);
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0">
          <img src="/images/hero-main.jpg" alt="ManScape Texas luxury studio" className="w-full h-full object-cover opacity-60" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-24 w-full">
          <div className="max-w-3xl">
            <span className="inline-block font-condensed text-gold text-xs md:text-sm tracking-[0.3em] uppercase mb-6">Body. Skin. Nails.</span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.92] text-cream mb-8">
              The destination for <br />
              <span className="italic font-normal text-cream-soft">refined men's grooming</span> <br />
              in North Texas.
            </h1>
            <div className="gold-line max-w-md mb-6" />
            <p className="text-cream/70 text-base md:text-lg leading-relaxed max-w-xl mb-3">
              Conveniently located in McKinney, minutes from Sam Rayburn Tollway and Stacy Road.
            </p>
            <p className="text-cream/60 text-sm md:text-base leading-relaxed max-w-2xl mb-10">
              Full body hair removal, targeted body treatments, and advanced skincare — performed with refined technique for precise, consistent results. Your time to relax, recharge, and reset.
            </p>
            <a href="#" className="inline-flex items-center gap-3 bg-gold text-ink px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold rounded-sm hover:bg-cream transition-colors shadow-xl shadow-gold/20">
              Schedule Appointment
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ===== MORE THAN A TREATMENT ===== */}
      <section className="relative bg-ink py-28 lg:py-36" aria-label="Experience">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="font-condensed text-gold text-xs tracking-[0.25em] uppercase block mb-4">The Experience</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-cream mb-8">
                More Than a Treatment — <br />
                <span className="italic text-cream-soft">It's a Moment to Unwind.</span>
              </h2>
              <div className="gold-line w-24 mb-6" />
              <p className="text-cream/70 text-base md:text-lg leading-[1.7] mb-5">
                From the moment you arrive, the treatment begins. Soft lighting. Quiet calm. A space designed for men who take care of themselves — not as an afterthought, but as a priority.
              </p>
              <p className="text-cream/60 text-base leading-[1.7] mb-8">
                This isn't just grooming. It's your time to relax, recharge, and reset. Every session is tailored to you — your skin, your hair, your goals.
              </p>
              <Link to="/hair-removal-options" className="inline-flex items-center gap-2 text-gold text-sm uppercase tracking-[0.15em] font-medium hover:text-cream transition-colors group">
                Explore Services
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl shadow-black/50">
                <img src="/images/hero-treatment.jpg" alt="Luxury men's spa interior" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-gold/30 rounded-sm hidden lg:block" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="relative bg-charcoal py-28 lg:py-36" aria-label="Services">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-3">Treatment Menu</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-cream mb-6">Men's Grooming & Skin Treatment Menu</h2>
            <p className="text-cream/60 text-sm md:text-base leading-relaxed">
              All services are by appointment only. Same-day requests are available via text. Service times are approximate and tailored to each client.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <Link
                key={s.title}
                to="/hair-removal-options"
                className="group bg-ink border border-white/[0.06] rounded-sm p-7 lg:p-8 hover:border-gold/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/[0.05]"
              >
                <div className="w-12 h-12 rounded-full bg-card border border-white/[0.08] flex items-center justify-center text-gold mb-6 group-hover:border-gold/40 group-hover:text-cream transition-colors">
                  <s.icon size={22} />
                </div>
                <h3 className="font-display text-xl md:text-2xl text-cream mb-3 group-hover:text-gold transition-colors">{s.title}</h3>
                <p className="text-cream/60 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-xs uppercase tracking-[0.15em] text-gold font-medium">{s.price}</span>
              </Link>
            ))}
            {/* Coming Soon Card */}
            <div className="group bg-ink border border-gold/30 rounded-sm p-7 lg:p-8 relative overflow-hidden gold-glow">
              <div className="absolute top-0 right-0 bg-gold text-ink text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-bl-sm">Coming Soon</div>
              <div className="w-12 h-12 rounded-full bg-card border border-gold/30 flex items-center justify-center text-gold mb-6">
                <Sparkles size={22} />
              </div>
              <h3 className="font-display text-xl md:text-2xl text-cream mb-3">Men's Hair System — Hair Piece Installation</h3>
              <p className="text-cream/60 text-sm leading-relaxed mb-2">Advanced hair replacement services for a refined, natural look. Launching soon.</p>
              <span className="text-xs uppercase tracking-[0.15em] text-gold font-medium">Details coming</span>
            </div>
          </div>

          <div className="text-center mt-14">
            <Link to="/hair-removal-options" className="inline-flex items-center gap-3 bg-gold text-ink px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold rounded-sm hover:bg-cream transition-colors shadow-xl shadow-gold/15">
              View Full Menu
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PASSION STRIP ===== */}
      <section className="relative bg-ink py-24 lg:py-32 border-y border-white/[0.05]" aria-label="Passion">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-6">Our Passion</span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-cream mb-8">Our Passion for ManScaping</h2>
          <div className="gold-line w-24 mx-auto mb-8" />
          <p className="text-cream/70 text-base md:text-xl leading-[1.7] max-w-3xl mx-auto mb-4">
            Highly trained, licensed professionals working with all body types and age groups. ManScape Texas is part of an essential self-care routine — physical appearance is the top priority.
          </p>
          <p className="text-cream/50 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Whether you're a first-time client or a long-time regular, the experience is built around you — your goals, your comfort, and your results.
          </p>
          <div className="mt-10">
            <Link to="/about-us" className="inline-flex items-center gap-2 text-gold text-sm uppercase tracking-[0.15em] font-medium hover:text-cream transition-colors">
              Learn More About Us <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="relative bg-charcoal py-28 lg:py-36" aria-label="Testimonials">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-3">Client Words</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-cream">Trusted by Men Who Take Care</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-ink border border-white/[0.06] rounded-sm p-8 lg:p-10 relative hover:border-gold/20 transition-colors">
                <Quote size={32} className="text-gold/30 mb-6" strokeWidth={1.5} />
                <blockquote className="text-cream/90 text-base md:text-lg leading-[1.65] italic font-display mb-8">"{t.quote}"</blockquote>
                <div className="border-t border-white/[0.08] pt-5">
                  <p className="font-display text-xl text-cream">{t.name}</p>
                  <p className="text-xs text-gold uppercase tracking-[0.15em] font-medium mt-1">{t.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA / CONTACT ===== */}
      <section className="relative bg-ink py-24 lg:py-32" aria-label="Contact">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="bg-card border border-white/[0.06] rounded-sm overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-14">
                <h2 className="font-display text-3xl md:text-5xl font-light leading-[1.1] text-cream mb-6">Have a Question?</h2>
                <p className="text-cream/70 text-base md:text-lg leading-relaxed mb-8">Contact us today to learn more about our full line of services, availability, and personalized treatment plans.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="tel:+18778008746" className="inline-flex items-center justify-center gap-2 bg-gold text-ink px-7 py-4 text-xs uppercase tracking-[0.2em] font-bold rounded-sm hover:bg-cream transition-colors shadow-lg shadow-gold/10">
                    Call or Text Us
                  </a>
                  <a href="#" className="inline-flex items-center justify-center gap-2 bg-transparent border border-gold/40 text-gold px-7 py-4 text-xs uppercase tracking-[0.2em] font-bold rounded-sm hover:bg-gold hover:text-ink transition-all">
                    Request Appointment
                  </a>
                </div>
                <div className="mt-8 p-4 bg-ink border border-white/[0.05] rounded-sm">
                  <p className="text-xs text-cream/50 leading-relaxed">
                    <strong className="text-cream/80">Walk-ins welcome</strong> from 11:00 AM to 2:00 PM. However, appointments take priority.
                  </p>
                </div>
              </div>
              <div className="relative min-h-[320px] lg:min-h-full">
                <iframe
                  title="ManScape Texas Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3346.3!2d-96.6053!3d33.1962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864fffc8f25aec8f%3A0xd481c4e66b72e2e!2sMcKinney%2C%20TX!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                  className="w-full h-full min-h-[320px] lg:min-h-full absolute inset-0 border-0 grayscale contrast-125"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
