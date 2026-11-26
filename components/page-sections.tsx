import Image from "next/image";
import Link from "next/link";

export type PageHeroVisual = {
  src: string;
  alt: string;
  caption: string;
  secondarySrc?: string;
  secondaryAlt?: string;
};

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  number,
  visual,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  number: string;
  visual?: PageHeroVisual;
}) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div
        className={`section-wrap page-hero-inner${visual ? " page-hero-inner--with-visual" : ""}`}
      >
        <div className="page-hero-copy">
          <p className="section-label section-label--light">
            <span className="section-label-number">{number}</span>
            <span>{eyebrow}</span>
          </p>
          <h1 id="page-title">
            {title}
            <br />
            <em>{accent}</em>
          </h1>
          <p className="page-hero-description">{description}</p>
        </div>
        {visual && (
          <div className="page-hero-visual">
            <div className="page-hero-frame">
              <Image
                src={visual.src}
                alt={visual.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 460px"
                className="page-hero-img"
              />
              <div className="page-hero-scrim" aria-hidden="true" />
              <span className="page-hero-visual-caption">{visual.caption}</span>
            </div>
            {visual.secondarySrc && visual.secondaryAlt && (
              <div className="page-hero-frame-secondary">
                <Image
                  src={visual.secondarySrc}
                  alt={visual.secondaryAlt}
                  fill
                  sizes="(max-width: 768px) 50vw, 220px"
                  className="page-hero-img"
                />
                <div className="page-hero-scrim" aria-hidden="true" />
              </div>
            )}
          </div>
        )}
      </div>
      <span className="page-hero-index" aria-hidden="true">
        OEG / {number}
      </span>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  number,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  number: string;
  dark?: boolean;
}) {
  return (
    <div className={`page-section-heading${dark ? " page-section-heading--dark" : ""}`}>
      <p className="section-label">
        <span className="section-label-number">{number}</span>
        <span>{eyebrow}</span>
      </p>
      <h2>
        {title}
        {accent && (
          <>
            <br />
            <em>{accent}</em>
          </>
        )}
      </h2>
    </div>
  );
}

export function ContactPanel({
  eyebrow = "LET'S CONNECT",
  title = "Good work begins",
  accent = "with a conversation.",
  description = "For business, product or partnership enquiries, contact On-Eaglewings Group.",
  linkText = "Visit our contact page",
}: {
  eyebrow?: string;
  title?: string;
  accent?: string;
  description?: string;
  linkText?: string;
}) {
  return (
    <section className="section-wrap contact-section" aria-label="Contact">
      <div className="contact-panel">
        <div className="contact-copy">
          <div className="section-label section-label--light">
            <span className="section-label-number">↗</span>
            <span>{eyebrow}</span>
          </div>
          <h2>
            {title}
            <br />
            <em>{accent}</em>
          </h2>
          <p>{description}</p>
        </div>
        <Link className="button button--outline" href="/contact">
          {linkText}
          <span aria-hidden="true">↗</span>
        </Link>
        <div className="contact-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
