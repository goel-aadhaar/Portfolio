import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: "variable", display: "swap" });
const sans = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap", preload: false });

export const metadata: Metadata = {
  title: "Aadhaar Goel — Software Engineer",
  description:
    "Portfolio of Aadhaar Goel, backend and AI engineer: production backend services, an AI test-automation platform, and event-driven systems. B.Tech Data Science & AI, IIT Guwahati.",
  openGraph: {
    title: "Aadhaar Goel — Software Engineer",
    description: "Backend and AI engineer. Selected experience, projects and coding profiles.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f5f4ef", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
