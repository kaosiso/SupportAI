import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Statistics from "../components/Statistics";
import CTA from "../components/CTA";
import Comparison from "@/components/Comparisions";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Comparison/>
      <Statistics />
      <CTA />
      <Footer/>
    </>
  );
}