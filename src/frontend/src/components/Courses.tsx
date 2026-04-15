import { Badge } from "@/components/ui/badge";
import { UserCheck, Users } from "lucide-react";

interface Course {
  sl: number;
  trade: string;
  sanctioned: number;
  filled: number;
  incharge: string;
  designation: string;
}

const courses: Course[] = [
  {
    sl: 1,
    trade: "Woodwork (Carpenter)",
    sanctioned: 50,
    filled: 20,
    incharge: "R Chinnadurai",
    designation: "TO",
  },
  {
    sl: 2,
    trade: "Computer Software Application (CSA)",
    sanctioned: 75,
    filled: 53,
    incharge: "Sunil M.K.",
    designation: "TO",
  },
  {
    sl: 3,
    trade: "Draughtsman Civil",
    sanctioned: 25,
    filled: 25,
    incharge: "R. Purushothaman",
    designation: "TO",
  },
  {
    sl: 4,
    trade: "Electrician",
    sanctioned: 75,
    filled: 75,
    incharge: "N Senthil Kumar",
    designation: "TO",
  },
  {
    sl: 5,
    trade: "Electronic Mechanic",
    sanctioned: 25,
    filled: 24,
    incharge: "K Hemalatha",
    designation: "VI",
  },
  {
    sl: 6,
    trade: "Fitter",
    sanctioned: 75,
    filled: 71,
    incharge: "C Gopinath",
    designation: "AD",
  },
  {
    sl: 7,
    trade: "Mechanic Diesel",
    sanctioned: 50,
    filled: 48,
    incharge: "R Rajesh Khanna",
    designation: "TO",
  },
  {
    sl: 8,
    trade: "Motor Mechanic Vehicle (MMV)",
    sanctioned: 50,
    filled: 23,
    incharge: "D Sankar",
    designation: "TO",
  },
  {
    sl: 9,
    trade: "Plumber",
    sanctioned: 100,
    filled: 93,
    incharge: "S Chockalingam",
    designation: "AD",
  },
  {
    sl: 10,
    trade: "Sewing Technology",
    sanctioned: 50,
    filled: 48,
    incharge: "B Pauvlin Priya",
    designation: "TO",
  },
  {
    sl: 11,
    trade: "Tool & Die Maker (TDM)",
    sanctioned: 25,
    filled: 7,
    incharge: "MANUKUMAR H A",
    designation: "TO",
  },
  {
    sl: 12,
    trade: "Welder",
    sanctioned: 75,
    filled: 70,
    incharge: "J Jayaprakash",
    designation: "TO",
  },
];

function getProgressColor(filled: number, sanctioned: number) {
  const pct = (filled / sanctioned) * 100;
  if (pct > 90) return "bg-red-500";
  if (pct > 60) return "bg-amber-500";
  return "bg-emerald-500";
}

function getProgressLabel(filled: number, sanctioned: number) {
  const pct = (filled / sanctioned) * 100;
  if (pct >= 100) return "Full";
  if (pct > 90) return "Nearly Full";
  if (pct > 60) return "Filling Fast";
  return "Available";
}

export default function Courses() {
  return (
    <section id="courses" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 saffron-stripe rounded-full" />
            <span className="text-xs font-body text-muted-foreground uppercase tracking-widest">
              Academic Year 2024–25
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary mb-2">
            CITS Courses Offered
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-xl">
            All 12 trades are offered at NSQF Level 5. Seat availability updated
            as of current session.
          </p>
        </div>

        {/* Courses grid */}
        <div
          className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="courses.list"
        >
          {courses.map((course, idx) => {
            const pct = Math.round((course.filled / course.sanctioned) * 100);
            const progressColor = getProgressColor(
              course.filled,
              course.sanctioned,
            );
            const availableLabel = getProgressLabel(
              course.filled,
              course.sanctioned,
            );

            return (
              <div
                key={course.sl}
                className="card-elevation hover:shadow-elevated p-5 flex flex-col gap-3"
                data-ocid={`courses.item.${idx + 1}`}
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="flex-shrink-0 w-7 h-7 bg-primary/10 rounded-md flex items-center justify-center text-xs font-display font-bold text-primary">
                      {course.sl}
                    </span>
                    <h3
                      className="font-display font-semibold text-sm text-foreground leading-tight min-w-0 truncate"
                      title={course.trade}
                    >
                      {course.trade}
                    </h3>
                  </div>
                  <Badge className="flex-shrink-0 text-[10px] bg-primary/10 text-primary border-primary/20 font-body">
                    NSQF 5
                  </Badge>
                </div>

                {/* Seats info */}
                <div className="flex items-center gap-4 text-xs font-body">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="w-3.5 h-3.5" />
                    <span>Sanctioned:</span>
                    <span className="font-semibold text-foreground">
                      {course.sanctioned}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Filled:</span>
                    <span className="font-semibold text-foreground">
                      {course.filled}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-muted-foreground font-body">
                      {pct}% filled
                    </span>
                    <span
                      className={`text-[10px] font-semibold font-body ${
                        pct >= 100
                          ? "text-red-600"
                          : pct > 90
                            ? "text-amber-600"
                            : "text-emerald-600"
                      }`}
                    >
                      {availableLabel}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className={`progress-fill ${progressColor}`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Trade incharge */}
                <div className="border-t border-border pt-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-muted-foreground font-body uppercase tracking-wide">
                      Trade Incharge
                    </p>
                    <p className="text-xs font-display font-semibold text-primary">
                      {course.incharge}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] font-body border-border text-muted-foreground"
                  >
                    {course.designation}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div
          className="mt-8 flex flex-wrap gap-4 items-center justify-center"
          data-ocid="courses.legend"
        >
          <div className="flex items-center gap-2 text-xs font-body text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span>Available (≤60% filled)</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-body text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <span>Filling Fast (61–90%)</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-body text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span>Nearly Full / Full (&gt;90%)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
