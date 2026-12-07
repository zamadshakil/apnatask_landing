import { ActionLink } from "./ActionLink";
import { BrandLogo } from "@/components/BrandLogo";
import type { MarketingLocale } from "@/content/marketing";

const copy = {
  en: {
    skip: "Skip to content",
    homeLabel: "ApnaTask home",
    language: "Roman Urdu",
    alternate: "/roman-urdu/coming-soon",
    back: "Back to showcase",
    eyebrow: "Product launch",
    title: "The ApnaTask app is entering beta.",
    description: "The showcase is live. Customer task posting and provider bidding are not open to the public yet.",
    status: "No account, phone number, address, or other personal information is collected on this page.",
    nextTitle: "What happens next",
    paragraphs: [
      "We are completing the real customer and provider journeys, safety controls, and production checks before opening access.",
      "When the app deployment is verified, these buttons will take customers and providers directly into the correct sign-in journey.",
    ],
  },
  roman: {
    skip: "Content par jayein",
    homeLabel: "ApnaTask home par wapas",
    language: "English",
    alternate: "/coming-soon",
    back: "Showcase par wapas",
    eyebrow: "Product launch",
    title: "ApnaTask app beta ke qareeb hai.",
    description: "Showcase live hai. Customer task posting aur provider bidding abhi public ke liye open nahi hai.",
    status: "Is page par account, phone number, address ya koi aur personal maloomat collect nahi ki jati.",
    nextTitle: "Agay kya hoga",
    paragraphs: [
      "Public access se pehle hum customer aur provider journeys, safety controls aur production checks complete kar rahe hain.",
      "App deployment verify hotay hi yehi buttons customers aur providers ko sahi sign-in journey par le jayenge.",
    ],
  },
} as const;

export function ComingSoonPage({ locale }: { locale: MarketingLocale }) {
  const content = copy[locale];
  const home = locale === "en" ? "/" : "/roman-urdu";

  return (
    <div className="info-shell">
      <a className="skip-link" href="#content">{content.skip}</a>
      <header className="site-header">
        <BrandLogo homeHref={home} homeLabel={content.homeLabel} />
        <nav className="header-nav" aria-label={locale === "en" ? "Page navigation" : "Page navigation aur language"}>
          <a className="language-link" href={content.alternate}>{content.language}</a>
          <ActionLink className="button button-small button-dark" href={home}>{content.back}</ActionLink>
        </nav>
      </header>
      <main className="info-main" id="content">
        <section className="info-hero">
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
          <div className="draft-notice"><strong>{locale === "en" ? "Privacy:" : "Privacy:"}</strong> {content.status}</div>
        </section>
        <div className="info-content">
          <section>
            <h2>{content.nextTitle}</h2>
            {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <div className="contact-actions">
            <ActionLink className="button button-primary" href={home}>{content.back}</ActionLink>
          </div>
        </div>
      </main>
    </div>
  );
}
