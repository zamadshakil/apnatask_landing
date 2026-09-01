import { ComingSoonPage } from "@/components/ComingSoonPage";
import { infoMetadata } from "@/lib/site";

export const metadata = infoMetadata(
  "App beta jald aa raha hai",
  "ApnaTask customer aur provider access verified public beta ke liye tayyar ho raha hai.",
  "/roman-urdu/coming-soon",
  "roman",
  true,
);

export default function Page() {
  return <ComingSoonPage locale="roman" />;
}
