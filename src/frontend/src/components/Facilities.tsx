import { Building2, ClipboardCheck, Clock, Dumbbell } from "lucide-react";

const facilities = [
  {
    icon: Building2,
    title: "Hostel Accommodation",
    description:
      "On-campus hostel facilities available for outstation trainees.",
    details: [
      "Hostel Rent: ₹100 per month",
      "Service Charge: ₹50 per month",
      "Caution Money: ₹125 (Refundable)",
      "Messing charges extra — borne by candidates",
    ],
  },
  {
    icon: Dumbbell,
    title: "Games & Sports",
    description:
      "Well-equipped games and sports facilities available for trainees to promote physical fitness and recreation.",
    details: [
      "Outdoor sports grounds",
      "Indoor games area",
      "Gymkhana fee: ₹100 (General/OBC)",
      "Available on all working days",
    ],
  },
  {
    icon: Clock,
    title: "Working Hours",
    description:
      "Regular and structured working schedule ensuring maximum training hours for instructor trainees.",
    details: [
      "9:00 AM to 5:30 PM",
      "Monday to Friday",
      "30-minute lunch break",
      "Public holidays as per GoI norms",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Attendance Policy",
    description:
      "Strict attendance policy to ensure training quality and eligibility for the final examination.",
    details: [
      "Minimum 80% attendance required",
      "Mandatory for final trade test eligibility",
      "Attendance tracked throughout session",
      "Final exam held in June / July",
    ],
  },
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 saffron-stripe rounded-full" />
            <span className="text-xs font-body text-muted-foreground uppercase tracking-widest">
              Campus Life
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary">
            Facilities &amp; Infrastructure
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6" data-ocid="facilities.list">
          {facilities.map((facility) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.title}
                className="card-elevation hover:shadow-elevated p-6 flex flex-col gap-4"
                data-ocid={`facilities.item.${facilities.indexOf(facility) + 1}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/8 border border-primary/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <ul className="grid grid-cols-1 gap-2">
                    {facility.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-2 text-xs font-body text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Library highlight */}
        <div
          className="mt-6 bg-navy rounded-xl p-6 text-primary-foreground flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
          data-ocid="facilities.library_section"
        >
          <div>
            <h3 className="font-display font-semibold mb-1">Library</h3>
            <p className="text-sm text-primary-foreground/70 font-body">
              Well-stocked technical library with trade references, engineering
              texts, and training methodology resources. Library Deposit: ₹20
              (General &amp; SC/ST).
            </p>
          </div>
          <div className="flex-shrink-0 bg-secondary/20 border border-secondary/30 rounded-lg px-5 py-3 text-center">
            <p className="text-2xl font-display font-bold text-saffron">₹20</p>
            <p className="text-[10px] text-primary-foreground/60 font-body">
              Deposit (All)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
