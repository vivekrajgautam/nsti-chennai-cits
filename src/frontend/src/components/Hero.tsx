import { ChevronDown, ExternalLink } from "lucide-react";

const stats = [
  { value: "12", label: "Trades Offered" },
  { value: "675", label: "Total Seats" },
  { value: "NSQF 5", label: "Qualification Level" },
  { value: "1 Year", label: "Programme Duration" },
];

export default function Hero() {
  const scrollToAbout = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="hero-gradient min-h-screen flex flex-col justify-center pt-24 pb-16 relative overflow-hidden"
    >
      {/* Decorative background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-5 bg-secondary" />
        <div className="absolute top-1/3 -left-32 w-64 h-64 rounded-full opacity-5 bg-secondary" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-5 bg-secondary" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Ministry badge */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-8">
          <div className="h-px w-8 saffron-stripe opacity-70" />
          <span className="text-xs font-body text-primary-foreground/70 tracking-widest uppercase">
            Ministry of Skill Development &amp; Entrepreneurship
          </span>
          <span className="hidden sm:block text-primary-foreground/40">·</span>
          <span className="text-xs font-body text-primary-foreground/70 tracking-widest uppercase">
            Government of India
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-display font-bold text-primary-foreground text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight max-w-4xl mb-4">
          National Skill Training
          <br />
          <span className="text-saffron">Institute, Chennai</span>
        </h1>

        <p className="font-display font-semibold text-lg sm:text-xl text-primary-foreground/80 mb-3 max-w-2xl">
          Craft Instructor Training Scheme (CITS)
        </p>
        <p className="text-primary-foreground/65 text-base sm:text-lg max-w-xl mb-10 leading-relaxed font-body">
          Empowering Instructors, Shaping Skilled India
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mb-16">
          <a
            href="http://nimionlineadmission.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center justify-center gap-2 text-base"
            data-ocid="hero.apply_button"
          >
            Apply Now via AICET
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="http://dgt.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border-2 border-primary-foreground/30 text-primary-foreground font-display font-semibold rounded-md transition-smooth hover:border-secondary hover:text-saffron flex items-center justify-center gap-2 text-base"
            data-ocid="hero.dgt_button"
          >
            Visit DGT Portal
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Stats bar */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          data-ocid="hero.stats_section"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-primary-foreground/8 border border-primary-foreground/15 rounded-lg p-4 text-center"
              data-ocid={`hero.stat.${stats.indexOf(stat) + 1}`}
            >
              <p className="font-display font-bold text-2xl sm:text-3xl text-saffron mb-1">
                {stat.value}
              </p>
              <p className="text-xs font-body text-primary-foreground/65 uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/40 hover:text-saffron transition-smooth animate-bounce"
        aria-label="Scroll to about section"
        data-ocid="hero.scroll_down_button"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
