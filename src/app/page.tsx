import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Engineering } from "@/components/Engineering";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Sponsors } from "@/components/Sponsors";
import { Sponsorship } from "@/components/Sponsorship";
import { Team } from "@/components/Team";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Achievements />
        <Engineering />
        <Sponsors />
        <Sponsorship />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
