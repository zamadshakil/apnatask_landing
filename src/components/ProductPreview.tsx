import Image from "next/image";
import type { MarketingContent } from "@/content/marketing";

export function ProductPreview({ copy }: { copy: MarketingContent["preview"] }) {
  return (
    <div className="product-stage" aria-label={copy.label}>
      <div className="stage-glow" aria-hidden="true" />
      <div className="phone-shell" aria-hidden="true">
        <div className="phone-status"><span>9:41</span><span>● ● ▰</span></div>
        <div className="phone-brand">
          <Image src="/brand/apnatask-mark-green.svg" alt="" width={28} height={28} />
          <strong>ApnaTask</strong>
        </div>
        <div className="map-preview">
          <span className="map-road road-one" />
          <span className="map-road road-two" />
          <span className="map-cluster cluster-one">3</span>
          <span className="map-cluster cluster-two">5</span>
          <span className="map-cluster cluster-three">3</span>
          <span className="map-user" />
          <span className="map-label">{copy.map}</span>
        </div>
        <div className="phone-panel">
          <span className="panel-kicker">{copy.prompt}</span>
          <strong>{copy.task}</strong>
          <span>{copy.detail}</span>
          <div className="mini-action">{copy.action} <span>→</span></div>
        </div>
      </div>
      <div className="offer-float" aria-hidden="true">
        <div className="offer-avatar">AK</div>
        <div><span>{copy.offer}</span><strong>{copy.price}</strong><small>{copy.reviewed}</small></div>
        <span className="offer-check">✓</span>
      </div>
      <p className="preview-label">{copy.label}</p>
    </div>
  );
}
