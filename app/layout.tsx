import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { localElectricians } from "./(service-details)/_content/localities";
import { FloatingCall } from "./_components/FloatingCall";
import ScrollReveal from "./_components/ScrollReveal";
import { SiteFooter } from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import { TopBar } from "./_components/TopBar";
import { siteUrl } from "./_lib/page-metadata";
import { services } from "./services/_lib/catalog";
import "./globals.css";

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
  services: [
    { href: "/services", label: "Tous les services" },
    ...services.map(({ slug, title }) => ({ href: `/${slug}`, label: title })),
  ],
  zones: localElectricians.map(({ slug, locality }) => ({
    href: `/${slug}`,
    label: locality.name,
  })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- The root App Router layout shares this stylesheet across routes. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
          precedence="fonts"
        />
      </head>
      <body className="antialiased">
        <TopBar />
        <SiteHeader links={headerLinks} />
        {children}
        <SiteFooter />
        <FloatingCall />
        <ScrollReveal />
      </body>
    </html>
  );
}
