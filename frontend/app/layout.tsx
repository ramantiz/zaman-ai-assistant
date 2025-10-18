import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zaman AI Assistant - Islamic Banking Made Simple",
  description:
    "AI-powered Islamic banking app that helps you plan goals, analyze expenses, and get Sharia-compliant financial recommendations.",
  keywords: [
    "Islamic banking",
    "Sharia compliant",
    "AI assistant",
    "financial planning",
    "halal finance",
  ],
  authors: [{ name: "Zaman AI Team" }],
  openGraph: {
    title: "Zaman AI Assistant",
    description: "AI-powered Islamic banking app for modern Muslims",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main className="container mx-auto px-4 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
