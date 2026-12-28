import type { Metadata, Viewport } from "next";
import QuickContactWidget from "@/components/QuickContactWidget";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Devit NANG | Portfolio",
  description:
    "Personal portfolio of Devit NANG – MIS Student at SETEC Institute, Year 4. Aspiring System Analyst, IT Consultant, and Database Administrator.",
  keywords: ["MIS", "portfolio", "SETEC", "system analyst", "Cambodia"],
  icons: {
    icon: [
      { url: "/D.ico" },
      { url: "/favicon.ico" },
      { url: "/D.png", type: "image/png" },
    ],
    shortcut: "/D.ico",
    apple: "/D.png",
  },
  openGraph: {
    title: "Devit NANG | Portfolio",
    description: "MIS Student at SETEC Institute – Year 4, Semester 1",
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
      <body>
        {children}
        <QuickContactWidget />
      </body>
    </html>
  );
}
