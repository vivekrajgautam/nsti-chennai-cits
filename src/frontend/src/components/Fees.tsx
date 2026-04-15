import { Info } from "lucide-react";

interface FeeItem {
  label: string;
  general: string;
  sc_st: string;
  note?: string;
}

const feeItems: FeeItem[] = [
  { label: "Admission Fee", general: "₹ 100", sc_st: "₹ 25" },
  { label: "Registration Fee", general: "₹ 50", sc_st: "Nil" },
  {
    label: "Tuition Fee",
    general: "₹ 1,800",
    sc_st: "₹ 600",
    note: "General ₹150/mo · SC/ST ₹50/mo",
  },
  { label: "Caution Deposit (Refundable)", general: "₹ 250", sc_st: "₹ 250" },
  { label: "Examination Fee", general: "₹ 100", sc_st: "₹ 25" },
  { label: "Gymkhana Fee", general: "₹ 100", sc_st: "Nil" },
  { label: "Library Deposit", general: "₹ 20", sc_st: "₹ 20" },
];

export default function Fees() {
  return (
    <section id="fees" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 saffron-stripe rounded-full" />
            <span className="text-xs font-body text-muted-foreground uppercase tracking-widest">
              Fee Structure
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary mb-2">
            Annual Fee Details
          </h2>
          <p className="text-muted-foreground font-body text-sm">
            Nominal fees in accordance with DGT norms. Concessions available for
            SC/ST candidates.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Fee comparison table */}
          <div
            className="card-elevation overflow-hidden"
            data-ocid="fees.table"
          >
            {/* Table header */}
            <div className="grid grid-cols-3 bg-navy text-primary-foreground">
              <div className="px-5 py-4 text-sm font-display font-semibold">
                Fee Component
              </div>
              <div className="px-5 py-4 text-sm font-display font-semibold text-center border-l border-primary-foreground/10">
                General / OBC
              </div>
              <div className="px-5 py-4 text-sm font-display font-semibold text-center border-l border-primary-foreground/10">
                SC / ST
              </div>
            </div>

            {/* Fee rows */}
            {feeItems.map((item) => (
              <div
                key={item.label}
                className={`grid grid-cols-3 border-b border-border last:border-b-0 hover:bg-muted/30 transition-smooth ${
                  feeItems.indexOf(item) % 2 === 0 ? "bg-card" : "bg-muted/15"
                }`}
                data-ocid={`fees.item.${feeItems.indexOf(item) + 1}`}
              >
                <div className="px-5 py-3.5">
                  <p className="text-sm font-body text-foreground">
                    {item.label}
                  </p>
                  {item.note && (
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {item.note}
                    </p>
                  )}
                </div>
                <div className="px-5 py-3.5 text-center border-l border-border">
                  <span className="text-sm font-display font-semibold text-foreground">
                    {item.general}
                  </span>
                </div>
                <div className="px-5 py-3.5 text-center border-l border-border">
                  <span
                    className={`text-sm font-display font-semibold ${item.sc_st === "Nil" ? "text-muted-foreground" : "text-foreground"}`}
                  >
                    {item.sc_st}
                  </span>
                </div>
              </div>
            ))}

            {/* Total row */}
            <div
              className="grid grid-cols-3 saffron-stripe"
              data-ocid="fees.total_row"
            >
              <div className="px-5 py-4">
                <p className="text-sm font-display font-bold text-white">
                  Total Amount
                </p>
              </div>
              <div className="px-5 py-4 text-center border-l border-white/20">
                <span className="text-lg font-display font-bold text-white">
                  ₹ 2,420
                </span>
              </div>
              <div className="px-5 py-4 text-center border-l border-white/20">
                <span className="text-lg font-display font-bold text-white">
                  ₹ 920
                </span>
              </div>
            </div>
          </div>

          {/* Hostel fees note */}
          <div
            className="mt-4 card-elevation p-5 flex flex-col sm:flex-row gap-4"
            data-ocid="fees.hostel_note"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
              <Info className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-foreground mb-1">
                Hostel Charges (Additional)
              </h4>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                Hostel Rent: ₹100/month · Service Charge: ₹50/month · Caution
                Money: ₹125 (Refundable) per session. Messing charges are extra
                and to be borne by candidates.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div
            className="mt-4 bg-muted/50 border border-border rounded-lg px-5 py-3 flex items-start gap-2"
            data-ocid="fees.disclaimer"
          >
            <Info className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground font-body leading-relaxed">
              <strong className="text-foreground">Note:</strong> Above fees /
              charges are subject to change as per direction of DGT, MSDE, New
              Delhi. Candidates are advised to verify current fee structure at
              the time of admission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
