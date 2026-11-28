import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import FeaturedBanner from "@/components/FeaturedBanner";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Vision from "@/components/Vision";
import Milestones from "@/components/Milestones";
import Collaborate from "@/components/Collaborate";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-ink text-white">
      {/* Ambient page glows */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(700px 420px at 88% -5%, rgba(255,92,0,0.10), transparent 70%), radial-gradient(700px 480px at -10% 55%, rgba(124,58,237,0.07), transparent 70%)",
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Intro />
        <FeaturedBanner />
        <About />
        <Capabilities />
        <Vision />
        <Milestones />
        <Collaborate />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
