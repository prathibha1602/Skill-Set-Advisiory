import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skillset Advisory | Business. Simplified.",
  description:
    "Professional business, taxation, compliance and advisory services for individuals and businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}