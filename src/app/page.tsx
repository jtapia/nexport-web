import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";

const HowItWorks = dynamic(() => import("@/components/HowItWorks"));
const Showcase = dynamic(() => import("@/components/Showcase"));
const Why = dynamic(() => import("@/components/Why"));
const Features = dynamic(() => import("@/components/Features"));
const Privacy = dynamic(() => import("@/components/Privacy"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Download = dynamic(() => import("@/components/Download"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Showcase />
        <Why />
        <Features />
        <Privacy />
        <Pricing />
        <FAQ />
        <Download />
      </main>
      <Footer />
    </>
  );
}
