import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import AskShaunProvider from "@/components/AskShaunProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shaundataanalytics.github.io"),
  title: "Shaun Lin | Data & Analytics Engineer · Applied AI Systems",
  description:
    "Portfolio of Shaun Lin: 0->1 Cloud Data Warehouses (Snowflake, BigQuery, dbt, Kimball Star Schema), CI/CD Data Quality, and GDG Cloud Boston 2nd-Place AI Incident Triage.",
  openGraph: {
    title: "Shaun Lin | Data & Analytics Engineer · Applied AI Systems",
    description:
      "5+ yrs DE/AE · MS Analytics (Georgia Tech) · 0->1 BigQuery & dbt Kimball Warehouses · GDG Cloud Boston 2nd Place (SentinelDesk AI).",
    url: "https://shaundataanalytics.github.io/",
    siteName: "Shaun Lin Portfolio",
    images: [
      {
        url: "/images/og-card.png",
        width: 1200,
        height: 630,
        alt: "Shaun Lin, Data & Analytics Engineer, Applied AI Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaun Lin | Data & Analytics Engineer · Applied AI Systems",
    description:
      "0->1 Cloud Data Warehouses (Snowflake, BigQuery, dbt, Kimball) & Citation-Gated AI Incident Triage.",
    images: ["/images/og-card.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>
          <AskShaunProvider>{children}</AskShaunProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
