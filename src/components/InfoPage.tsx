import { ActionLink } from "./ActionLink";
import { BrandLogo } from "@/components/BrandLogo";
import type { InfoPageCopy, InfoSlug } from "@/content/infoPages";
import type { MarketingLocale } from "@/content/marketing";
import { contactEmail } from "@/lib/contact";

export function InfoPage({ copy, locale, slug }: { copy: InfoPageCopy; locale: MarketingLocale; slug: InfoSlug }) {
  const home = locale === "en" ? "/" : "/roman-urdu";
  const alternate = locale === "en" ? `/roman-urdu/${slug}` : `/${slug}`;
  const homeLabel = locale === "en" ? "ApnaTask home" : "ApnaTask home par wapas";
  return (
    <div className="info-shell">
      <a className="skip-link" href="#content">{locale === "en" ? "Skip to content" : "Content par jayein"}</a>
      <header className="site-header">
        <BrandLogo homeHref={home} homeLabel={homeLabel} />
        <nav className="header-nav" aria-label={locale === "en" ? "Page navigation" : "Page navigation aur language"}>
          <a className="language-link" href={alternate}>{copy.alternate}</a>
          <ActionLink className="button button-small button-dark" href={home}>{copy.back}</ActionLink>
        </nav>
      </header>
      <main className="info-main" id="content">
        <section className="info-hero">
          <p className="section-eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
          {copy.draft && <div className="draft-notice"><strong>{locale === "en" ? "Status:" : "Status:"}</strong> {copy.draft}</div>}
        </section>
        <div className="info-content">
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </section>
          ))}
          {(slug === "support" || slug === "privacy" || slug === "account-deletion") && (
            <div className="contact-actions" aria-label={locale === "en" ? "Email contacts" : "Email rabta"}>
              <ActionLink className="button button-primary" href={`mailto:${contactEmail}`}>
                {locale === "en" ? "Email ApnaTask" : "ApnaTask ko email karein"}
              </ActionLink>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
