import { FleetPreview } from "@/components/sections/FleetPreview";
import Link from "next/link";
import { Lightbulb, Workflow, MonitorSmartphone } from "lucide-react";
import {
  HeroStudio,
  TechMarquee,
  WorkflowDemo,
} from "@/components/sections/StudioInteractive";
import { CTA } from "@/components/sections/CTA";
const services = [
  [
    "AI consulting",
    "Show us a task your team repeats. We map the steps, estimate the cost and identify where AI, a simple rule or a change to your current tools could help.",
    "/services#consulting",
    "Explore a workflow review",
  ],
  [
    "AI implementation",
    "Turn instructions from emails, chat and documents into suggested updates in your CRM. Flag uncertain matches for a person to check.",
    "/services#ai",
    "Explore an AI pilot",
  ],
  [
    "Custom software development",
    "When a spreadsheet starts running the business, we turn it into a web or mobile app with clear permissions and a history of changes.",
    "/services#development",
    "Explore custom builds",
  ],
];
const serviceIcons = [Lightbulb, Workflow, MonitorSmartphone];
const steps = [
  [
    "Walk us through a task",
    "In a free 20-minute review, tell us where a request stalled or someone had to enter the same details twice.",
  ],
  [
    "Pick one change",
    "Agree on a goal, a scope and a price. If your current software already solves the problem, we’ll show you how.",
  ],
  [
    "Test it for 14 days",
    "In a paid pilot, connect one source to one tracker. Compare handling time and corrections with the original process.",
  ],
  [
    "Decide what to roll out",
    "Review the results together. We hand over code, documentation and a walkthrough, with ongoing support available.",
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
    "The review is free. We quote the pilot, software fees, rollout and optional support separately before you commit.",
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
      <section className="handoff-story">
        <div className="studio-wrap studio-split studio-section">
          <div>
            <p className="studio-kicker">The everyday problem</p>
            <h2>
              One change.<br />How many updates<span>?</span>
            </h2>
          </div>
          <div>
            <p className="studio-lead">
              A brand moves a launch by four days. Someone has to find the brief,
              update the tracker and make sure the creator has the new date.
            </p>
            <p className="studio-muted mt-4">
              With one campaign, that takes a few minutes. With fifty, keeping
              everyone in sync becomes a job of its own.
            </p>
          </div>
        </div>
      </section>
      <WorkflowDemo />
      <section
        id="services"
        className="studio-section studio-wrap studio-split home-services"
      >
        <div className="home-section-heading">
          <p className="studio-kicker">Services</p>
          <h2>
            Where does the work pile up<span>?</span>
          </h2>
          <p className="studio-muted">
            Start with the task that takes your team away from customers.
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
      <section className="studio-wrap studio-section home-work" id="work">
        <div className="home-section-heading work-heading">
          <div>
            <p className="studio-kicker">Our work</p>
            <h2>
              What did that trip actually earn<span>?</span>
            </h2>
          </div>
          <Link href="/work" className="studio-button outline">
            See our work
          </Link>
        </div>
        <article className="home-fleet-card">
          <div className="home-fleet-copy">
            <p className="fleet-category">Transport operations</p>
            <h3>
              Fleet Manager<span>.</span>
            </h3>
            <p>
              The answer can be spread across fuel slips, toll records and
              driver payments. Fleet Manager brings those numbers together
              for Indian transport agencies, vehicle by vehicle.
            </p>
            <Link href="/work#fleet" className="studio-button primary">
              Try a sample calculation
            </Link>
          </div>
          <div className="fleet-visual">
            <FleetPreview />
          </div>
        </article>
      </section>
      <TechMarquee />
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
            Test one workflow before committing to a wider rollout.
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
