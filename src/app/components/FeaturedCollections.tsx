import { useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "./ui/ImageWithFallback";

const TEAS = [
  {
    id: 1,
    name: "Classic Earl Grey",
    category: "Black Tea",
    price: "1,500 DA",
    description: "Bergamot-infused black tea with a bold, citrusy aroma.",
    img: "https://images.unsplash.com/photo-1546648596-d8318bfcf491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWElMjBiYWclMjB3aGl0ZSUyMGJhY2tncm91bmQlMjBwcm9kdWN0fGVufDF8fHx8MTc4MTk4MjA0OHww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 2,
    name: "Jasmine Green",
    category: "Green Tea",
    price: "1,700 DA",
    description: "Delicately scented green tea with fresh jasmine blossoms.",
    img: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxncmVlbiUyMHRlYSUyMGhlcmJzJTIwaGVyYmFsfGVufDF8fHx8MTc4MTk4MjA0OHww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 3,
    name: "Chamomile Dream",
    category: "Herbal",
    price: "1,300 DA",
    description: "Soothing herbal blend perfect for evenings and relaxation.",
    img: "https://images.unsplash.com/photo-1664344589345-a60139995adc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHx0ZWElMjBjdXAlMjB0ZWFwb3QlMjBjb3p5fGVufDF8fHx8MTc4MTk4MjA0Mnww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 4,
    name: "Peppermint Frost",
    category: "Herbal",
    price: "1,200 DA",
    description: "Refreshing peppermint with a cool, invigorating finish.",
    img: "https://images.unsplash.com/photo-1583508923938-49cfb9b613d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx0ZWElMjBjdXAlMjB0ZWFwb3QlMjBjb3p5fGVufDF8fHx8MTc4MTk4MjA0Mnww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 5,
    name: "Darjeeling First Flush",
    category: "Black Tea",
    price: "2,300 DA",
    description: "The champagne of teas, light, floral, and prized worldwide.",
    img: "https://images.unsplash.com/photo-1701520839071-55bdfe64c5ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxncmVlbiUyMHRlYSUyMGhlcmJzJTIwaGVyYmFsfGVufDF8fHx8MTc4MTk4MjA0OHww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 6,
    name: "Silver Needle White",
    category: "White Tea",
    price: "2,700 DA",
    description: "Rare hand-picked white tea with a delicate, honey-like sweetness.",
    img: "https://images.unsplash.com/photo-1522520605515-22f0c506c369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx0ZWElMjBjdXAlMjB0ZWFwb3QlMjBjb3p5fGVufDF8fHx8MTc4MTk4MjA0Mnww&ixlib=rb-4.1.0&q=80&w=400",
  },
];

const VISIBLE = 3;

export function FeaturedCollections() {
  const [start, setStart] = useState(0);
  const [mobileStart, setMobileStart] = useState(0);
  const MOBILE_VISIBLE = 1;

  const prev = () => setStart((s) => Math.max(0, s - 1));
  const next = () => setStart((s) => Math.min(TEAS.length - VISIBLE, s + 1));
  const mobilePrev = () => setMobileStart((s) => Math.max(0, s - 1));
  const mobileNext = () => setMobileStart((s) => Math.min(TEAS.length - MOBILE_VISIBLE, s + 1));

  const visible = TEAS.slice(start, start + VISIBLE);
  const mobileVisible = TEAS.slice(mobileStart, mobileStart + MOBILE_VISIBLE);

  return (
    <section id="shop" className="w-full py-20 px-8 md:px-16" style={{ background: "#f7f5f0" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-4">
          <p
            className="uppercase tracking-widest"
            style={{ fontFamily: "'Quicksand', sans-serif", color: "#4a7c6a", fontSize: "0.75rem", fontWeight: 600 }}
          >
            shop our selection
          </p>
        </div>
        <h2
          className="text-center mb-3"
          style={{ fontFamily: "'Carter One', cursive", color: "#2d4a3e", fontWeight: 400, fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
        >
          Featured Tea Collections
        </h2>
        <p
          className="text-center mb-12 max-w-xl mx-auto"
          style={{ fontFamily: "'Carlito', sans-serif", color: "#6b7f79", fontSize: "1rem", lineHeight: 1.6 }}
        >
          Explore our curated teas sourced from the finest estates across Asia, India, and beyond.
        </p>

        {/* Desktop grid */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-3 gap-6">
            {visible.map((tea) => (
              <TeaCard key={tea.id} tea={tea} />
            ))}
          </div>
          {/* Arrows */}
          <button
            onClick={prev}
            disabled={start === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
            style={{ background: "#2d4a3e", color: "white" }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            disabled={start >= TEAS.length - VISIBLE}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
            style={{ background: "#2d4a3e", color: "white" }}
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: TEAS.length - VISIBLE + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStart(i)}
                className="w-2 h-2 rounded-full transition-all"
                style={{ background: i === start ? "#2d4a3e" : "#c4d4cf" }}
              />
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="md:hidden relative">
          {mobileVisible.map((tea) => (
            <div key={tea.id} className="max-w-xs mx-auto">
              <TeaCard tea={tea} />
            </div>
          ))}
          <button
            onClick={mobilePrev}
            disabled={mobileStart === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
            style={{ background: "#2d4a3e", color: "white" }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={mobileNext}
            disabled={mobileStart >= TEAS.length - MOBILE_VISIBLE}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
            style={{ background: "#2d4a3e", color: "white" }}
          >
            <ChevronRight size={18} />
          </button>
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: TEAS.length }).map((_, i) => (
              <button
                key={i}
                onClick={() => setMobileStart(i)}
                className="w-2 h-2 rounded-full transition-all"
                style={{ background: i === mobileStart ? "#2d4a3e" : "#c4d4cf" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TeaCard({ tea }: { tea: (typeof TEAS)[0] }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    toast("This is only a portfolio site");
  };

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow group"
      style={{ background: "white" }}
    >
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <ImageWithFallback
          src={tea.img}
          alt={tea.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-white"
          style={{ background: "#4a7c6a", fontFamily: "'Quicksand', sans-serif", fontSize: "0.7rem", fontWeight: 600 }}
        >
          {tea.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3
          className="mb-1"
          style={{ fontFamily: "'Quicksand', sans-serif", color: "#2d4a3e", fontWeight: 700, fontSize: "1.05rem" }}
        >
          {tea.name}
        </h3>
        <p
          className="mb-4 flex-1"
          style={{ fontFamily: "'Carlito', sans-serif", color: "#7a8f8a", fontSize: "0.875rem", lineHeight: 1.6 }}
        >
          {tea.description}
        </p>
        <div className="flex items-center justify-between">
          <span
            style={{ fontFamily: "'Carlito', sans-serif", color: "#2d4a3e", fontWeight: 700, fontSize: "1.1rem" }}
          >
            {tea.price}
          </span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-full transition-all active:scale-95"
            style={{
              background: added ? "#4a7c6a" : "#2d4a3e",
              color: "white",
              fontFamily: "'Quicksand', sans-serif",
              fontWeight: 600,
              fontSize: "0.8rem",
            }}
          >
            <ShoppingCart size={14} />
            {added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
