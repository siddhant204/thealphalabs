import Link from "next/link";
import { FleetPreview } from "@/components/sections/FleetPreview";

const features = [
  {
    title: "Salary & advance tracking",
    description:
      "Log every advance against each driver. See net payable instantly.",
  },
  {
    title: "Vehicle-by-vehicle profit",
    description:
      "Log each trip with fuel, toll and driver costs to track net vehicle profit.",
  },
  {
    title: "Vendor margin tracking",
    description:
      "Set client and vendor rates per kilometre and automatically calculate earnings.",
  },
];

export function ProductShowcase() {
  return (
    <section className="studio-wrap studio-section">
      <article className="studio-feature">
        <div>
          <p className="studio-kicker">Transport operations</p>
          <h2>
            Fleet Manager<span>.</span>
          </h2>
          <p className="studio-lead">Every Rupee. Every Route. Every Day.</p>
          <p>
            Fleet management software for Indian transport agencies. Track
            driver advances, vehicle profits and vendor margins in one place.
          </p>
          <div className="studio-actions">
            <Link
              href="https://fleetmanager.thealphalabs.io"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button primary"
            >
              Visit Fleet Manager
            </Link>
          </div>
        </div>
        <FleetPreview />
      </article>
      <div className="studio-split studio-section">
        <div>
          <p className="studio-kicker">Features</p>
          <h2>
            One connected workflow<span>.</span>
          </h2>
        </div>
        <div className="studio-rows">
          {features.map(({ title, description }) => (
            <details key={title} open>
              <summary>{title}</summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="studio-divider pt-12 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3>More products in development</h3>
          <p className="studio-muted">
            Have a business problem we could help solve?
          </p>
        </div>
        <Link href="/contact" className="studio-button outline">
          Get a free project review
        </Link>
      </div>
    </section>
  );
}
