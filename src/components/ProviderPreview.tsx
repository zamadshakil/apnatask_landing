import type { MarketingContent } from "@/content/marketing";

export function ProviderPreview({ copy }: { copy: MarketingContent["provider"] }) {
  return (
    <figure className="provider-preview" aria-labelledby="provider-preview-caption">
      <div className="provider-map" aria-hidden="true">
        <div className="provider-map-toolbar">
          <span className="availability-pill"><i /> {copy.availability}</span>
          <span className="provider-view-toggle"><b>{copy.mapView}</b><i>{copy.listView}</i></span>
        </div>
        <span className="provider-sample-pill">{copy.sampleLabel}</span>
        <span className="provider-route" />
        <span className="provider-zone" />
        <span className="task-pin task-pin-one"><b>PL</b></span>
        <span className="task-pin task-pin-two"><b>EL</b></span>
        <span className="task-pin task-pin-three"><b>AC</b></span>
        <span className="provider-position" />
        <div className="provider-map-meta"><span><strong>{copy.mapLabel}</strong>{copy.matchCount}</span><b>{copy.radiusLabel}</b></div>
      </div>
      <article className="opportunity-card">
        <div className="opportunity-topline"><span>{copy.category}</span><strong>{copy.cardDistance}</strong></div>
        <h3>{copy.cardTitle}</h3>
        <div className="opportunity-metrics">
          <span>{copy.cardBudget}</span>
          <span>{copy.cardArrival}</span>
          <span>{copy.offerCount}</span>
        </div>
        <p className="opportunity-reason"><strong>{copy.whyLabel}</strong><span><i aria-hidden="true">✓</i>{copy.cardReason}</span></p>
        <div className="opportunity-action"><small>{copy.cardFee}</small><span>{copy.cardAction} <b aria-hidden="true">→</b></span></div>
      </article>
      <figcaption className="preview-label provider-preview-label" id="provider-preview-caption"><span className="visually-hidden">{copy.previewAria}. </span>{copy.previewLabel}</figcaption>
    </figure>
  );
}
