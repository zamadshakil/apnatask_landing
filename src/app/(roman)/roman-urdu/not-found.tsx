import Image from "next/image";
import Link from "next/link";

export default function RomanNotFound() {
  return (
    <main className="not-found-page">
      <Image src="/brand/apnatask-mark-green.svg" alt="" width={72} height={72} />
      <p className="section-eyebrow">404 · ApnaTask</p>
      <h1>Yeh page nahi mila.</h1>
      <p>Link purana ho sakta hai ya page doosri jagah move ho gaya hai.</p>
      <Link className="button button-primary" href="/roman-urdu">ApnaTask par wapas</Link>
    </main>
  );
}
