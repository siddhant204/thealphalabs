import type { ReactNode } from "react";
export function StudioPageHero({
  label,
  title,
  description,
}: {
  label: string;
  title: ReactNode;
  description: string;
}) {
  return (
    <section className="studio-page-hero studio-wrap">
      <div>
        <p className="studio-kicker">{label}</p>
        <h1>
          {title}
          <span>.</span>
        </h1>
        <p className="studio-lead">{description}</p>
      </div>
      <div className="page-grid" aria-hidden="true" />
    </section>
  );
}
