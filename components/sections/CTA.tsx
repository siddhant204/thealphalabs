import Link from "next/link";
export function CTA() {
  return (
    <section className="studio-closeout">
      <div className="studio-wrap closeout-inner">
        <h2>
          What would you
          <br />
          like to build<span>?</span>
        </h2>
        <Link href="/contact" className="studio-button primary">
          Get a free project review
        </Link>
      </div>
    </section>
  );
}
