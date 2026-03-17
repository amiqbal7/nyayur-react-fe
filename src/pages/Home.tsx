import { useState, useEffect, useRef } from "react";
import ProductsSection from "../components/Home/ProductSection";

const FEATURES = [
  { icon: "🌱", title: "100% Organic", desc: "Grown without pesticides or chemicals" },
  { icon: "🚜", title: "Direct from Farm", desc: "Straight from farmers to your door" },
  { icon: "⚡", title: "Same Day Delivery", desc: "Freshness guaranteed every order" },
  { icon: "♻️", title: "Eco Packaging", desc: "Sustainable, compostable packaging" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cardRefs.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setVisibleCards((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.15 }
    );
    cardRefs.current.forEach((ref) => ref && observer.observe(ref));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        body { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Playfair Display', serif; }
        .card-hover {
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .card-hover:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 24px 48px rgba(0,0,0,0.12);
        }
        .slide-up {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .slide-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: #4CAF50;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
        .grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
        }
        .pill-badge {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .marquee-track {
          display: flex;
          animation: marquee 18s linear infinite;
          width: max-content;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .story-card {
          position: relative;
          overflow: hidden;
        }
        .story-card .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 20px;
        }
        .btn-primary {
          background: #1a3a1a;
          color: white;
          transition: all 0.25s ease;
        }
        .btn-primary:hover {
          background: #2d5a2d;
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(26,58,26,0.35);
        }
        .btn-outline {
          border: 2px solid rgba(255,255,255,0.8);
          color: white;
          transition: all 0.25s ease;
        }
        .btn-outline:hover {
          background: white;
          color: #1a3a1a;
          transform: translateY(-1px);
        }
        .product-card:hover .veggie-circle {
          transform: scale(1.12) rotate(-5deg);
        }
      `}</style>



      <section className="bg-teal-500 relative min-h-screen flex items-center justify-center overflow-hidden grain">
        <div className="absolute top-20 left-8 text-5xl opacity-30 pill-badge" style={{ animationDelay: "0s" }}>🥕</div>
        <div className="absolute top-32 right-12 text-6xl opacity-25 pill-badge" style={{ animationDelay: "1s" }}>🍅</div>
        <div className="absolute bottom-24 left-16 text-5xl opacity-30 pill-badge" style={{ animationDelay: "2s" }}>🌽</div>
        <div className="absolute bottom-16 right-20 text-4xl opacity-25 pill-badge" style={{ animationDelay: "0.5s" }}>🥬</div>
        <div className="absolute top-1/2 left-4 text-3xl opacity-20 pill-badge" style={{ animationDelay: "1.5s" }}>🫑</div>
        <div className="absolute top-1/3 right-6 text-4xl opacity-20 pill-badge" style={{ animationDelay: "2.5s" }}>🧅</div>

        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(ellipse 20% 50% at 50% 60%, #6FCF4A 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Delivered fresh daily</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-6">
            Order Fresh Vegetables{" "}
            <span
              className="relative inline-block"
              style={{ color: "#A8E063" }}
            >
              Straight From Farmers
            </span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-lg mx-auto leading-relaxed">
            Fresh, organic vegetables handpicked from farms and delivered straight to your door
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary px-8 py-4 rounded-full text-base font-semibold">
              Order now →
            </button>
            <button className="btn-outline px-8 py-4 rounded-full text-base font-semibold">
              How it works
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { num: "50+", label: "Farmers" },
              { num: "200+", label: "Products" },
              { num: "10K+", label: "Happy Customers" },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-3xl text-white font-bold">{num}</div>
                <div className="text-white/60 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold text-green-700 uppercase tracking-widest">Our Philosophy</span>
            <h2 className="font-display text-4xl md:text-5xl text-[#1a2e1a] mt-3 mb-6 leading-tight">
              We grow vegetables the organic way and with plenty of care.
            </h2>
            <div className="w-16 h-1 bg-green-500 rounded mb-6" />
          </div>
          <div>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Every seed is planted, nurtured, and harvested by people who believe that good food comes from good hands. We partner directly with local farmers to bring the freshest produce to your table.
            </p>
            <button className="btn-primary px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2">
              Learn our story <span>→</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`slide-up bg-white rounded-2xl p-6 text-center shadow-sm card-hover ${
                visibleCards.has(i) ? "visible" : ""
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-[#1a2e1a] mb-1">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductsSection />

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div
          className="rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1a3a1a 0%, #2d5a1a 50%, #3d6b2a 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: "radial-gradient(circle at 30% 50%, #19B8A7, transparent 60%), radial-gradient(circle at 70% 50%, #19B8A7, transparent 60%)",
            }}
          />
          <div className="relative z-10">
            <span className="inline-block bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Limited Slots Available
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-white mb-6 leading-tight">
              Start Your Fresh<br />Food Journey Today
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-lg mx-auto">
              Join 10,000+ happy customers who get fresh organic vegetables delivered every week.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="px-8 py-4 rounded-full font-semibold text-[#1a3a1a] text-base"
                style={{ background: "#A8E063" }}
              >
                Order Your First Box →
              </button>
              <button className="btn-outline px-8 py-4 rounded-full font-semibold text-base">
                View All Products
              </button>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}