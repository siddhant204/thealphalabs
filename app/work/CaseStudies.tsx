import { FleetPreview } from "@/components/sections/FleetPreview";
import Link from "next/link";
const capabilities = [
  [
    "Real-time analytics",
    "Dashboards and data pipelines connecting business data and reporting.",
    "React · Node.js · PostgreSQL · AWS",
  ],
  [
    "Sales automation",
    "CRM workflows connecting lead intake, team communication and task tracking.",
    "HubSpot · n8n · Slack API",
  ],
  [
    "AI-assisted support",
    "Support workflows with AI-assisted interpretation and human review for complex requests.",
    "OpenAI · Python · React",
  ],
];
export function CaseStudies() {
  return (
    <section className="studio-wrap studio-section">
      <article className="studio-feature">
        <div>
          <p className="studio-kicker">Featured product</p>
          <h2>
            Fleet Manager<span>.</span>
          </h2>
          <p>
            Fleet management software for Indian transport agencies, with driver
            advances, vehicle profits and vendor margin tracking.
          </p>
          <div className="studio-actions">
            <Link href="/products" className="studio-button dark">
              Explore product
            </Link>
            <a
              href="https://fleetmanager.thealphalabs.io"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button outline"
            >
              Visit Fleet Manager
            </a>
          </div>
        </div>
        <FleetPreview />
      </article>
      <div className="studio-split studio-section">
        <div>
          <p className="studio-kicker">Engineering capabilities</p>
          <h2>
            What we can build<span>.</span>
          </h2>
        </div>
        <div className="studio-rows">
          {capabilities.map(([title, description, stack]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{description}</p>
              <p className="text-sm font-mono">{stack}</p>
              <Link href="/contact">Discuss a similar project</Link>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
