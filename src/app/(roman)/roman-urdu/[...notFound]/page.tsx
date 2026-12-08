import { notFound } from "next/navigation";

// The static host uses this emitted route as the Roman Urdu 404 response.
export function generateStaticParams() {
  return [{ notFound: ["unknown-route"] }];
}

export default function RomanCatchAll() {
  notFound();
}
