import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devit NANG | MIS Portfolio",
  description:
    "Personal portfolio of Devit NANG – MIS Student at SETEC Institute, Year 4. Aspiring System Analyst, IT Consultant, Data Analyst, and Database Administrator.",
  keywords: ["MIS", "portfolio", "SETEC", "system analyst", "data analyst", "Cambodia"],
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
    title: "Devit NANG | MIS Portfolio",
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
      <body>{children}</body>
    </html>
  );
}
