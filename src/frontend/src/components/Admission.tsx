import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileCheck,
  GraduationCap,
} from "lucide-react";

const steps = [
  {
    icon: CalendarDays,
    title: "Session Commencement",
    content:
      "New CITS batches commence on 1st August every year across all 12 trades.",
  },
  {
    icon: GraduationCap,
    title: "Selection Process",
    content:
      "Admission is done through All India Common Entrance Test (AICET) conducted centrally by DGT Headquarters, New Delhi.",
    links: [
      {
        label: "nimionlineadmission.in",
        href: "http://nimionlineadmission.in",
      },
      { label: "dgt.gov.in", href: "http://dgt.gov.in" },
    ],
  },
  {
    icon: FileCheck,
    title: "Award of Certificate",
    content:
      "Final examination conducted by NCVT, New Delhi in June / July. On passing, trainees receive the Instructor Training Certificate from NCVT.",
  },
];

const eligibilityPoints = [
  "NCVT certificate in the relevant trade, OR",
  "Diploma / Degree from a recognized Board of Technical Education or University or Equivalent",
  "Preference to candidates deputed by Govt. / Pvt. ITIs",
  "Private candidates meeting above criteria are also eligible (subject to seat availability, on order of merit)",
];

const certCriteria = [
  "Minimum 60% Sessional marks in Theory and Practical",
  "Minimum 80% attendance throughout the course",
  "Appear in final examination conducted by NCVT (June / July)",
];

export default function Admission() {
  return (
    <section id="admission" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 saffron-stripe rounded-full" />
            <span className="text-xs font-body text-muted-foreground uppercase tracking-widest">
              How to Join
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary">
            Admission &amp; Eligibility
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="card-elevation p-6 flex flex-col gap-4 hover:shadow-elevated"
                data-ocid={`admission.step.${steps.indexOf(step) + 1}`}
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-body uppercase tracking-widest mb-1">
                    Step {steps.indexOf(step) + 1}
                  </p>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {step.content}
                  </p>
                </div>
                {step.links && (
                  <div className="flex flex-col gap-2 pt-2 border-t border-border">
                    {step.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-secondary hover:underline font-body font-medium"
                        data-ocid={`admission.link_${link.label.replace(/\./g, "_")}`}
                      >
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                        {link.href}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Eligibility + Certification side by side */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Eligibility */}
          <div
            className="card-elevation card-accent-left p-6"
            data-ocid="admission.eligibility_section"
          >
            <h3 className="font-display font-semibold text-primary mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-secondary" />
              Eligibility Criteria
            </h3>
            <ul className="flex flex-col gap-3">
              {eligibilityPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-body text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Certification requirements */}
          <div
            className="card-elevation card-accent-left p-6"
            data-ocid="admission.certification_section"
          >
            <h3 className="font-display font-semibold text-primary mb-4 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-secondary" />
              Certification Requirements
            </h3>
            <ul className="flex flex-col gap-3 mb-5">
              {certCriteria.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-body text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="bg-secondary/8 border border-secondary/20 rounded-lg p-4">
              <p className="text-xs font-body text-foreground">
                <strong>Certificate issued by:</strong>{" "}
                <span className="text-muted-foreground">
                  National Council for Vocational Training (NCVT), New Delhi
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
