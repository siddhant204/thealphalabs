import { Wallet, Truck, ChartNoAxesCombined, Check } from "lucide-react";

const ledgers = [
  { title: "Driver advances", caption: "Record payments", icon: Wallet },
  { title: "Vehicle profits", caption: "Track trip costs", icon: Truck },
  {
    title: "Vendor margins",
    caption: "Review earnings",
    icon: ChartNoAxesCombined,
  },
];

export function FleetPreview() {
  return (
    <div
      className="fleet-preview"
      aria-label="Illustrative Fleet Manager ledger overview"
    >
      <div className="fleet-header">
        <strong>
          <Truck size={18} aria-hidden="true" /> Fleet Manager
        </strong>
        <span>Illustrative view</span>
      </div>
      <div className="fleet-dashboard">
        <p className="fleet-dashboard-title">Fleet overview</p>
        <div className="fleet-ledgers">
          {ledgers.map(({ title, caption, icon: Icon }) => (
            <div key={title}>
              <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
              <span>{title}</span>
              <small>{caption}</small>
            </div>
          ))}
        </div>
        <div className="fleet-activity">
          <div className="fleet-activity-label">
            Example activity <span>Status</span>
          </div>
          <div>
            Driver advance{" "}
            <span>
              <Check size={14} aria-hidden="true" /> Logged
            </span>
          </div>
          <div>
            Trip expense{" "}
            <span>
              <Check size={14} aria-hidden="true" /> Recorded
            </span>
          </div>
          <div>
            Vendor margin <span>Review</span>
          </div>
        </div>
      </div>
    </div>
  );
}
