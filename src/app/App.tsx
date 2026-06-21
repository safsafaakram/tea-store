import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TeaOfMonth } from "./components/TeaOfMonth";
import { FeaturedCollections } from "./components/FeaturedCollections";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { WaveDivider } from "./components/WaveDivider";

export default function App() {
  return (
    <div className="min-h-screen w-full" style={{ fontFamily: "'Carlito', sans-serif" }}>
      <Navbar />

      {/* ── Hero (dark teal image overlay) ── */}
      <Hero />

      {/* Wave: hero → tea-of-month (white) */}
      <WaveDivider fill="#ffffff" />

      {/* ── Tea of the Month (white left / #2d4a3e right) ── */}
      <TeaOfMonth />

      {/* Wave: tea-of-month → featured collections (#f7f5f0) */}
      <WaveDivider fill="#f7f5f0" mirrorX />

      {/* ── Featured Tea Collections (#f7f5f0) ── */}
      <FeaturedCollections />

      {/* Wave: featured collections → newsletter (#2d4a3e) */}
      <WaveDivider fill="#2d4a3e" />

      {/* ── Newsletter (#2d4a3e) ── */}
      <Newsletter />

      {/* Wave: newsletter → footer (#1a2e28) */}
      <WaveDivider fill="#1a2e28" mirrorX />

      {/* ── Footer (#1a2e28) ── */}
      <Footer />
    </div>
  );
}
