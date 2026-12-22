import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { ContactHero, ContactOptions, Offices } from "@/components/ContactInfo";

export const metadata: Metadata = pageMeta({
  title: "Contact | Codeclan",
  description: "Neem contact op met Codeclan in Den Bosch of Groningen. Mail ons of vul het contactformulier in.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <ContactHero />
        <ContactOptions />
        <Contact />
        <Offices />
      </main>
      <Footer />
    </>
  );
}
