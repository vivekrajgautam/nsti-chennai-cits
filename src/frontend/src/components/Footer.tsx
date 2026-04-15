import { Award, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "About CITS", href: "#about" },
  { label: "Courses Offered", href: "#courses" },
  { label: "Admission Process", href: "#admission" },
  { label: "Fee Structure", href: "#fees" },
  { label: "Facilities", href: "#facilities" },
];

const importantLinks = [
  { label: "NIMI Online Admission", href: "http://nimionlineadmission.in" },
  { label: "DGT Portal", href: "http://dgt.gov.in" },
  { label: "MSDE Official", href: "https://msde.gov.in" },
];

const handleScrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer id="contact" className="bg-navy-dark text-primary-foreground">
      {/* Saffron top border */}
      <div className="saffron-stripe h-1 w-full" />

      <div className="container mx-auto px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + address */}
          <div className="lg:col-span-2" data-ocid="footer.institute_section">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-secondary/20 border border-secondary/30 rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-secondary" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs text-primary-foreground/50 font-body leading-tight">
                  Ministry of Skill Development &amp; Entrepreneurship
                </p>
                <p className="font-display font-bold text-sm text-primary-foreground leading-tight">
                  National Skill Training Institute, Chennai
                </p>
              </div>
            </div>

            <p className="text-xs text-primary-foreground/60 font-body leading-relaxed mb-5 max-w-sm">
              Established under the Government of India, NSTI Chennai trains
              vocational instructors for ITIs across the nation under the Craft
              Instructor Training Scheme (CITS) with NSQF Level 5 certification.
            </p>

            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2 text-xs text-primary-foreground/60 font-body">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-secondary" />
                <span>
                  National Skill Training Institute, Chennai, Tamil Nadu, India
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/60 font-body">
                <Phone className="w-3.5 h-3.5 flex-shrink-0 text-secondary" />
                <span>Contact through DGT portal</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/60 font-body">
                <Mail className="w-3.5 h-3.5 flex-shrink-0 text-secondary" />
                <span>Enquiries via nimionlineadmission.in</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div data-ocid="footer.quick_links_section">
            <h4 className="font-display font-semibold text-primary-foreground text-sm mb-4 pb-2 border-b border-primary-foreground/10">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.href);
                    }}
                    className="text-xs text-primary-foreground/60 hover:text-saffron transition-smooth font-body flex items-center gap-1.5"
                    data-ocid={`footer.${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                  >
                    <span className="w-1 h-1 rounded-full bg-secondary/50 flex-shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Important links */}
          <div data-ocid="footer.important_links_section">
            <h4 className="font-display font-semibold text-primary-foreground text-sm mb-4 pb-2 border-b border-primary-foreground/10">
              Important Links
            </h4>
            <ul className="flex flex-col gap-2 mb-6">
              {importantLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary-foreground/60 hover:text-saffron transition-smooth font-body flex items-center gap-1.5"
                    data-ocid={`footer.${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                  >
                    <ExternalLink className="w-3 h-3 flex-shrink-0 text-secondary/60" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-lg p-3">
              <p className="text-[10px] text-primary-foreground/50 font-body leading-relaxed">
                <strong className="text-primary-foreground/70">Note:</strong>{" "}
                Fees &amp; charges subject to change as per DGT / MSDE, New
                Delhi directives.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-primary-foreground/50 font-body text-center sm:text-left">
            © {year} National Skill Training Institute, Chennai. Government of
            India.
          </p>
          <p className="text-[11px] text-primary-foreground/40 font-body text-center sm:text-right">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary/70 hover:text-secondary transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
