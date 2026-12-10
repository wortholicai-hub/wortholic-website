import { DM_Sans, JetBrains_Mono } from "next/font/google";
import type { Metadata, Viewport } from "next";
import SiteShell from "@/components/Layout/SiteShell";
import JsonLd from "@/components/StructuredData/JsonLd";
import GoogleAnalytics from "@/components/Analytics/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { absoluteUrl, siteConfig } from "@/lib/site";
import "../styles/index.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  category: "technology",
  // Set NEXT_PUBLIC_GSC_VERIFICATION in Vercel to verify Search Console.
  // Bing Webmaster Tools can import the property once GSC is verified.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: absoluteUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [absoluteUrl(siteConfig.ogImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E9F9F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        // Wortholic.png was removed; pointing at it produced a 404 in the
        // Organization schema. Google prefers a raster logo here — swapping in
        // a 512x512 PNG export of the mark would be a small improvement.
        logo: absoluteUrl("/images/logo/wortholic-mark.svg"),
        email: siteConfig.email,
        description: siteConfig.description,
        sameAs: siteConfig.socialLinks,
        // knowsAbout gives answer engines an explicit topical fingerprint
        knowsAbout: [...siteConfig.serviceAreas],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: siteConfig.email,
            url: absoluteUrl("/contact"),
            availableLanguage: ["English"],
            areaServed: ["US", "GB", "CA", "AU", "AE", "DE", "NL"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": absoluteUrl("/#professional-service"),
        name: siteConfig.name,
        url: siteConfig.url,
        image: absoluteUrl(siteConfig.ogImage),
        description: siteConfig.description,
        parentOrganization: { "@id": absoluteUrl("/#organization") },
        areaServed: [
          "United States",
          "United Kingdom",
          "Canada",
          "Australia",
          "Worldwide",
        ].map((name) => ({ "@type": "Country", name })),
        serviceType: [...siteConfig.serviceAreas],
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: siteConfig.name,
        url: siteConfig.url,
        publisher: {
          "@id": absoluteUrl("/#organization"),
        },
      },
    ],
  };

  return (
    <html suppressHydrationWarning lang="en" className={`${dmSans.variable} ${jetBrainsMono.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <meta name="cf-2fa-verify" content="ca1f0382d7cba52" />
        {/* ChatGPT business profile verification */}
        <meta
          name="business-profile-verification"
          content="N1amK3bEG10aP3eZEpElmo5rUKqAEy2DmCKgj6PZMkQ"
        />
        <JsonLd data={organizationSchema} />
      </head>

      <body suppressHydrationWarning className="bg-white font-sans text-gray-400 antialiased">
        <SiteShell>{children}</SiteShell>
        <GoogleAnalytics />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
