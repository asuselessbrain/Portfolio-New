import type { Metadata } from "next";
import "./globals.css";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

export const metadata: Metadata = {
  title: {
    default: "Arfan Ahmed | Senior Full-Stack & WordPress Developer",
    template: "%s | Arfan Ahmed"
  },
  description: "Portfolio of Arfan Ahmed, a Senior Full-Stack & WordPress Developer specializing in custom WordPress theme/plugin developments, Next.js, TypeScript, React, Node.js, and high-performance full-stack web applications.",
  keywords: [
    "Arfan Ahmed",
    "Full-Stack Developer",
    "WordPress Developer",
    "Senior Full-Stack Developer",
    "WordPress Custom Themes",
    "Next.js Developer",
    "TypeScript Developer",
    "React Developer",
    "Node.js Developer",
    "Exprovia Full-Stack Developer",
    "Cyberpunk Portfolio"
  ],
  authors: [{ name: "Arfan Ahmed" }],
  creator: "Arfan Ahmed",
  metadataBase: new URL("https://arfan.dev"),
  openGraph: {
    title: "Arfan Ahmed | Senior Full-Stack & WordPress Developer",
    description: "Portfolio of Arfan Ahmed, a Senior Full-Stack & WordPress Developer specializing in Next.js, TypeScript, React, and custom WordPress integrations.",
    url: "https://arfan.dev",
    siteName: "Arfan Ahmed Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arfan Ahmed Cyber Portfolio"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arfan Ahmed | Senior Full-Stack & WordPress Developer",
    description: "Portfolio of Arfan Ahmed, a Senior Full-Stack & WordPress Developer specializing in Next.js, TypeScript, React, and custom WordPress architectures.",
    images: ["/og-image.png"],
    creator: "@arfan_dev"
  },
  alternates: {
    canonical: "/"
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
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" data-scroll-behavior="smooth">
      <body className="bg-[#05050a] text-gray-100 min-h-full flex flex-col font-sans">
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
