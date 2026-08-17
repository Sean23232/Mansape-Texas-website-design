import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Hair Removal Options", to: "/hair-removal-options" },
  { label: "About Us", to: "/about-us" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink/95 backdrop-blur-md border-b border-white/[0.06] shadow-xl shadow-black/30 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-baseline gap-2 shrink-0 group"
            aria-label="ManScape Texas Home"
          >
            <span className="font-display text-2xl md:text-3xl font-semibold text-cream tracking-tight leading-none group-hover:text-gold transition-colors">
              ManScape
            </span>
            <span className="font-condensed text-gold text-lg md:text-xl tracking-[0.15em] leading-none uppercase">
              Texas
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[13px] uppercase tracking-[0.12em] font-medium transition-all duration-300 relative group ${
                  pathname === link.to ? "text-gold" : "text-cream/80 hover:text-cream"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                    pathname === link.to
                      ? "w-full bg-gold"
                      : "w-0 bg-gold group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+18778008746"
              className="text-xs uppercase tracking-widest text-cream/70 hover:text-gold transition-colors font-medium flex items-center gap-1.5"
              aria-label="Call or text 877-800-TRIM"
            >
              <Phone size={13} strokeWidth={2.5} />
              Call or Text
            </a>
            <a
              href="#"
              className="bg-gold text-ink px-5 py-2.5 text-[11px] uppercase tracking-[0.15em] font-bold rounded-sm hover:bg-cream hover:text-ink transition-colors shadow-lg shadow-gold/10"
            >
              Request Appointment
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-cream p-2 -mr-2"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-ink/98 backdrop-blur-xl transition-transform duration-500 lg:hidden ${
          mobileOpen ? "translate-y-0" : "-translate-y-full"
        } flex flex-col pt-28 px-8`}
      >
        <nav className="flex flex-col gap-6" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-2xl font-display text-cream/90 hover:text-gold transition-colors ${
                pathname === link.to ? "text-gold" : ""
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto mb-12 flex flex-col gap-4">
          <a
            href="tel:+18778008746"
            className="flex items-center gap-3 text-cream/90 text-lg font-sans"
          >
            <span className="w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-gold">
              <Phone size={18} />
            </span>
            Call or Text Us
          </a>
          <a
            href="#"
            className="bg-gold text-ink text-center py-4 text-sm uppercase tracking-[0.2em] font-bold rounded-sm"
            onClick={() => setMobileOpen(false)}
          >
            Request Appointment
          </a>
        </div>
      </div>

      {/* Mobile Bottom Sticky Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur-md border-t border-white/[0.06] px-4 py-3 flex items-center justify-between gap-3 shadow-2xl shadow-black/60">
        <a
          href="tel:+18778008746"
          className="flex-1 bg-card border border-white/[0.08] rounded-sm py-3 flex items-center justify-center gap-2 text-sm font-medium text-cream/90 hover:border-gold/40 transition-colors"
          aria-label="Call"
        >
          <Phone size={16} className="text-gold" />
          <span>Call</span>
        </a>
        <a
          href="sms:+18778008746"
          className="flex-1 bg-card border border-white/[0.08] rounded-sm py-3 flex items-center justify-center gap-2 text-sm font-medium text-cream/90 hover:border-gold/40 transition-colors"
          aria-label="Text"
        >
          <MessageCircle size={16} className="text-gold" />
          <span>Text</span>
        </a>
        <a
          href="#"
          className="flex-[1.4] bg-gold text-ink rounded-sm py-3 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider"
        >
          Book Now
        </a>
      </div>
    </>
  );
}
