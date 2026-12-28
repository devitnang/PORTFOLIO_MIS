import { AnimatedNavFramer } from "@/components/animated-nav-framer";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import CertificateViewer from "@/components/CertificateViewer";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AnimatedNavFramer />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CertificateViewer embedded />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
