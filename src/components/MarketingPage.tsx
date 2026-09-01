import { BrandLogo } from "@/components/BrandLogo";
import { ServiceIcon, StepPreview, TrustIcon } from "@/components/LandingSectionVisuals";
import { ProductPreview } from "@/components/ProductPreview";
import { ProviderPreview } from "@/components/ProviderPreview";
import type { MarketingContent } from "@/content/marketing";
import Image from "next/image";
import { appIsLive, appUrl, siteUrl } from "@/lib/site";

export function MarketingPage({ copy }: { copy: MarketingContent }) {
  const romanPrefix = copy.locale === "roman" ? "/roman-urdu" : "";
  // Keep launch CTAs useful before the authenticated app has a verified public origin.
  // Once that deployment is healthy, one environment flag hands every CTA to the app.
  const customerUrl = appIsLive ? `${appUrl}/?intent=customer` : `${romanPrefix}/coming-soon?intent=customer`;
  const providerUrl = appIsLive ? `${appUrl}/?intent=provider` : `${romanPrefix}/coming-soon?intent=provider`;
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
          <a className="button button-small button-dark" href={customerUrl}>{copy.nav.open}</a>
        </nav>
      </header>

      <main id="content">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true">●</span> {copy.hero.eyebrow}</p>
            <h1>{copy.hero.lines.map((line) => <span key={line}>{line}</span>)}</h1>
            <p className="hero-lede">{copy.hero.body}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={customerUrl}>{copy.hero.customerCta} <span aria-hidden="true">→</span></a>
              <a className="button button-quiet" href={providerUrl}>{copy.hero.providerCta}</a>
            </div>
            <ul className="hero-trust" aria-label={isEnglish ? "ApnaTask product principles" : "ApnaTask ke bunyadi usool"}>
              {copy.hero.trust.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <ProductPreview copy={copy.preview} />
        </section>

        <section className="promise-strip" aria-label={isEnglish ? "ApnaTask promise" : "ApnaTask ka wada"}>
          <p>{copy.promise.line}</p>
          {copy.promise.points.map((point) => <span key={point}>{point}</span>)}
        </section>

        <section className="section how-section" id="how-it-works" aria-labelledby="how-title">
          <div className="section-heading split-heading">
            <div><p className="section-eyebrow">{copy.how.eyebrow}</p><h2 id="how-title">{copy.how.title}</h2></div>
            <div><p>{copy.how.body}</p><a className="text-link" href={customerUrl}>{copy.how.cta} <span aria-hidden="true">→</span></a></div>
          </div>
          <ol className="steps-grid">
            {copy.how.steps.map((step, index) => (
              <li key={step.number}>
                <article className="step-card">
                  <div className="step-card-top"><span className="step-number">{step.number}</span><span className="step-stage">{step.stage}</span></div>
                  <StepPreview index={index} step={step} />
                  <div className="step-card-copy"><h3>{step.title}</h3><p>{step.body}</p></div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="section categories-section" id="services" aria-labelledby="services-title">
          <div className="section-heading compact-heading">
            <p className="section-eyebrow">{copy.categories.eyebrow}</p>
            <h2 id="services-title">{copy.categories.title}</h2>
            <p>{copy.categories.body}</p>
          </div>
          <a className="category-intent" href={customerUrl}>
            <span className="category-intent-icon" aria-hidden="true"><i /></span>
            <span className="category-intent-copy"><small>{copy.categories.promptLabel}</small><strong>{copy.categories.promptExample}</strong></span>
            <span className="category-intent-action">{copy.categories.promptCta}<i aria-hidden="true">→</i></span>
          </a>
          <div className="category-grid">
            {copy.categories.items.map((category) => (
              <a className="category-card" href={customerUrl} key={category.slug} aria-label={`${category.name}: ${copy.categories.promptCta}`}>
                <span className="category-glyph" aria-hidden="true"><ServiceIcon name={category.icon} /></span>
                <span><strong>{category.name}</strong><small>{category.hint}</small></span>
                <span className="category-arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>

        <section className="section control-section">
          <div className="section-heading compact-heading light-heading">
            <p className="section-eyebrow">{copy.control.eyebrow}</p>
            <h2>{copy.control.title}</h2>
            <p>{copy.control.body}</p>
          </div>
          <div className="control-grid">
            {copy.control.features.map((feature, index) => (
              <article className={`control-card control-card-${index + 1}`} key={feature.label}>
                <span>{feature.label}</span><h3>{feature.title}</h3><p>{feature.body}</p>
                <div className={`control-visual control-visual-${index + 1}`} aria-hidden="true">
                  {index === 0 && <><i /><b>{copy.control.visuals[index].primary}</b><small>{copy.control.visuals[index].secondary}</small><em>{copy.control.visuals[index].badge}</em></>}
                  {index === 1 && <><i /><b>{copy.control.visuals[index].primary}</b><small>{copy.control.visuals[index].secondary}</small><em>{copy.control.visuals[index].badge}</em></>}
                  {index === 2 && <><b>{copy.control.visuals[index].primary}</b><span>{copy.control.visuals[index].secondary}</span><small>{copy.control.visuals[index].badge}</small><i /></>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section provider-section" id="for-providers" aria-labelledby="provider-title">
          <ProviderPreview copy={copy.provider} />
          <div className="provider-copy">
            <p className="section-eyebrow">{copy.provider.eyebrow}</p>
            <h2 id="provider-title">{copy.provider.title}</h2>
            <p>{copy.provider.body}</p>
            <ul>{copy.provider.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <a className="button button-primary" href={providerUrl}>{copy.provider.cta} <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="section matching-section" id="matching" aria-labelledby="matching-title">
          <div className="matching-copy">
            <p className="section-eyebrow">{copy.matching.eyebrow}</p>
            <h2 id="matching-title">{copy.matching.title}</h2>
            <p>{copy.matching.body}</p>
            <p className="matching-note">{copy.matching.note}</p>
          </div>
          <div className="matching-system">
            <div className="matching-system-head"><span>{copy.matching.signalLabel}</span><strong>{copy.matching.signalCount}</strong></div>
            <ol className="matching-stages">
              {copy.matching.stages.map((stage) => (
                <li key={stage.number}>
                  <span className="matching-stage-number">{stage.number}</span>
                  <div><small>{stage.label}</small><strong>{stage.title}</strong><p>{stage.body}</p></div>
                  <i aria-hidden="true">✓</i>
                </li>
              ))}
            </ol>
            <div className="matching-outcome">
              <span className="matching-outcome-mark" aria-hidden="true">✓</span>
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
                  <div className="trust-card-copy"><small>{item.label}</small><h3>{item.title}</h3><p>{item.body}</p></div>
                  <span className="trust-check" aria-hidden="true">✓</span>
                </article>
              </li>
            ))}
          </ul>
          <p className="safety-note"><strong>{copy.locale === "en" ? "Important:" : "Zaroori:"}</strong> {copy.trust.note}</p>
        </section>

        <section className="section faq-section">
          <div className="faq-heading"><p className="section-eyebrow">{copy.faq.eyebrow}</p><h2>{copy.faq.title}</h2></div>
          <div className="faq-list">
            {copy.faq.items.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-mark" aria-hidden="true"><Image src="/brand/apnatask-mark.svg" alt="" width={82} height={82} /></div>
          <p>{copy.close.line}</p><h2>{copy.close.title}</h2><span>{copy.close.body}</span>
          <div className="closing-actions">
            <a className="button button-warm" href={customerUrl}>{copy.close.customerCta}</a>
            <a className="button button-outline-light" href={providerUrl}>{copy.close.providerCta}</a>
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
