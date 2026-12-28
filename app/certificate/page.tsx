import type { Metadata } from "next";
import { AnimatedNavFramer } from "@/components/animated-nav-framer";
import CertificateViewer from "@/components/CertificateViewer";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Certificate | Devit NANG",
  description: "Certificate of Foundation Year Course 2023-2024 — Devit NANG.",
};

export default function CertificatePage() {
  return (
    <>
      <AnimatedNavFramer />
      <main>
        <CertificateViewer />
      </main>
      <Footer />
    </>
  );
}
