import React from "react";
import "./globals.css";

export const metadata = {
  title: "BankX AI - Smart Banking Assistant",
  description: "Your smart assistant for managing money, analyzing statements, and getting insights instantly.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}