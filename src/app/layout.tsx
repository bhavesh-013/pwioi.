import type { Metadata } from "next";
import "./globals.css";
import { CampusProvider } from "@/components/CampusProvider";
import { Phase2StoreProvider } from "@/components/Phase2StoreProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} — Bengaluru, Noida, Pune & Lucknow`,
    template: `%s | ${SITE_CONFIG.brandShort}`,
  },
  description:
    "Student-powered campus platform uniting PW Institute of Innovation across Bengaluru, Noida, Pune, and Lucknow — academics, events, clubs, and verified outcomes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-campus="all">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <CampusProvider>
          <Phase2StoreProvider>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </Phase2StoreProvider>
        </CampusProvider>
      </body>
    </html>
  );
}
