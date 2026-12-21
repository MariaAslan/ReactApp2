import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maria Aslan | Developer Portfolio",
  description:
    "Maria Aslan's portfolio of web development projects and software testing skills.",
};

// The shared layout wraps every page without duplicating navigation.
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        <header className="site-header">
          <nav className="navigation container" aria-label="Main navigation">
            <Link href="/" className="brand">
              Maria Aslan<span>.</span>
            </Link>

            <ul className="nav-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {children}

        <footer className="site-footer">
          <div className="container footer-content">
            <p>Maria Aslan · Development & Testing</p>
            <p>Built with Next.js, React and TypeScript.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}