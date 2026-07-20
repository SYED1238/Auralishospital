import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Auralis Health — Next-Gen Hospital Operating System",
  description:
    "A premium healthcare operating platform with intelligent dashboards, AI-powered diagnostics, and cinematic patient experiences. The future of hospital management.",
  keywords: [
    "hospital management",
    "healthcare OS",
    "medical dashboard",
    "AI diagnostics",
    "patient management",
    "telemedicine",
  ],
  openGraph: {
    title: "Auralis Health — Next-Gen Hospital Operating System",
    description:
      "The future of healthcare management. Premium AI-powered hospital operating system.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body
        className="min-h-screen"
        style={{
          fontFamily: "var(--font-inter), -apple-system, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
