import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | ApnaTask",
  description: "The page you requested does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en-PK" dir="ltr">
      <body>
        <main className="not-found-page">
          <Image src="/brand/apnatask-mark-green.svg" alt="" width={72} height={72} />
          <p className="section-eyebrow">404 · ApnaTask</p>
          <h1>This page is not here.</h1>
          <p>The link may be old, or the page may have moved.</p>
          <Link className="button button-primary" href="/">Return to ApnaTask</Link>
        </main>
      </body>
    </html>
  );
}
