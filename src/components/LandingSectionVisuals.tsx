import type { CategoryIcon, MarketingContent } from "@/content/marketing";

type Step = MarketingContent["how"]["steps"][number];

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  focusable: false,
  "aria-hidden": true,
};

export function ServiceIcon({ name }: { name: CategoryIcon }) {
  switch (name) {
    case "plumbing":
      return <svg {...iconProps}><path d="M12 2.7S6.4 8.8 6.4 13.1a5.6 5.6 0 0 0 11.2 0C17.6 8.8 12 2.7 12 2.7Z" /><path d="M9.4 14.1c.5 1.3 1.5 2 3 2" /></svg>;
    case "electrical":
      return <svg {...iconProps}><path d="m13.5 2-8 11h5.6l-.6 9 8-11h-5.6l.6-9Z" /></svg>;
    case "cleaning":
      return <svg {...iconProps}><path d="M12 3.5c.5 3.4 2.1 5 5.5 5.5-3.4.5-5 2.1-5.5 5.5C11.5 11.1 9.9 9.5 6.5 9c3.4-.5 5-2.1 5.5-5.5Z" /><path d="M18.5 14.5c.2 1.7 1.1 2.6 2.8 2.8-1.7.3-2.6 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.2 2.5-1.1 2.8-2.8Z" /><path d="M5.5 14c.2 1.2.8 1.8 2 2-1.2.2-1.8.8-2 2-.2-1.2-.8-1.8-2-2 1.2-.2 1.8-.8 2-2Z" /></svg>;
    case "ac":
      return <svg {...iconProps}><path d="M12 2v20M4 6l16 12M20 6 4 18" /><path d="m9.5 4.5 2.5 2.2 2.5-2.2M9.5 19.5l2.5-2.2 2.5 2.2M4.6 9.2l3.2.8.7-3.1M19.4 14.8l-3.2-.8-.7 3.1M19.4 9.2l-3.2.8-.7-3.1M4.6 14.8l3.2-.8.7 3.1" /></svg>;
    case "carpentry":
      return <svg {...iconProps}><path d="m14.5 5.5 4 4M3 21l9.7-9.7M12.4 4.1l2.2-2.1 7.4 7.4-2.1 2.2-2.1-2.1-3.3 3.3-3.3-3.3 3.3-3.3-2.1-2.1Z" /><path d="m3 21 3.3-.8-2.5-2.5L3 21Z" /></svg>;
    case "painting":
      return <svg {...iconProps}><path d="m14.5 3.5 6 6-8.7 8.7-6-6 8.7-8.7Z" /><path d="m8.7 15.1-5.6 5.6M3 17.7l3.3 3.3" /><path d="m15.8 6.8-6 6" /></svg>;
    case "appliance":
      return <svg {...iconProps}><rect x="4" y="2.5" width="16" height="19" rx="2.5" /><path d="M4 7h16" /><circle cx="12" cy="14.3" r="4.2" /><path d="M7.2 4.8h.1M10 4.8h.1" /></svg>;
  }
}

export function TrustIcon({ index }: { index: number }) {
  if (index === 0) {
    return <svg {...iconProps}><path d="M12 3 5.5 5.7v5.6c0 4.2 2.6 7.9 6.5 9.7 3.9-1.8 6.5-5.5 6.5-9.7V5.7L12 3Z" /><path d="m9 12 2 2 4-4" /></svg>;
  }
  if (index === 1) {
    return <svg {...iconProps}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /><path d="M15.8 16.5h3.7" /></svg>;
  }
  if (index === 2) {
    return <svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M7 9h.1M11 9h.1M15 9h.1M7 13h10" /></svg>;
  }
  return <svg {...iconProps}><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M5.5 12H4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6h-.5ZM18.5 12H20a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v-6h.5ZM18 18c-.8 2-2.8 3-6 3" /></svg>;
}

export function StepPreview({ index, step }: { index: number; step: Step }) {
  if (index === 0) {
    return (
      <div className="step-demo step-demo-problem" aria-hidden="true">
        <span className="step-demo-label">{step.stage}</span>
        <div className="step-demo-input"><span>{step.visualPrimary}</span><i>+</i></div>
        <span className="step-demo-result"><i />{step.visualSecondary}</span>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="step-demo step-demo-location" aria-hidden="true">
        <span className="step-map-road step-map-road-one" />
        <span className="step-map-road step-map-road-two" />
        <span className="step-map-pin"><i /></span>
        <span className="step-map-place">{step.visualPrimary}</span>
        <span className="step-demo-result"><i />{step.visualSecondary}</span>
      </div>
    );
  }

  return (
    <div className="step-demo step-demo-offers" aria-hidden="true">
      <span className="step-demo-label">{step.stage}</span>
      <div className="step-offer step-offer-primary"><i>AK</i><b>{step.visualPrimary}</b><em>✓</em></div>
      <div className="step-offer"><i>HS</i><b>Rs 2,800 · 25 min</b><em>✓</em></div>
      <span className="step-demo-result"><i />{step.visualSecondary}</span>
    </div>
  );
}
