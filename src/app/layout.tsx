import type { Metadata, Viewport } from "next";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { Playfair_Display, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import LazyMediaObserver from "@/components/LazyMediaObserver";

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], display: "swap", style: ["normal", "italic"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  themeColor: "#16323C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} | Boutique villas & holiday homes in Goa`,
  },
  description: SITE_DESCRIPTION,
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, email: false, address: false },
  category: "travel",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body suppressHydrationWarning className={`${playfair.variable} ${bricolage.variable} antialiased`}>
        <LazyMediaObserver />
        {children}
      </body>
    </html>
  );
}
