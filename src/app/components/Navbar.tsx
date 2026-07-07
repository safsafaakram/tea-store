import { useState } from "react";
import { Menu, X, ShoppingCart, Search } from "lucide-react";
import { toast } from "sonner";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount] = useState(0);

  const links = ["Home", "About", "Shop"];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
      <div className="text-white" style={{ fontFamily: "'Carter One', cursive", fontSize: "1.5rem", letterSpacing: "0.05em" }}>
        TeaLeaf
      </div>

      <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-white/90 hover:text-white transition-colors"
              style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500, fontSize: "0.95rem" }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex items-center gap-4">
        <button className="text-white/80 hover:text-white transition-colors">
          <Search size={18} />
        </button>
        <button onClick={() => toast("This is only a portfolio site")} className="relative text-white/80 hover:text-white transition-colors">
          <ShoppingCart size={18} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#2d4a3e] py-4 px-8 flex flex-col gap-4 md:hidden">
          {links.map((link) => (
            <a key={link} href="#" className="text-white/90 hover:text-white" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
