import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TeaOfMonth } from "./components/TeaOfMonth";
import { FeaturedCollections } from "./components/FeaturedCollections";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { WaveDivider } from "./components/WaveDivider";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen w-full" style={{ fontFamily: "'Carlito', sans-serif" }}>
      <Toaster />
      <Navbar />

      <Hero />
      <WaveDivider fill="#ffffff" />
      <TeaOfMonth />
      <WaveDivider fill="#f7f5f0" mirrorX />
      <FeaturedCollections />
      <WaveDivider fill="#2d4a3e" />
      <Newsletter />
      <WaveDivider fill="#1a2e28" mirrorX />
      <Footer />
    </div>
  );
}
