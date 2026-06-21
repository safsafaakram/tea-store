import { ImageWithFallback } from "./figma/ImageWithFallback";

const FEATURES = [
  { icon: "", label: "Organic Sourced" },
  { icon: "", label: "Full Bodied Flavor" },
  { icon: "", label: "Ethically Traded" },
  { icon: "", label: "Free Shipping" },
];

export function TeaOfMonth() {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-[480px]" style={{ background: "#ffffff" }}>
      {/* Left — image */}
      <div className="relative w-full md:w-1/2 min-h-[320px]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1514733670139-4d87a1941d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYSUyMGhlcmJzJTIwaGVyYmFsfGVufDF8fHx8MTc4MTk4MjA0OHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Tieguanyin green tea"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Right — dark panel */}
      <div
        className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-16 py-14"
        style={{ background: "#2d4a3e" }}
      >
        <p
          className="uppercase tracking-widest mb-3"
          style={{ fontFamily: "'Quicksand', sans-serif", color: "#a8c5b8", fontSize: "0.75rem", fontWeight: 600 }}
        >
          tea of the month
        </p>
        <h2
          className="text-white mb-4"
          style={{ fontFamily: "'Carter One', cursive", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
        >
          Tieguanyin
        </h2>
        <p
          className="mb-8"
          style={{ fontFamily: "'Carlito', sans-serif", color: "#c8dcd6", fontSize: "1rem", lineHeight: 1.7 }}
        >
          A premium oolong tea from China's Fujian province. Tieguanyin is prized for its rich orchid aroma, smooth
          creamy texture, and lingering sweetness — perfect for meditative sipping.
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10">
          {FEATURES.map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <span style={{ fontSize: "1.1rem" }}>{icon}</span>
              <span style={{ fontFamily: "'Quicksand', sans-serif", color: "#c8dcd6", fontSize: "0.875rem", fontWeight: 500 }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <span style={{ fontFamily: "'Carlito', sans-serif", color: "white", fontSize: "1.4rem", fontWeight: 700 }}>
            $18.99
          </span>
          <button
            className="px-7 py-2.5 rounded-full text-white transition-all hover:brightness-110 active:scale-95"
            style={{ background: "#4a7c6a", fontFamily: "'Quicksand', sans-serif", fontWeight: 600, fontSize: "0.9rem" }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
