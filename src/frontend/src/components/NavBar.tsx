import { Award, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Admission", href: "#admission" },
  { label: "Fees", href: "#fees" },
  { label: "Facilities", href: "#facilities" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card shadow-elevated border-b border-border"
          : "bg-card/95 backdrop-blur-sm border-b border-border"
      }`}
      data-ocid="navbar"
    >
      {/* Top strip — GoI branding bar */}
      <div className="saffron-stripe h-1 w-full" />

      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo + Institute Name */}
        <button
          type="button"
          onClick={() => handleNav("#hero")}
          className="flex items-center gap-3 min-w-0"
          data-ocid="navbar.logo_link"
        >
          <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center shadow-sm">
            <Award className="w-7 h-7 text-secondary" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground font-body leading-tight truncate">
              Ministry of Skill Development &amp; Entrepreneurship, Govt. of
              India
            </p>
            <p className="font-display font-bold text-primary text-sm sm:text-base leading-tight truncate">
              NSTI Chennai — CITS
            </p>
          </div>
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className="px-3 py-2 text-sm font-display font-medium text-foreground hover:text-secondary transition-smooth rounded-md hover:bg-muted"
              data-ocid={`navbar.${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="http://nimionlineadmission.in"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 btn-primary text-sm py-2 px-4"
            data-ocid="navbar.apply_button"
          >
            Apply Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-md text-foreground hover:bg-muted transition-smooth"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-ocid="navbar.mobile_menu_button"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden bg-card border-t border-border px-4 py-3 flex flex-col gap-1"
          data-ocid="navbar.mobile_menu"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className="px-3 py-2 text-sm font-display font-medium text-foreground hover:text-secondary transition-smooth rounded-md hover:bg-muted"
              data-ocid={`navbar.mobile_${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="http://nimionlineadmission.in"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 btn-primary text-sm text-center"
            data-ocid="navbar.mobile_apply_button"
          >
            Apply Now
          </a>
        </div>
      )}
    </header>
  );
}
