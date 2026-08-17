import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Send } from "lucide-react";

export default function Contact() {
  useEffect(() => { document.title = "Contact — ManScape Texas"; }, []);
  const [form, setForm] = useState({ first: "", last: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
    setForm({ first: "", last: "", email: "", phone: "", message: "" });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-charcoal pt-36 pb-16 lg:pt-44 lg:pb-24 overflow-hidden" aria-label="Contact Hero">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <span className="font-condensed text-gold text-xs tracking-[0.3em] uppercase block mb-4">Contact</span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.92] text-cream mb-6">Get in Touch</h1>
          <p className="text-cream/60 text-base md:text-xl leading-relaxed max-w-2xl">Whether you have a question, want to check availability, or are ready to book — we're here to help.</p>
        </div>
      </section>

      <section className="bg-ink py-24 lg:py-32" aria-label="Contact Content">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 lg:gap-20">
          {/* Form */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-light text-cream mb-2">Send a Message</h2>
            <p className="text-cream/50 text-sm mb-10">We'll respond within one business day. For same-day booking, please call or text directly.</p>

            {sent ? (
              <div className="bg-card border border-gold/30 rounded-sm p-8 flex items-center gap-4 gold-glow">
                <CheckCircle2 size={36} className="text-gold shrink-0" />
                <div>
                  <h3 className="font-display text-xl text-cream">Message Sent</h3>
                  <p className="text-cream/60 text-sm">We'll get back to you soon.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="first" className="block text-xs uppercase tracking-[0.15em] text-cream/50 mb-2 font-medium">First Name</label>
                    <input id="first" type="text" required value={form.first} onChange={e=>setForm({...form,first:e.target.value})} className="w-full bg-card border border-white/[0.08] rounded-sm px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/60 transition-colors" placeholder="First" />
                  </div>
                  <div>
                    <label htmlFor="last" className="block text-xs uppercase tracking-[0.15em] text-cream/50 mb-2 font-medium">Last Name</label>
                    <input id="last" type="text" required value={form.last} onChange={e=>setForm({...form,last:e.target.value})} className="w-full bg-card border border-white/[0.08] rounded-sm px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/60 transition-colors" placeholder="Last" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-cream/50 mb-2 font-medium">Email</label>
                    <input id="email" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full bg-card border border-white/[0.08] rounded-sm px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/60 transition-colors" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase tracking-[0.15em] text-cream/50 mb-2 font-medium">Phone</label>
                    <input id="phone" type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="w-full bg-card border border-white/[0.08] rounded-sm px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/60 transition-colors" placeholder="(555) 000-0000" />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-[0.15em] text-cream/50 mb-2 font-medium">Message</label>
                  <textarea id="message" rows={4} required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="w-full bg-card border border-white/[0.08] rounded-sm px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/60 transition-colors resize-none" placeholder="How can we help?" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 bg-gold text-ink px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-bold rounded-sm hover:bg-cream transition-colors shadow-lg shadow-gold/10">
                  <Send size={14} /> Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div className="bg-card border border-white/[0.06] rounded-sm p-8">
              <h3 className="font-display text-2xl text-cream mb-6">Studio Info</h3>
              <ul className="space-y-5 text-sm text-cream/70">
                <li>
                  <a href="#" className="flex items-start gap-3 hover:text-gold transition-colors">
                    <MapPin size={18} className="text-gold mt-0.5 shrink-0" />
                    <span>5810 Collin McKinney Parkway, Suite 203<br />McKinney, TX 75070</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+18778008746" className="flex items-center gap-3 hover:text-gold transition-colors">
                    <Phone size={18} className="text-gold shrink-0" />
                    <span>877.800.TRIM (8746) — Call or Text</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@manscapetexas.com" className="flex items-center gap-3 hover:text-gold transition-colors">
                    <Mail size={18} className="text-gold shrink-0" />
                    info@manscapetexas.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-white/[0.06] rounded-sm p-8">
              <h3 className="font-condensed text-gold text-sm tracking-[0.2em] uppercase mb-6">Hours</h3>
              <table className="w-full text-sm text-cream/70">
                <tbody>
                  {[
                    ["Sun", "Closed"],
                    ["Mon", "Closed"],
                    ["Tue", "10:30 AM — 5:00 PM"],
                    ["Wed", "10:30 AM — 5:00 PM"],
                    ["Thu", "10:30 AM — 5:00 PM"],
                    ["Fri", "10:30 AM — 5:00 PM"],
                    ["Sat", "10:30 AM — 5:00 PM"],
                  ].map(([day, h]) => (
                    <tr key={day} className="border-b border-white/[0.05] last:border-0"><td className="py-2 font-medium text-cream/90">{day}</td><td className="py-2 text-right">{h}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-card border border-white/[0.06] rounded-sm p-6">
              <h3 className="font-display text-xl text-cream mb-3">Walk-Ins Welcome</h3>
              <p className="text-cream/60 text-sm leading-relaxed">We accept walk-ins from 11:00 AM to 2:00 PM. However, appointments take priority — we recommend calling or texting to secure your time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-charcoal" aria-label="Map">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <iframe
            title="ManScape Texas Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3346.3!2d-96.6053!3d33.1962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864fffc8f25aec8f%3A0xd481c4e66b72e2e!2sMcKinney%2C%20TX!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
            className="w-full h-[400px] lg:h-[480px] rounded-sm border-0 grayscale contrast-125 shadow-2xl shadow-black/40"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
