import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/[0.06]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 lg:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-baseline gap-2 mb-6 group" aria-label="ManScape Texas">
              <span className="font-display text-3xl font-semibold text-cream tracking-tight leading-none group-hover:text-gold transition-colors">ManScape</span>
              <span className="font-condensed text-gold text-xl tracking-[0.15em] leading-none uppercase">Texas</span>
            </Link>
            <p className="text-sm text-cream/60 leading-relaxed mb-6">
              A refined men's grooming and body treatment studio in McKinney, TX. Full body hair removal, targeted treatments, advanced skincare, and premium men's spa services.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-card border border-white/[0.08] flex items-center justify-center text-cream/70 hover:text-gold hover:border-gold/40 transition-all text-xs font-bold tracking-widest">FB</a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-card border border-white/[0.08] flex items-center justify-center text-cream/70 hover:text-gold hover:border-gold/40 transition-all text-xs font-bold tracking-widest">IG</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-condensed text-gold text-sm tracking-[0.2em] uppercase mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li>
                <a href="tel:+18778008746" className="flex items-start gap-3 hover:text-gold transition-colors">
                  <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                  <span>877.800.TRIM <br/><span className="text-xs text-cream/40">(call or text enabled)</span></span>
                </a>
              </li>
              <li>
                <a href="mailto:info@manscapetexas.com" className="flex items-start gap-3 hover:text-gold transition-colors">
                  <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                  info@manscapetexas.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                  <span>5810 Collin McKinney Parkway<br />Suite 203, McKinney, TX 75070</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-condensed text-gold text-sm tracking-[0.2em] uppercase mb-6">Hours</h4>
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
                ].map(([day, hours]) => (
                  <tr key={day} className="border-b border-white/[0.05] last:border-0">
                    <td className="py-2 font-medium text-cream/90">{day}</td>
                    <td className="py-2 text-right">{hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-condensed text-gold text-sm tracking-[0.2em] uppercase mb-6">Navigate</h4>
            <nav className="flex flex-col gap-2.5 text-sm" aria-label="Footer">
              {[
                { label: "Home", to: "/" },
                { label: "Hair Removal Options", to: "/hair-removal-options" },
                { label: "About Us", to: "/about-us" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="text-cream/60 hover:text-gold transition-colors underline underline-offset-4 decoration-white/10 hover:decoration-gold/50">{l.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} ManScape Texas. All rights reserved.</p>
          <p>Designed for precision. Built for results.</p>
        </div>
      </div>
    </footer>
  );
}
