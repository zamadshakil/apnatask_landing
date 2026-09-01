import { MarketingPage } from "@/components/MarketingPage";
import { marketingContent } from "@/content/marketing";

export default function HomePage() {
  return <MarketingPage copy={marketingContent.en} />;
}
