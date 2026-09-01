import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/content/infoPages";
import { infoMetadata } from "@/lib/site";
const copy = infoPages.roman.privacy;
export const metadata: Metadata = infoMetadata(copy.title, copy.description, "/roman-urdu/privacy", "roman", Boolean(copy.draft));
export default function Page() { return <InfoPage copy={copy} locale="roman" slug="privacy" />; }
