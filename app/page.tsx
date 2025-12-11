import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InstructionGallery from "./components/InstructionGallery";
import VideoSection from "./components/VideoSection";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <div className="pt-16">
        <Hero />
        <InstructionGallery />
        <VideoSection />
        <Footer />
      </div>
    </main>
  );
}
