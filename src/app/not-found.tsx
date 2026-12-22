import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/footer";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <main className="page">
        <h1>404. This page doesn&apos;t exist.</h1>
        <p className="lead">The address may be old or mistyped.</p>
        <p>
          <Link href="/" className="btn btn-solid">
            Back to the homepage
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
