import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { DotField } from "@/components/dot-field";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL(
    "https://portfolio.nijeshshrestha.com.np"
  ),

  title: {
    default: "Nijesh Shrestha | Software Engineer",
    template: "%s | Nijesh Shrestha",
  },

  description:
    "Software engineer building full-stack applications, AI-powered systems, and secure DevOps platforms. Explore my projects and technical work.",

  keywords: [
    "Nijesh Shrestha",
    "Software Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "AI Engineering",
    "DevSecOps",
    "Nepal",
  ],

  authors: [
    { name: "Nijesh Shrestha" },
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Nijesh Shrestha | Software Engineer",
    description:
      "Building full-stack applications, AI systems, and secure software infrastructure.",
    url: "https://portfolio.nijeshshrestha.com.np",
    siteName: "Nijesh Shrestha Portfolio",
    type: "website",
    images: ["/og-image.png"],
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <Navbar />
        <DotField />
        <main>{children}</main>
      </body>
    </html>
  );
}
