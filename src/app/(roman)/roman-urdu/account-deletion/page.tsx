import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/content/infoPages";
import { infoMetadata } from "@/lib/site";
const copy = infoPages.roman["account-deletion"];
export const metadata: Metadata = infoMetadata(copy.title, copy.description, "/roman-urdu/account-deletion", "roman", Boolean(copy.draft));
export default function Page() { return <InfoPage copy={copy} locale="roman" slug="account-deletion" />; }
