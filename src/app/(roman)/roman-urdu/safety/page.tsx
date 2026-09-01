import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/content/infoPages";
import { infoMetadata } from "@/lib/site";
const copy = infoPages.roman.safety;
export const metadata: Metadata = infoMetadata(copy.title, copy.description, "/roman-urdu/safety", "roman", Boolean(copy.draft));
export default function Page() { return <InfoPage copy={copy} locale="roman" slug="safety" />; }
