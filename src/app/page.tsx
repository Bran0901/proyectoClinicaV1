import Header from "@/components/layout/header";
import HeroImage from "@/components/sections/hero-image";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Features from "@/components/sections/features";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="text-white min-h-screen">
      <Header />
      <HeroImage />
      <Hero />
      <Features />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}