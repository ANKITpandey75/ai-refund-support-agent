import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Refund Support Agent",
  description: "Customer support refund agent with tool reasoning logs"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
