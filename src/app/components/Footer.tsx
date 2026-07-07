import { toast } from "sonner";
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

const FOOTER_LINKS = {
  Shop: ["Green Tea", "Black Tea", "Herbal Tea", "Oolong Tea", "White Tea", "Gift Sets"],
  Company: ["About Us", "Our Story", "Sustainability", "Careers", "Press"],
  Support: ["FAQ", "Shipping & Returns", "Track Order", "Contact Us", "Privacy Policy"],
};

export function Footer() {
  return (
    <footer style={{ background: "#1a2e28" }} className="w-full">
      <div className="max-w-6xl mx-auto px-8 md:px-16 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div
              className="text-white mb-4"
              style={{ fontFamily: "'Carter One', cursive", fontSize: "1.6rem" }}
            >
              TeaLeaf
            </div>
            <p
              className="mb-6"
              style={{ fontFamily: "'Carlito', sans-serif", color: "#a8c5b8", fontSize: "0.9rem", lineHeight: 1.7 }}
            >
              Premium teas sourced ethically from the world's finest tea gardens, delivered to your door.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => { e.preventDefault(); toast("This is only a portfolio site"); }}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-[#4a7c6a]"
                  style={{ background: "#2d4a3e", color: "#a8c5b8" }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4
                className="mb-4 text-white"
                style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700, fontSize: "0.9rem" }}
              >
                {title}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); toast("This is only a portfolio site"); }}
                      className="transition-colors hover:text-white"
                      style={{ fontFamily: "'Carlito', sans-serif", color: "#8aaba3", fontSize: "0.875rem" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            style={{ fontFamily: "'Carlito', sans-serif", color: "#6b8880", fontSize: "0.8rem" }}
          >
            © 2026 TeaLeaf. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Terms of Service", "Privacy Policy", "Cookie Settings"].map((item) => (
              <a
                key={item}
                href="#"
                onClick={(e) => { e.preventDefault(); toast("This is only a portfolio site"); }}
                className="hover:text-white transition-colors"
                style={{ fontFamily: "'Carlito', sans-serif", color: "#6b8880", fontSize: "0.8rem" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
