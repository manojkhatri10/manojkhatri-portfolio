
import type { Metadata } from "next";

import ThemeProvider from "@/components/ThemeProvider";
import { siteConfig } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: "%s | Manoj Khatri",
  },

  description: siteConfig.description,

  applicationName: "Manoj Khatri Portfolio",

  keywords: [...siteConfig.keywords],

  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.url,
    },
  ],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  category: "Technology",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: "Manoj Khatri Portfolio",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Manoj Khatri Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },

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

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,

      name: siteConfig.name,
      url: siteConfig.url,

      image: `${siteConfig.url}${siteConfig.image}`,

      description: siteConfig.description,

      jobTitle: "Computer Science Graduate",

      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: siteConfig.university,
        url: "https://www.uakron.edu/",
      },

      address: {
        "@type": "PostalAddress",
        addressLocality: "Akron",
        addressRegion: "Ohio",
        addressCountry: "US",
      },

      sameAs: [
        siteConfig.github,
        siteConfig.linkedin,
      ],

      knowsAbout: [
        "Computer Science",
        "Software Engineering",
        "Full Stack Development",
        "Data Engineering",
        "Computer Vision",
        "Artificial Intelligence",
        "Applied Mathematics",
        "Web Development",
      ],
    },

    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,

      name: "Manoj Khatri Portfolio",
      url: siteConfig.url,
      description: siteConfig.description,

      inLanguage: "en-US",

      author: {
        "@id": `${siteConfig.url}/#person`,
      },
    },

    {
      "@type": "ProfilePage",
      "@id": `${siteConfig.url}/#profile`,

      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,

      mainEntity: {
        "@id": `${siteConfig.url}/#person`,
      },

      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              structuredData
            ).replace(/</g, "\\u003c"),
          }}
        />

        <ThemeProvider>
          <div
            className="noise-overlay"
            aria-hidden="true"
          />

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
