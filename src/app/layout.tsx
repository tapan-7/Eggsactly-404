import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Eggscape",
  description: "Interactive 404 page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

