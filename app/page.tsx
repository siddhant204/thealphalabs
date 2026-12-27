import { FleetPreview } from "@/components/sections/FleetPreview";
import Link from "next/link";
import { MonitorSmartphone, Workflow, Link2, Gauge } from "lucide-react";
import {
  HeroStudio,
  TechMarquee,
  WorkflowDemo,
} from "@/components/sections/StudioInteractive";
import { CTA } from "@/components/sections/CTA";
const services = [
  [
    "Web & mobile products",
    "Give customers a self-service portal, launch a mobile app or replace an internal spreadsheet with a tool designed around your team.",
    "/services#development",
    "Explore development",
  ],
  [
    "AI & workflow automation",
    "Turn emails and documents into structured tasks. AI extracts details, flags uncertain matches and asks the right person to review sensitive changes.",
    "#demo",
    "Try the workflow demo",
  ],
  [
    "CRM & system integrations",
    "Connect your CRM to your inbox, forms and reporting tools. Keep records in sync and give each incoming request an owner.",
    "/services#automation",
    "Explore integrations",
  ],
  [
    "Engineering strategy & scaling",
    "Review infrastructure, performance and maintainability, then plan improvements around your most important releases.",
    "/services#consulting",
    "Explore consulting",
  ],
];
const serviceIcons = [MonitorSmartphone, Workflow, Link2, Gauge];
const steps = [
  [
    "Free project review",
    "Tell us about your goals, tools and constraints. We’ll identify a practical first step.",
  ],
  [
    "Agree on scope and cost",
    "Define deliverables, timeline and cost before work begins.",
  ],
  [
    "Build and test together",
    "Review a working version with your team and test the workflow in context.",
  ],
  [
    "Launch and hand over",
    "Get the code, documentation and a walkthrough, with ongoing support as needed.",
  ],
];
const questions = [
  [
    "What should I bring to the review?",
    "Describe one problem and who it affects. A sketch or anonymized example is enough.",
  ],
  [
    "Can you work with our existing tools?",
    "Yes. We check available APIs, permissions and data formats before recommending a connection.",
  ],
  [
    "How much will the project cost?",
    "The first review is free. We’ll quote for a defined scope after reviewing the systems and goals involved.",
  ],
  [
    "Does every project need AI?",
    "Simple rules work well for routing and validation. We use AI where interpretation is needed, such as finding a changed date in an email thread.",
  ],
  [
    "Can you improve an existing product?",
    "Yes. We can begin with a technical review, focus on a bottleneck or extend an existing product.",
  ],
];
export default function Home() {
  return (
    <>
      <HeroStudio />
      <TechMarquee />
      <section
        id="services"
        className="studio-section studio-wrap studio-split home-services"
      >
        <div className="home-section-heading">
          <p className="studio-kicker">Services</p>
          <h2>
            What we build<span>.</span>
          </h2>
          <p className="studio-muted">
            Engineering for digital products and the systems behind them.
          </p>
        </div>
        <div className="studio-rows service-rows">
          {services.map(([title, description, href, label], index) => {
            const Icon = serviceIcons[index];
            return (
              <details key={title} open={index === 0 ? true : undefined}>
                <summary>
                  <span className="service-icon">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span>{title}</span>
                </summary>
                <div className="service-content">
                  <p>{description}</p>
                  <Link href={href}>{label}</Link>
                </div>
              </details>
            );
          })}
        </div>
      </section>
      <WorkflowDemo />
      <section className="studio-wrap studio-section home-work" id="work">
        <div className="home-section-heading work-heading">
          <div>
            <p className="studio-kicker">Our products</p>
            <h2>
              Built for real businesses<span>.</span>
            </h2>
          </div>
          <Link href="/work" className="studio-button outline">
            Our work
          </Link>
        </div>
        <article className="home-fleet-card">
          <div className="home-fleet-copy">
            <p className="fleet-category">Transport operations</p>
            <h3>
              Fleet Manager<span>.</span>
            </h3>
            <p>
              Fleet management software for Indian transport agencies. Track
              driver advances, vehicle profits and vendor margins in one place.
            </p>
            <Link href="/products" className="studio-button primary">
              Explore Fleet Manager
            </Link>
          </div>
          <div className="fleet-visual">
            <FleetPreview />
          </div>
        </article>
      </section>
      <section
        id="process"
        className="studio-wrap studio-section home-process studio-divider"
      >
        <div className="home-section-heading process-heading">
          <div>
            <p className="studio-kicker">How we work</p>
            <h2>
              Start with one
              <br />
              business problem<span>.</span>
            </h2>
          </div>
          <p className="studio-muted">
            A clear path from the first conversation to a working release.
          </p>
        </div>
        <ol className="process-grid">
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span className="step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section
        id="faq"
        className="studio-wrap studio-section studio-split studio-divider home-faq"
      >
        <div className="home-section-heading">
          <p className="studio-kicker">FAQ</p>
          <h2>
            Before we start<span>.</span>
          </h2>
        </div>
        <div className="studio-rows faq-rows">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
