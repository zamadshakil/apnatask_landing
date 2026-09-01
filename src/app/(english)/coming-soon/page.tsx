import { ComingSoonPage } from "@/components/ComingSoonPage";
import { infoMetadata } from "@/lib/site";

export const metadata = infoMetadata(
  "App beta coming soon",
  "ApnaTask customer and provider access is being prepared for a verified public beta.",
  "/coming-soon",
  "en",
  true,
);

export default function Page() {
  return <ComingSoonPage locale="en" />;
}
