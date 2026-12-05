import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Journey from "@/components/Journey";
import Expertise from "@/components/Expertise";
import Process from "@/components/Process";
import Cases from "@/components/Cases";
import Careers from "@/components/Careers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ClanLife } from "@/components/Photos";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Clients />
        <Services />
        <ClanLife />
        <Journey />
        <Expertise />
        <Process />
        <Cases />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
