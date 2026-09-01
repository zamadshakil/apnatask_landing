import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/content/infoPages";
import { infoMetadata } from "@/lib/site";
const copy = infoPages.en.safety;
export const metadata: Metadata = infoMetadata(copy.title, copy.description, "/safety", "en", Boolean(copy.draft));
export default function Page() { return <InfoPage copy={copy} locale="en" slug="safety" />; }
