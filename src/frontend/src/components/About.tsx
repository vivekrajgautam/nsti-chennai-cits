import { BookOpen, FlaskConical, Users, Wrench } from "lucide-react";

const subjects = [
  {
    icon: Wrench,
    title: "Trade Technology",
    description:
      "Comprehensive coverage of Basic & Advanced components of trade practice and theory.",
  },
  {
    icon: BookOpen,
    title: "Engineering Technology",
    description:
      "Workshop Calculations & Science and Engineering Drawing for technical proficiency.",
  },
  {
    icon: FlaskConical,
    title: "Vocational Science & Soft Skills",
    description:
      "Calculation skills, communication, and workplace soft skills for professional readiness.",
  },
  {
    icon: Users,
    title: "Training Methodology",
    description:
      "Teaching Practice and Principles of Teaching — the heart of the instructor programme.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 saffron-stripe rounded-full" />
            <span className="text-xs font-body text-muted-foreground uppercase tracking-widest">
              About the Programme
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary mb-4">
            Craft Instructor Training Scheme
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <p className="text-muted-foreground leading-relaxed font-body">
              The{" "}
              <strong className="text-foreground">
                Craft Instructor Training Scheme (CITS)
              </strong>{" "}
              is a mandated responsibility of the Directorate General of
              Training (DGT) under the Ministry of Skill Development &amp;
              Entrepreneurship, Government of India. Operational since the
              inception of CTS, it trains vocational instructors for Industrial
              Training Institutes (ITIs) across the country.
            </p>
            <p className="text-muted-foreground leading-relaxed font-body">
              <strong className="text-foreground">
                National Skill Training Institute, Chennai
              </strong>{" "}
              offers one-year CITS courses at NSQF Level 5. Comprehensive
              training in skills and training methodology equips instructor
              trainees with techniques for transferring hands-on skills and
              developing skilled manpower for industry.
            </p>
          </div>
        </div>

        {/* Subject pillars */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          data-ocid="about.subjects_section"
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <div
                key={subject.title}
                className="card-elevation card-accent-left p-5 hover:shadow-elevated group"
                data-ocid={`about.subject.${subjects.indexOf(subject) + 1}`}
              >
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-smooth">
                  <Icon className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-primary text-sm mb-2">
                  {subject.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-body">
                  {subject.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Key info strip */}
        <div className="mt-10 bg-muted rounded-xl p-6 flex flex-wrap gap-6 items-center justify-between border border-border">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
            <p className="text-sm font-body">
              <span className="font-semibold text-foreground">
                Session Start:
              </span>{" "}
              <span className="text-muted-foreground">
                1st August every year
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
            <p className="text-sm font-body">
              <span className="font-semibold text-foreground">Duration:</span>{" "}
              <span className="text-muted-foreground">
                One Year (NSQF Level 5)
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
            <p className="text-sm font-body">
              <span className="font-semibold text-foreground">
                Certificate:
              </span>{" "}
              <span className="text-muted-foreground">NCVT, New Delhi</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
            <p className="text-sm font-body">
              <span className="font-semibold text-foreground">
                Working Hours:
              </span>{" "}
              <span className="text-muted-foreground">
                Mon–Fri, 9:00 AM – 5:30 PM
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
