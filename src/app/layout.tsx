import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import { Menu, Search } from "lucide-react";
import Consent from "@/components/Consent";
import { categories, URL_ } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(URL_),
  title: { default: "The Unknown", template: "%s | The Unknown" },
  description:
    "A digital magazine of mysteries, hidden history and unanswered questions.",
  openGraph: { siteName: "The Unknown", type: "website" },
  twitter: { card: "summary" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const links = Object.entries(categories).map(([s, n]) => (
    <Link key={s} href={`/${s}`}>
      {n}
    </Link>
  ));
  return (
    <html lang="en">
      <body>
        <Script src="https://quge5.com/88/tag.min.js" data-zone="326705" async data-cfasync="false" strategy="afterInteractive" />
        <header className="border-b border-line">
          <nav className="wrap flex items-center justify-between py-5">
            <Link href="/" className="font-serif text-2xl tracking-widest">
              THE UNKNOWN
            </Link>
            <div className="flex gap-5">
              <Link href="/search" aria-label="Search">
                <Search />
              </Link>
              <details className="relative">
                <summary
                  aria-label="Categories menu"
                  className="list-none cursor-pointer"
                >
                  <Menu />
                </summary>
                <div className="absolute right-0 z-40 flex w-52 flex-col gap-3 border border-line bg-card p-4">
                  {links}
                </div>
              </details>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-20 border-t border-line bg-alt pt-10">
          <nav className="wrap flex flex-wrap gap-5 pb-4">
            {[
              "about-us",
              "contact",
              "privacy-policy",
              "cookie-policy",
              "terms-and-conditions",
            ].map((p) => (
              <Link key={p} href={`/${p}`} className="capitalize">
                {p.replace(/-/g, " ")}
              </Link>
            ))}
          </nav>
          <p className="wrap pb-4 text-sm text-mute">
            © {new Date().getFullYear()} The Unknown. Hypotheses and speculation
            are labelled as such and are not established fact.
          </p>
          <Consent />
        </footer>
      </body>
    </html>
  );
}