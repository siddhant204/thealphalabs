"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers, Play, Check, Pause, MousePointer2 } from "lucide-react";
import Link from "next/link";

const layers = [
  {
    name: "Applications",
    detail: "Customer-facing products and internal tools",
  },
  {
    name: "Intelligence",
    detail: "AI workflows and business automation",
  },
  {
    name: "Infrastructure",
    detail: "Reliable APIs, data and connected systems",
  },
];
export function HeroStudio() {
  const [exploded, setExploded] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="studio-wrap studio-hero">
      <div className="studio-intro">
        <p className="studio-kicker">AI consulting &amp; development</p>
        <h1>
          More business<span>.</span> Less busywork<span>.</span>
        </h1>
        <p className="studio-lead">
          We build AI workflows and custom software that keep your records
          in sync, from inbox to CRM.
        </p>
        <div className="studio-actions">
          <Link href="/contact" className="studio-button primary">
            Get a free review
          </Link>
          <Link href="#demo" className="studio-button outline">
            <Play size={16} fill="currentColor" />
            Try the demo
          </Link>
        </div>
      </div>
      <div className="studio-art">
        <button
          type="button"
          className="art-interactive"
          aria-label="Explore the stack"
          aria-pressed={exploded}
          aria-describedby="architecture-description"
          onClick={() => {
            setExploded((value) => !value);
            setActive(null);
          }}
          onBlur={() => setActive(null)}
        >
          <span
            className="art-stage"
            onPointerMove={(event) => {
              if (
                event.pointerType !== "mouse" ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              event.currentTarget.style.setProperty(
                "--mx",
                `${(x - 0.5) * 11}px`,
              );
              event.currentTarget.style.setProperty(
                "--my",
                `${(y - 0.5) * 11}px`,
              );
              const overLayer =
                exploded && x > 0.19 && x < 0.81 && y > 0.1 && y < 0.9;
              setActive(overLayer ? (y < 0.38 ? 0 : y < 0.64 ? 1 : 2) : null);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--mx", "0px");
              event.currentTarget.style.setProperty("--my", "0px");
              setActive(null);
            }}
          >
            <span className="art-grid" aria-hidden="true" />
            <span
              className={`studio-machine ${exploded ? "exploded" : "joined"}`}
              data-highlight={active ?? "none"}
            >
              <span className="registration r1" />
              <span className="registration r2" />
              <span className="registration r3" />
              <span className="registration r4" />
              <span className="machine-shadow" />
              {[2, 1, 0].map((index) => (
                <Image
                  key={index}
                  src={`/engineering/${index}.webp`}
                  width={1190}
                  height={1190}
                  sizes="(max-width: 570px) 82vw, (max-width: 850px) 510px, (max-width: 1580px) 41vw, 620px"
                  alt=""
                  loading="eager"
                  fetchPriority="high"
                  draggable={false}
                  className={`plate plate-${index} ${active === index ? "highlighted" : ""}`}
                />
              ))}
              <span className="machine-pins" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </span>
          </span>
          <span className="art-caption" aria-hidden="true">
            <span className="art-hint">
              <MousePointer2 size={14} aria-hidden="true" /> Explore the stack
            </span>
            <span className="art-action">
              {exploded ? "Assemble" : "Explode"}
            </span>
          </span>
        </button>
        <p id="architecture-description" className="sr-only">
          {exploded ? "Exploded view." : "Assembled view."} Activate to switch
          between views.
          {layers.map((layer) => ` ${layer.name}: ${layer.detail}.`).join("")}
        </p>
        <p className="art-layer-label" aria-live="polite" aria-atomic="true">
          {active === null
            ? "Applications · Intelligence · Infrastructure"
            : `${layers[active].name} — ${layers[active].detail}`}
        </p>
      </div>
    </section>
  );
}
const technologies = [
  "Node.js",
  "AWS",
  "Vercel",
  "React",
  "Next.js",
  "TypeScript",
];

function TechLogo({ name }: { name: string }) {
  if (name === "AWS")
    return (
      <svg className="aws-logo" viewBox="0 0 77 42" role="img" aria-label="AWS">
        <text
          x="3"
          y="27"
          fontSize="35"
          fontFamily="Arial"
          letterSpacing="-2"
          fill="currentColor"
        >
          aws
        </text>
        <path
          d="M3 30Q32 43 63 32Q38 49 3 32ZM55 31Q61 27 70 29Q70 36 64 40L66 32Z"
          fill="currentColor"
        />
      </svg>
    );
  if (name === "Next.js")
    return (
      <b className="next-logo">
        NEXT<span style={{ display: "inline", fontSize: ".65em" }}>.js</span>
      </b>
    );
  return (
    <>
      {name === "React" && (
        <svg
          className="tech-icon"
          viewBox="-12 -11 24 22"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle r="1.7" fill="currentColor" stroke="none" />
          <ellipse rx="11" ry="4.3" />
          <ellipse rx="11" ry="4.3" transform="rotate(60)" />
          <ellipse rx="11" ry="4.3" transform="rotate(-60)" />
        </svg>
      )}
      {name === "Node.js" && (
        <svg
          className="tech-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 1 22 7v10l-10 6-10-6V7z" />
          <text
            x="5.5"
            y="15"
            stroke="none"
            fill="currentColor"
            fontSize="10"
            fontWeight="bold"
          >
            JS
          </text>
        </svg>
      )}
      {name === "Vercel" && (
        <svg
          className="tech-icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2 24 23H0Z" />
        </svg>
      )}
      {name === "TypeScript" && (
        <b className="ts-logo" aria-hidden="true">
          TS
        </b>
      )}
      {name}
    </>
  );
}

export function TechMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="tech-marquee" aria-label="Technologies we use">
      <div className="studio-wrap tech-inner">
        <h2>Our tech stack</h2>
        <div className="tech-window" tabIndex={0} aria-label="Technology list">
          <div className={`tech-track ${paused ? "paused" : ""}`}>
            {[0, 1].map((group) => (
              <div className="tech-group" key={group} aria-hidden={group === 1}>
                {technologies.map((name) => (
                  <span key={name}>
                    <TechLogo name={name} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          className="marquee-control"
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused ? "Resume technology marquee" : "Pause technology marquee"
          }
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      </div>
    </section>
  );
}

const samples = [
  {
    name: "Deadline change",
    from: "Northline Studio",
    title: "Revised launch date",
    note: "We’re moving the product launch. Can Maya post her video on 18 March instead of 14 March? The rest of the brief stays the same.",
    suggestion: "Change one deadline",
    key: "Post date",
    value: "14 Mar → 18 Mar",
    done: "18 Mar",
    owner: "Maya",
    action: "Approve date change",
    result: "Date updated. Original email linked to the task.",
  },
  {
    name: "Duplicate brief",
    from: "Lake & Field",
    title: "Forwarded campaign request",
    note: "Forwarding the Spring Edit brief again. Theo is confirmed for one reel on 21 March. The reference is LF-208.",
    suggestion: "Match found in the tracker",
    key: "Existing task",
    value: "LF-208",
    done: "LF-208",
    owner: "Theo",
    action: "Link to existing task",
    result: "Email linked. No duplicate task created.",
  },
  {
    name: "Missing details",
    from: "Cove Objects",
    title: "A new product shoot",
    note: "Could you book one of your creators for our April shoot? We’re looking for a short behind-the-scenes video.",
    suggestion: "Ask for details before assigning",
    key: "Missing",
    value: "Creator and date",
    done: "Awaiting details",
    owner: "Unassigned",
    action: "Draft a clarification",
    result: "Draft ready. No task assigned.",
    reply:
      "Thanks for the brief. Which creator did you have in mind, and when would you like the video to go live?",
  },
];
export function WorkflowDemo() {
  const [current, setCurrent] = useState(0);
  const [decisions, setDecisions] = useState<boolean[]>([false, false, false]);
  const sample = samples[current];
  const approved = decisions[current];
  return (
    <section id="demo" className="studio-demo">
      <div className="studio-wrap studio-section">
        <div className="studio-split demo-intro">
          <div>
            <p className="studio-kicker">Interactive demo</p>
            <h2>
              Let AI catch the change<span>.</span>
              <br />
              You decide<span>.</span>
            </h2>
          </div>
          <p>
            Take the manager’s seat at a creator agency. Choose an email, check the
            suggested action and decide what goes into the campaign tracker.
          </p>
        </div>
        <div className="demo-window">
          <div className="demo-toolbar">
            <strong>
              <Layers size={20} /> Campaign desk
            </strong>
            <span>Sample data</span>
          </div>
          <div className="demo-workspace">
            <aside className="demo-inbox">
              <h3>Inbox</h3>
              {samples.map((item, i) => (
                <button
                  type="button"
                  key={item.name}
                  aria-pressed={current === i}
                  onClick={() => setCurrent(i)}
                >
                  {item.name}
                  <small>{item.from}</small>
                </button>
              ))}
            </aside>
            <div className="demo-review">
              <div>
                <p className="demo-tag">From {sample.from}</p>
                <h3>{sample.title}</h3>
                <p>{sample.note}</p>
              </div>
              <div className="demo-proposal" aria-live="polite">
                <p className="demo-tag">
                  {approved ? "Your decision" : "Suggested action"}
                </p>
                <h3>{sample.suggestion}</h3>
                <dl>
                  {[
                    ["Creator", sample.owner],
                    [sample.key, approved ? sample.done : sample.value],
                    [
                      "Status",
                      approved
                        ? sample.reply
                          ? "Drafted"
                          : "Confirmed"
                        : "For review",
                    ],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                {approved && (
                  <>
                    <strong className="demo-result">
                      <Check size={18} />
                      {sample.result}
                    </strong>
                    {sample.reply && <p>{sample.reply}</p>}
                  </>
                )}
                <button
                  type="button"
                  className={`studio-button ${approved ? "outline" : "dark"}`}
                  onClick={() =>
                    setDecisions((values) =>
                      values.map((value, i) =>
                        i === current ? !value : value,
                      ),
                    )
                  }
                >
                  {approved ? "Undo" : sample.action}
                </button>
              </div>
            </div>
          </div>
          <div className="demo-footer">
            <span>Simulated workflow. No messages are sent.</span>
            <button
              type="button"
              onClick={() => {
                setDecisions([false, false, false]);
                setCurrent(0);
              }}
            >
              Reset demo
            </button>
          </div>
        </div>
        <div className="demo-pilot">
          <div>
            <h3>What does your team double-check by hand?</h3>
            <p>Test one workflow with your own tools in a paid 14-day pilot.</p>
          </div>
          <Link href="/contact?topic=pilot" className="studio-button primary">
            Discuss a pilot
          </Link>
        </div>
      </div>
    </section>
  );
}
