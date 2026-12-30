import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CampusProvider } from "@/components/CampusProvider";
import { Phase2StoreProvider } from "@/components/Phase2StoreProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/config/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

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
    <html
      lang="en"
      data-campus="all"
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
    >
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
