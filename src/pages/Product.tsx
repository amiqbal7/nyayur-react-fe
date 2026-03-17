import { useState, useEffect, useMemo } from "react";
import { BsSearch } from "react-icons/bs";
import { getFavorites, addFavorite, removeFavorite } from "../services/Favoriteservice";
import { useCart } from "../context/CartContext"; // ✅ tambah ini

export interface Sayur {
  id: number;
  name: string;
  price: number;
  desc: string;
  value: number;
  image: string;
  created_at: string;
  updated_at: string;
}

const EMOJI_MAP: Record<string, string> = {
  kangkung: "🌿",
  wortel: "🥕",
  bayam: "🥬",
  tomat: "🍅",
  timun: "🥒",
  brokoli: "🥦",
  kentang: "🥔",
  bawang: "🧅",
  cabai: "🌶️",
  jagung: "🌽",
  terong: "🍆",
  labu: "🎃",
  pisang: "🍌",
  default: "🥗",
};

function getEmoji(name: string): string {
  const lower = name.toLowerCase();
  for (const key in EMOJI_MAP) {
    if (lower.includes(key)) return EMOJI_MAP[key];
  }
  return EMOJI_MAP.default;
}

function formatRupiah(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

export default function Product() {
  const { cart, addToCart, addedId } = useCart(); 

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [sayurs, setSayurs] = useState<Sayur[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"default" | "asc" | "desc">("default");
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    fetch("http://localhost:8080/sayurs")
      .then((r) => {
        if (!r.ok) throw new Error("Gagal mengambil data");
        return r.json();
      })
      .then((data: Sayur[]) => {
        setSayurs(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!user?.id) return;
    const loadFavorites = async () => {
      const res = await getFavorites(user.id);
      const ids = res.data.map((f: any) => f.id_sayur);
      setFavorites(ids);
    };
    loadFavorites();
  }, []);

  const toggleFavorite = async (IdSayur: number) => {
    if (favorites.includes(IdSayur)) {
      await removeFavorite(user.id, IdSayur);
      setFavorites((prev) => prev.filter((id) => id !== IdSayur));
    } else {
      await addFavorite(user.id, IdSayur);
      setFavorites((prev) => [...prev, IdSayur]);
    }
  };

  const filtered = useMemo(() => {
    let data = [...sayurs];
    if (search.trim()) {
      data = data.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (sort === "asc") data.sort((a, b) => a.price - b.price);
    if (sort === "desc") data.sort((a, b) => b.price - a.price);
    return data;
  }, [sayurs, search, sort]);

  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
        body { font-family: 'DM Sans', sans-serif; }
        .product-card { transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1); }
        .product-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px rgba(0,0,0,0.12) !important; }
        .added-anim { animation: pop 0.4s ease; }
        @keyframes pop {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
      `}</style>

      <div className="bg-teal-500 pb-12 pt-36 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Produk Sayuran Segar
          </h1>
          <p className="text-white/60 text-base">Langsung dari petani, segar setiap hari</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-3 bg-[#F7F5F0] rounded-xl px-4 py-2.5">
            <span className="text-gray-400 text-lg"><BsSearch /></span>
            <input
              type="text"
              placeholder="Cari sayuran..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent flex-1 text-sm text-gray-700 outline-none placeholder-gray-400"
            />
            {search && (
              <button onClick={() => setSearch("")} className="text-gray-400 hover:text-gray-600 text-lg leading-none">
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm whitespace-nowrap">Urutkan:</span>
            <div className="flex gap-2">
              {[
                { val: "default", label: "Default" },
                { val: "asc", label: "Termurah" },
                { val: "desc", label: "Termahal" },
              ].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setSort(val as typeof sort)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    sort === val ? "bg-[#1a3a1a] text-white" : "bg-[#F7F5F0] text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden animate-pulse">
                <div className="h-44 bg-gray-200" />
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-full mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-2/3 mb-4" />
                  <div className="h-9 bg-gray-200 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">⚠️</div>
            <p className="text-red-500 font-medium">{error}</p>
            <p className="text-gray-400 text-sm mt-2">Pastikan server berjalan di localhost:8080</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔎</div>
            <p className="text-gray-500 font-medium">Sayuran tidak ditemukan</p>
            <button onClick={() => setSearch("")} className="mt-4 text-green-700 text-sm underline">
              Reset pencarian
            </button>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <p className="text-gray-400 text-sm mb-6">
              Menampilkan <span className="font-semibold text-gray-600">{filtered.length}</span> produk
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((s) => {
                const emoji = getEmoji(s.name);
                const inCart = cart.find((c) => c.id === s.id);
                const isAdded = addedId === s.id;

                return (
                  <div
                    key={s.id}
                    className="product-card relative bg-white rounded-3xl overflow-hidden group"
                    style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
                  >
                    <div className="relative h-44 bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] overflow-hidden">
                      {s.image ? (
                        <img
                          src={s.image}
                          alt={s.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className={`text-6xl transition-transform duration-500 group-hover:scale-110 ${isAdded ? "added-anim" : ""}`}>
                            {emoji}
                          </span>
                        </div>
                      )}

                      {s.value === 0 && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="bg-white text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                            Stok Habis
                          </span>
                        </div>
                      )}

                      {inCart && (
                        <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                          ✓ {inCart.qty}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="relative p-4">
                      {/* Tombol Favorit */}
                      <button
                        onClick={() => toggleFavorite(s.id)}
                        className="absolute top-3 right-3 text-2xl transition-transform hover:scale-125"
                      >
                        {favorites.includes(s.id) ? "❤️" : "🤍"}
                      </button>

                      <h3 className="font-semibold text-[#1a2e1a] text-base mb-1 truncate pr-8">
                        {s.name}
                      </h3>
                      <p className="text-gray-400 text-xs mb-3 line-clamp-2 leading-relaxed">
                        {s.desc}
                      </p>

                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="text-[#1a3a1a] font-bold text-base"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {formatRupiah(s.price)}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          s.value > 10
                            ? "bg-green-50 text-green-700"
                            : s.value > 0
                            ? "bg-yellow-50 text-yellow-700"
                            : "bg-red-50 text-red-500"
                        }`}>
                          {s.value > 0 ? `Stok: ${s.value}` : "Habis"}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(s)}
                        disabled={s.value === 0}
                        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                          s.value === 0
                            ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                            : inCart
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-[#1a3a1a] text-white hover:bg-[#2d5a2d]"
                        }`}
                      >
                        {s.value === 0 ? "Stok Habis" : inCart ? `✓ Di Keranjang (${inCart.qty})` : "+ Tambah"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}