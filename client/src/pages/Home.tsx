import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Membership } from "@/components/sections/Membership";
import { Events } from "@/components/sections/Events";
import { Execom } from "@/components/sections/Execom";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="bg-[#011025] min-h-screen text-white selection:bg-[#5482B4] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Membership />
        <Events />
        <Execom />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
