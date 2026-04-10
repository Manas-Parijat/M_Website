import { Navbar } from "@/src/components/Navbar";
import { Hero } from "@/src/components/Hero";
import { Services } from "@/src/components/Services";
import { CaseStudies } from "@/src/components/CaseStudies";
import { About } from "@/src/components/About";
import { Contact } from "@/src/components/Contact";
import { Footer } from "@/src/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <CaseStudies />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
