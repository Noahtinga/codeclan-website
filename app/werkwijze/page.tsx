import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Journey from "@/components/Journey";
import Process from "@/components/Process";
import Clients from "@/components/Clients";
import { LearningPhotos } from "@/components/Photos";
import { WerkwijzeHero, Principles, Expectations } from "@/components/WerkwijzeIntro";

export const metadata: Metadata = pageMeta({
  title: "Werkwijze | Codeclan",
  description:
    "Zo werkt Codeclan: persoonlijk, met korte lijnen en vakmensen in vaste dienst. Van detachering en Team as a Service tot software bouwen en beheren.",
  path: "/werkwijze",
});

export default function WerkwijzePage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <WerkwijzeHero />
        <Principles />
        <LearningPhotos />
        <Journey />
        <Process />
        <Clients />
        <Expectations />
      </main>
      <Footer />
    </>
  );
}
