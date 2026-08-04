import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "E-Commerce Platform",
    template: "%s | E-Commerce Platform",
  },
  description: "Storefront for the E-Commerce Platform (FSD v2.0).",
};

const navigation = [
  { href: "/products", label: "Shop" },
  { href: "/cart", label: "Cart" },
  { href: "/account", label: "Account" },
  { href: "/admin", label: "Admin" },
] as const;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <Providers>
          <header className="border-b border-gray-200 dark:border-gray-800">
            <nav
              aria-label="Main"
              className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4"
            >
              <Link href="/" className="font-semibold tracking-tight">
                E-Commerce Platform
              </Link>
              <ul className="flex items-center gap-5 text-sm">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
            {children}
          </main>

          <footer className="border-t border-gray-200 px-6 py-6 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
            <div className="mx-auto max-w-5xl">
              Local development build — Stripe test mode only.
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
