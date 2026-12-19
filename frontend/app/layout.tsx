import type { Metadata, Viewport } from "next";
import { Anton, Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/content/data";
import { getSiteUrl } from "@/lib/utils";
import { MotionProvider } from "@/components/MotionProvider";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteContent.meta.title,
    template: `%s | ${siteContent.meta.siteName}`,
  },
  description: siteContent.meta.description,
  keywords: siteContent.meta.keywords,
  authors: [{ name: siteContent.brand.fullName, url: siteUrl }],
  creator: siteContent.brand.fullName,
  openGraph: {
    type: "website",
    locale: siteContent.meta.locale,
    url: siteUrl,
    siteName: siteContent.meta.siteName,
    title: siteContent.meta.title,
    description: siteContent.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.meta.title,
    description: siteContent.meta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteContent.brand.fullName,
    alternateName: siteContent.brand.mark,
    jobTitle: siteContent.brand.role,
    url: siteUrl,
    email: `mailto:${siteContent.brand.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteContent.brand.location,
    },
    sameAs: siteContent.socials
      .filter((s) => s.platform !== "email")
      .map((s) => s.href),
    knowsAbout: siteContent.skills.arsenal.map((item) => item.name),
  };

  return (
    <html
      lang="en"
      className={`${anton.variable} ${syne.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#050505] text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="film-grain" aria-hidden="true" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
