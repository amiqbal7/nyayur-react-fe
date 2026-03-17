import { useEffect, useRef } from "react";
import mustard from "../../assets/home/sawi.jpg";
import tomato from "../../assets/home/tomat.jpeg";
import onion from "../../assets/home/brambang.jpeg";
import banana from "../../assets/home/pisang.jpeg";
import potato from "../../assets/home/potato.jpeg";
import cucumber from "../../assets/home/cucumber.jpeg";
import strawberry from "../../assets/home/strawberry.jpeg";

const PRODUCTS = [
  { name: "Mustard",       price: "Rp 50.000", img: mustard,     color: "#7C3AED", bg: "#EDE9FE" },
  { name: "Tomato",        price: "Rp 50.000", img: tomato,      color: "#059669", bg: "#D1FAE5" },
  { name: "Yellow Banana", price: "Rp 50.000", img: banana,      color: "#D97706", bg: "#FEF3C7" },
  { name: "Onion",         price: "Rp 50.000", img: onion,       color: "#EA580C", bg: "#FFEDD5" },
  { name: "Potato",        price: "Rp 50.000", img: potato,      color: "#92400E", bg: "#FEF3C7" },
  { name: "Cucumber",      price: "Rp 50.000", img: cucumber,    color: "#15803D", bg: "#DCFCE7" },
  { name: "Strawberry",    price: "Rp 50.000", img: strawberry,  color: "#7E22CE", bg: "#F3E8FF" },
];

const STORIES = [
  { bg: "linear-gradient(135deg,#3d2b1a,#5c3d1e)", emoji: "🌍", title: "About Our Soil",   sub: "Read the Story" },
  { bg: "linear-gradient(135deg,#1a3a1a,#2d6a1a)", emoji: "🚜", title: "About Our Farm",   sub: "Read the Story" },
  { bg: "linear-gradient(135deg,#1a2e4a,#1a4a3a)", emoji: "👨‍🌾", title: "Meet Our Farmer", sub: "Mr. Jonathan"   },
];

const SLOT_LAYOUT = [0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
  if (i === 0) return { type: "story", idx: 0 };
  if (i === 4) return { type: "story", idx: 1 };
  if (i === 8) return { type: "story", idx: 2 };
  if (i === 11) return { type: "explore" };
  const prodMap = [1,2,3,5,6,7,9,10].indexOf(i);
  return { type: "product", idx: prodMap };
});

export default function ProductsSection() {
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cells = productRefs.current.filter(Boolean) as HTMLDivElement[];
    const pool = [...PRODUCTS];

    function animateCell() {
      const available = cells.filter(c => !c.dataset.animating);
      if (!available.length) return;
      const cell = available[Math.floor(Math.random() * available.length)];
      cell.dataset.animating = "1";

      cell.style.opacity = "0";
      cell.style.transform = "scale(0.92) translateY(8px)";

      setTimeout(() => {
        const next = pool[Math.floor(Math.random() * pool.length)];

        cell.style.background = next.bg;

        const imgEl   = cell.querySelector(".p-img")   as HTMLImageElement;
        const nameEl  = cell.querySelector(".p-name")  as HTMLElement;
        const priceEl = cell.querySelector(".p-price") as HTMLElement;

        if (imgEl)   imgEl.src           = next.img;
        if (nameEl)  nameEl.textContent  = next.name;
        if (priceEl) {
          priceEl.textContent  = next.price;
          priceEl.style.color  = next.color;
        }

        cell.style.opacity = "1";
        cell.style.transform = "scale(1) translateY(0)";
        setTimeout(() => { delete cell.dataset.animating; }, 700);
      }, 500);
    }

    function schedule() {
      const delay = 1400 + Math.random() * 1800;
      setTimeout(() => { animateCell(); schedule(); }, delay);
    }

    cells.forEach((c, i) => {
      c.style.opacity = "0";
      c.style.transform = "translateY(24px)";
      setTimeout(() => {
        c.style.opacity = "1";
        c.style.transform = "translateY(0)";
      }, 200 + i * 80);
    });

    const t = setTimeout(schedule, 3000);
    return () => clearTimeout(t);
  }, []);

  let prodRefIdx = 0;

  return (
    <section className="bg-white py-24">
      <style>{`
        .mosaic-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; }
        @media (max-width: 768px) { .mosaic-grid { grid-template-columns: repeat(2,1fr); } }

        .mosaic-cell {
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          height: 240px;
          position: relative;
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease;
        }
        .mosaic-cell:hover {
          transform: translateY(-6px) !important;
          box-shadow: 0 20px 48px rgba(0,0,0,0.12);
        }

        .story-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%);
          display: flex; flex-direction: column;
          justify-content: flex-end; padding: 18px;
        }

        .p-img-wrap {
          width: 100px; height: 100px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto 12px;
          flex-shrink: 0;
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
        }
        .mosaic-cell:hover .p-img-wrap { transform: scale(1.12) rotate(-4deg); }

        .p-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: opacity 0.3s ease;
        }

        .explore-arrow {
          width: 44px; height: 44px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.35);
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; color: white; margin: 0 auto 10px;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }
        .mosaic-cell:hover .explore-arrow {
          border-color: rgba(255,255,255,0.85);
          transform: scale(1.1);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-green-700 uppercase tracking-widest">Fresh Today</span>
          <h2 className="font-display text-4xl md:text-5xl text-[#1a2e1a] mt-3">Our Products</h2>
        </div>

        <div className="mosaic-grid">
          {SLOT_LAYOUT.map((slot, slotIdx) => {
            if (slot.type === "story") {
              const s = STORIES[slot.idx];
              return (
                <div key={slotIdx} className="mosaic-cell" style={{ background: s.bg }}>
                  <div className="story-overlay">
                    <span style={{ fontSize: "2rem", marginBottom: 6 }}>{s.emoji}</span>
                    <p className="text-white font-bold text-base leading-tight" style={{ fontFamily: "'Playfair Display',serif" }}>
                      {s.title}
                    </p>
                    <p className="text-green-300 text-xs uppercase tracking-widest font-semibold mt-1">{s.sub}</p>
                  </div>
                </div>
              );
            }

            if (slot.type === "explore") {
              return (
                <div key={slotIdx} className="mosaic-cell flex flex-col items-center justify-center text-center" style={{ background: "#2d3748" }}>
                  <div className="explore-arrow">→</div>
                  <p className="text-white font-semibold text-sm">Explore More</p>
                  <p className="text-white/50 text-xs uppercase tracking-widest mt-1">Product & Story</p>
                </div>
              );
            }

            const p = PRODUCTS[slot.idx % PRODUCTS.length];
            const refIdx = prodRefIdx++;
            return (
              <div
                key={slotIdx}
                ref={el => { productRefs.current[refIdx] = el; }}
                className="mosaic-cell"
                style={{ background: p.bg }}
              >
                  <img className="p-img" src={p.img} alt={p.name} />

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}