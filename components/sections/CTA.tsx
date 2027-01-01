import Link from "next/link";
export function CTA() {
  return (
    <section className="studio-closeout">
      <div className="studio-wrap closeout-inner">
        <h2>
          What did you have
          <br />
          to enter twice<span>?</span>
        </h2>
        <Link href="/contact" className="studio-button primary">
          Get a free 20-minute review
        </Link>
      </div>
    </section>
  );
}
