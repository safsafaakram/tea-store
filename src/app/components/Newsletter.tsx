import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section
      className="w-full py-16 px-8 md:px-16 text-center"
      style={{ background: "#2d4a3e" }}
    >
      <p
        className="uppercase tracking-widest mb-3"
        style={{ fontFamily: "'Quicksand', sans-serif", color: "#a8c5b8", fontSize: "0.75rem", fontWeight: 600 }}
      >
        stay in the loop
      </p>
      <h2
        className="mb-3 text-white"
        style={{ fontFamily: "'Carter One', cursive", fontWeight: 400, fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
      >
        Join Our Tea Community
      </h2>
      <p
        className="mb-8 max-w-lg mx-auto"
        style={{ fontFamily: "'Carlito', sans-serif", color: "#c8dcd6", fontSize: "1rem", lineHeight: 1.6 }}
      >
        Subscribe for exclusive offers, new arrivals, and brewing tips delivered to your inbox.
      </p>

      {submitted ? (
        <p style={{ fontFamily: "'Quicksand', sans-serif", color: "#a8c5b8", fontWeight: 600 }}>
          Thank you! You're on the list. 🍵
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-5 py-3 rounded-full outline-none text-[#2d4a3e]"
            style={{ fontFamily: "'Carlito', sans-serif", fontSize: "0.95rem" }}
          />
          <button
            type="submit"
            className="px-7 py-3 rounded-full text-white font-semibold transition-all hover:brightness-110 active:scale-95"
            style={{ background: "#4a7c6a", fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
}
