import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>This page has drifted away</h1>
      <p>Return to Ki Of Harmony for Reiki, yoga and connection.</p>
      <Link className="button button-dark" href="/" prefetch={false}>
        Back home
      </Link>
    </main>
  );
}
