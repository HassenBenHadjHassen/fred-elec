import type { Metadata, Viewport } from "next";
import { DM_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { localElectricians } from "./(service-details)/_content/localities";
import FloatingContact from "./_components/FloatingContact";
import ScrollReveal from "./_components/ScrollReveal";
import { SiteFooter } from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import { TopBar } from "./_components/TopBar";
import { siteUrl } from "./_lib/page-metadata";
import { services } from "./services/_lib/catalog";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
      ...[32, 96, 16].map((size) => ({
        url: `/favicon-${size}x${size}.png`,
        sizes: `${size}x${size}`,
        type: "image/png",
      })),
    ],
    apple: [57, 60, 72, 76, 114, 120, 144, 152, 180].map((size) => ({
      url: `/apple-icon-${size}x${size}.png`,
      sizes: `${size}x${size}`,
    })),
  },
  manifest: "/manifest.json",
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-TileImage": "/ms-icon-144x144.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const headerLinks = {
  services: services.map(({ slug, title }) => ({ href: `/${slug}`, label: title })),
  zones: localElectricians.map(({ slug, locality }) => ({
    href: `/${slug}`,
    label: locality.name,
  })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${outfit.variable} ${jakarta.variable} ${dmMono.variable}`}>
      <body className="antialiased">
        <TopBar />
        <SiteHeader links={headerLinks} />
        <FloatingContact />
        {children}
        <SiteFooter />
        <ScrollReveal />
      </body>
    </html>
  );
}
