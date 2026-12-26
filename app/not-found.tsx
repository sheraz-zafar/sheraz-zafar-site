import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found | Sheraz Zafar', robots: { index: false } };

export default function NotFound() {
  return <main className="shell py-24">
    <h1 className="text-4xl md:text-6xl">This page doesn’t exist</h1>
    <p className="mt-6">The link may be old. Try the <Link href="/case-studies/" className="text-link underline underline-offset-4">work</Link>, the <Link href="/services/" className="text-link underline underline-offset-4">services</Link>, or the <Link href="/" className="text-link underline underline-offset-4">homepage</Link>.</p>
  </main>;
}
