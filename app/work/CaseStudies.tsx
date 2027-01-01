import { TripCalculator } from "./TripCalculator";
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
      <article className="studio-split mb-20">
        <div>
          <p className="studio-kicker">Creator operations · Simulation</p>
          <h2>Which date is right<span>?</span></h2>
        </div>
        <div>
          <p className="studio-lead">The brief says 14 March. The brand’s latest email says 18 March.</p>
          <p className="studio-muted mt-4">
            Our demo pairs the original request with the suggested update.
            Check the source, approve a date or catch a duplicate before it
            becomes another task. All three examples use fictional messages.
          </p>
          <Link href="/#demo" className="studio-button outline mt-6">Try the demo</Link>
        </div>
      </article>
      <article id="fleet" className="studio-feature scroll-mt-24">
        <div>
          <p className="studio-kicker">Transport operations</p>
          <h2>
            Fleet Manager<span>.</span>
          </h2>
          <p>
            Fleet Manager helps Indian transport agencies track driver advances,
            vehicle profits and vendor margins. Change the fuel bill or freight
            charge to see what remains after the costs shown in this example.
          </p>
          <div className="studio-actions">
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
        <TripCalculator />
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
