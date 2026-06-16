import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Why from "@/components/Why";
import Roles from "@/components/Roles";
import HowItWorks from "@/components/HowItWorks";
import Hours from "@/components/Hours";
import Values from "@/components/Values";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Why />
      <Roles />
      <HowItWorks />
      <Hours />
      <Values />
      <Faq />
      <FinalCTA />
      <Footer />
    </main>
  );
}
