import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/content/infoPages";
import { infoMetadata } from "@/lib/site";
const copy = infoPages.en.support;
export const metadata: Metadata = infoMetadata(copy.title, copy.description, "/support", "en", Boolean(copy.draft));
export default function Page() { return <InfoPage copy={copy} locale="en" slug="support" />; }
