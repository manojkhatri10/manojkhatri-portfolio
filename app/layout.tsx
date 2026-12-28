
import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manoj Khatri | Software Engineering, Data & AI/ML",
  description:
    "Computer Science graduate and incoming master's student at The University of Akron. Explore my software engineering projects, technical skills, research interests, and professional experience.",
  keywords: [
    "Manoj Khatri",
    "Software Engineering",
    "Computer Science",
    "Data Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "University of Akron",
    "Portfolio",
  ],
  authors: [{ name: "Manoj Khatri" }],
  creator: "Manoj Khatri",
  openGraph: {
    title: "Manoj Khatri | Developer Portfolio",
    description:
      "Explore my projects, technical skills, education, and professional experience in software engineering, data, and AI/ML.",
    type: "website",
    locale: "en_US",
    siteName: "Manoj Khatri Portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <div className="noise-overlay" aria-hidden="true" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
