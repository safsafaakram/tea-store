import { toast } from "sonner";
import { ImageWithFallback } from "./ui/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1583508923938-49cfb9b613d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx0ZWElMjBjdXAlMjB0ZWFwb3QlMjBjb3p5fGVufDF8fHx8MTc4MTk4MjA0Mnww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Cozy tea cup"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#2d4a3e]/60" />

      {/* Content */}
      <div className="relative z-10 px-8 md:px-16 max-w-2xl">
        <h1
          className="text-white mb-6"
          style={{
            fontFamily: "'Jua', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            lineHeight: 1.15,
            fontWeight: 400,
          }}
        >
          your favorite<br />cup of tea
        </h1>
        <p
          className="text-white/80 mb-8 max-w-md"
          style={{ fontFamily: "'Quicksand', sans-serif", fontSize: "1.05rem", fontWeight: 400 }}
        >
          Discover our handpicked selection of premium teas from around the world, crafted for every moment.
        </p>
        <a
          href="#shop"
          onClick={(e) => { e.preventDefault(); toast("This is only a portfolio site"); }}
          className="inline-block px-8 py-3 rounded-full text-white transition-all hover:brightness-110 active:scale-95"
          style={{
            fontFamily: "'Quicksand', sans-serif",
            fontWeight: 600,
            background: "#4a7c6a",
            fontSize: "0.95rem",
          }}
        >
          Shop Now
        </a>
      </div>
    </section>
  );
}
