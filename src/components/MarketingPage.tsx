import { ActionLink } from "./ActionLink";
import { BrandLogo } from "@/components/BrandLogo";
import { ServiceIcon, StepPreview, TrustIcon, UiIcon } from "@/components/LandingSectionVisuals";
import { ProviderPreview } from "@/components/ProviderPreview";
import type { MarketingContent } from "@/content/marketing";
import Image from "next/image";
import { appIsLive, appUrl, siteUrl } from "@/lib/site";

export function MarketingPage({ copy }: { copy: MarketingContent }) {
  const romanPrefix = copy.locale === "roman" ? "/roman-urdu" : "";
  // Keep launch CTAs useful before the authenticated app has a verified public origin.
  // Once that deployment is healthy, one environment flag hands every CTA to the app.
  const customerUrl = appIsLive ? `${appUrl}/?intent=customer` : `${romanPrefix}/coming-soon?intent=customer`;
  const postUrl = appIsLive ? `${appUrl}/?intent=post` : customerUrl;
  const providerUrl = appIsLive ? `${appUrl}/?intent=provider` : `${romanPrefix}/coming-soon?intent=provider`;
  const serviceUrl = (slug: string) => appIsLive ? `${postUrl}&service=${encodeURIComponent(slug)}` : postUrl;
  const quickServices = copy.categories.items.filter(({ slug }) => ["plumbing", "electrical", "ac-repair"].includes(slug));
  const isEnglish = copy.locale === "en";
  const homeLabel = isEnglish ? "ApnaTask home" : "ApnaTask home par wapas";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "ApnaTask", url: siteUrl, logo: `${siteUrl}/brand/apnatask-mark-green.svg` },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "ApnaTask", url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: ["en-PK", "ur-Latn-PK"] },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#content">{copy.skip}</a>
      <header className="site-header" aria-label={isEnglish ? "Main navigation" : "Main navigation aur zubaan"}>
        <BrandLogo homeHref={copy.localePath} homeLabel={homeLabel} />
        <nav className="header-nav" aria-label={isEnglish ? "Primary navigation" : "Bunyadi navigation"}>
          <a href="#how-it-works">{copy.nav.how}</a>
          <a href="#trust">{copy.nav.trust}</a>
          <a href="#for-providers">{copy.nav.providers}</a>
          <a className="language-link" href={copy.alternatePath} hrefLang={copy.locale === "en" ? "ur-Latn-PK" : "en-PK"}>{copy.alternateLabel}</a>
          <ActionLink className="button button-small button-dark" href={customerUrl}>{copy.nav.open}</ActionLink>
        </nav>
      </header>

      <main id="content">
        <section className="hero">
          <div className="hero-copy">
            <p className="hero-location"><UiIcon name="pin" />{copy.hero.location}</p>
            <h1>{copy.hero.title}</h1>
            <p className="hero-lede">{copy.hero.body}</p>
            <div className="hero-actions">
              <ActionLink className="button button-primary" href={postUrl}>{copy.hero.customerCta} <UiIcon name="arrow" /></ActionLink>
              <a className="button button-quiet" href="#services">{copy.hero.browseCta}</a>
            </div>
            <div className="hero-services">
              <p id="hero-services-label">{copy.hero.servicesLabel}</p>
              <ul aria-labelledby="hero-services-label">
                {quickServices.map((service) => <li key={service.slug}>
                  <ActionLink href={serviceUrl(service.slug)} className="service-shortcut">
                    <ServiceIcon name={service.icon} />{service.name}
                  </ActionLink>
                </li>)}
              </ul>
            </div>
          </div>
          <figure className="hero-photo">
            <Image src="/photos/kitchen-tap.jpg" alt={copy.hero.photoAlt} fill sizes="(max-width: 760px) 94vw, (max-width: 1240px) 49vw, 600px" preload />
            <figcaption>
              <div className="photo-example">
                <div className="photo-example-heading">
                  <span className="photo-example-icon" aria-hidden="true"><ServiceIcon name="plumbing" /></span>
                  <div><small>{copy.hero.exampleLabel}</small><strong>{copy.hero.exampleTask}</strong></div>
                </div>
                <ul className="photo-example-offers" aria-label={copy.hero.exampleLabel}>
                  {copy.hero.exampleOffers.map((offer) => <li key={offer.price}>
                    <strong>{offer.price}</strong>
                    <span><UiIcon name="clock" />{offer.arrival}</span>
                  </li>)}
                </ul>
              </div>
            </figcaption>
          </figure>
        </section>

        <ul className="hero-trust" aria-label={isEnglish ? "How booking works" : "Booking ka tareeqa"}>
          {copy.hero.trust.map((item, index) => <li key={item}><UiIcon name={(["lock", "pin", "cash"] as const)[index]} />{item}</li>)}
        </ul>

        <section className="section how-section" id="how-it-works" aria-labelledby="how-title">
          <div className="section-heading split-heading">
            <h2 id="how-title">{copy.how.title}</h2>
            <div><p>{copy.how.body}</p><a className="text-link" href={postUrl}>{copy.how.cta} <UiIcon name="arrow" /></a></div>
          </div>
          <ol className="steps-grid">
            {copy.how.steps.map((step, index) => (
              <li key={step.number}>
                <article className="step-card">
                  <span className="step-stage-icon"><UiIcon name={(["clipboard", "pin", "compare"] as const)[index]} /></span>
                  <StepPreview index={index} step={step} />
                  <div className="step-card-copy"><h3>{step.title}</h3><p>{step.body}</p></div>
                </article>
                {index < copy.how.steps.length - 1 && <span className="step-connector"><UiIcon name="arrow" /></span>}
              </li>
            ))}
          </ol>
        </section>

        <section className="section categories-section" id="services" aria-labelledby="services-title">
          <div className="section-heading compact-heading">
            <h2 id="services-title">{copy.categories.title}</h2>
            <p>{copy.categories.body}</p>
          </div>
          <div className="category-grid">
            {copy.categories.items.map((category) => (
              <ActionLink className="category-card" href={serviceUrl(category.slug)} key={category.slug}>
                <span className="category-glyph" aria-hidden="true"><ServiceIcon name={category.icon} /></span>
                <span><strong>{category.name}</strong><small>{category.hint}</small></span>
                <span className="category-arrow"><UiIcon name="arrow" /></span>
              </ActionLink>
            ))}
          </div>
          <a className="text-link category-other" href={postUrl}>{copy.categories.promptCta} <UiIcon name="arrow" /></a>
        </section>

        <section className="section control-section">
          <div className="section-heading compact-heading light-heading">
            <h2>{copy.control.title}</h2>
            <p>{copy.control.body}</p>
          </div>
          <div className="control-grid">
            {copy.control.features.map((feature, index) => (
              <article className={`control-card control-card-${index + 1}`} key={feature.label}>
                <h3>{feature.title}</h3><p>{feature.body}</p>
                <div className="control-visual" aria-hidden="true">
                  <span className="control-visual-icon"><UiIcon name={(["cash", "pin", "clipboard"] as const)[index]} /></span>
                  <div>
                    <strong>{copy.control.visuals[index].primary}</strong>
                    <small>{copy.control.visuals[index].secondary}</small>
                    <span className="control-visual-status">
                      <UiIcon name={(["lock", "clock", "shield"] as const)[index]} />{copy.control.visuals[index].badge}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section provider-section" id="for-providers" aria-labelledby="provider-title">
          <ProviderPreview copy={copy.provider} />
          <div className="provider-copy">
            <h2 id="provider-title">{copy.provider.title}</h2>
            <p>{copy.provider.body}</p>
            <ul>{copy.provider.points.map((point) => <li key={point}><UiIcon name="check" />{point}</li>)}</ul>
            <ActionLink className="button button-primary" href={providerUrl}>{copy.provider.cta} <UiIcon name="arrow" /></ActionLink>
          </div>
        </section>

        <section className="section matching-section" id="matching" aria-labelledby="matching-title">
          <div className="matching-copy">
            <h2 id="matching-title">{copy.matching.title}</h2>
            <p>{copy.matching.body}</p>
            <p className="matching-note">{copy.matching.note}</p>
          </div>
          <div className="matching-system">
            <div className="matching-system-head"><span>{copy.matching.signalLabel}</span><strong>{copy.matching.signalCount}</strong></div>
            <ol className="matching-stages">
              {copy.matching.stages.map((stage, index) => (
                <li key={stage.number}>
                  <span className="matching-stage-icon"><UiIcon name={(["clipboard", "pin", "messages"] as const)[index]} /></span>
                  <div><small>{stage.label}</small><strong>{stage.title}</strong><p>{stage.body}</p></div>
                </li>
              ))}
            </ol>
            <div className="matching-outcome">
              <span className="matching-outcome-mark"><UiIcon name="check" /></span>
              <div><small>{copy.matching.centreTop}</small><strong>{copy.matching.centreBottom}</strong></div>
            </div>
            <div className="matching-reason"><span>{copy.matching.reasonLabel}</span><p>{copy.matching.reason}</p></div>
            <ul className="matching-factor-list" aria-label={isEnglish ? "Example matching signals" : "Misaali matching signals"}>
              {copy.matching.factors.map((factor) => <li key={factor}>{factor}</li>)}
            </ul>
          </div>
        </section>

        <section className="section trust-section" id="trust" aria-labelledby="trust-title">
          <div className="section-heading compact-heading">
            <p className="section-eyebrow">{copy.trust.eyebrow} <span className="commitment-chip">{copy.trust.commitment}</span></p>
            <h2 id="trust-title">{copy.trust.title}</h2>
            <p>{copy.trust.body}</p>
          </div>
          <ul className="trust-grid">
            {copy.trust.items.map((item, index) => (
              <li key={item.label}>
                <article className="trust-card">
                  <span className="trust-icon" aria-hidden="true"><TrustIcon index={index} /></span>
                  <div className="trust-card-copy"><h3>{item.title}</h3><p>{item.body}</p></div>
                </article>
              </li>
            ))}
          </ul>
          <p className="safety-note"><strong>{copy.locale === "en" ? "Important:" : "Zaroori:"}</strong> {copy.trust.note}</p>
        </section>

        <section className="section faq-section">
          <div className="faq-heading"><h2>{copy.faq.title}</h2></div>
          <div className="faq-list">
            {copy.faq.items.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>{item.question}<span className="faq-chevron"><UiIcon name="chevron" /></span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-mark" aria-hidden="true"><Image src="/brand/apnatask-mark.svg" alt="" width={82} height={82} /></div>
          <p>{copy.close.line}</p><h2>{copy.close.title}</h2><span>{copy.close.body}</span>
          <div className="closing-actions">
            <ActionLink className="button button-warm" href={postUrl}>{copy.close.customerCta}</ActionLink>
            <ActionLink className="button button-outline-light" href={providerUrl}>{copy.close.providerCta}</ActionLink>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><BrandLogo homeHref={copy.localePath} homeLabel={homeLabel} /><p>{copy.footer.note}</p></div>
        <div className="footer-column"><strong>{copy.footer.product}</strong><a href="#how-it-works">{copy.footer.how}</a><a href="#for-providers">{copy.footer.providers}</a></div>
        <div className="footer-column"><strong>{copy.footer.company}</strong><a href={`${romanPrefix}/safety`}>{copy.footer.trust}</a><a href={`${romanPrefix}/support`}>{copy.footer.support}</a></div>
        <div className="footer-column"><strong>{copy.footer.legal}</strong><a href={`${romanPrefix}/privacy`}>{copy.footer.privacy}</a><a href={`${romanPrefix}/terms`}>{copy.footer.terms}</a><a href={`${romanPrefix}/account-deletion`}>{copy.footer.deletion}</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {copy.footer.copyright}</span><a href={copy.alternatePath}>{copy.alternateLabel}</a></div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
