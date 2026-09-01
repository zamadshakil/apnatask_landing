import type { Metadata, Viewport } from "next";
import { homeMetadata } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = homeMetadata("roman");
export const viewport: Viewport = { themeColor: "#075B55", colorScheme: "light" };

export default function RomanLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ur-Latn-PK" dir="ltr"><body>{children}</body></html>;
}
