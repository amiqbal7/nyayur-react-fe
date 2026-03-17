import { useState, useEffect } from "react";
import { BsHeart } from "react-icons/bs";
import { Link } from "react-router-dom";
import { addFavorite, removeFavorite } from "../services/Favoriteservice";

interface Sayur {
  id: number;
  name: string;
  price: number;
  desc: string;
  value: number;
  image: string;
  created_at: string;
  updated_at: string;
}

interface Favorite {
  id: number;
  id_sayur: number;
  id_customer: number;
  sayur: Sayur;
  created_at: string;
}

function formatRupiah(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

export default function FavoritePage() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const CUSTOMER_ID: number = user?.id ?? 0;

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState<number | null>(null);

  useEffect(() => {
    fetch(`http://localhost:8080/favorites/${CUSTOMER_ID}`)
      .then((r) => {
        if (!r.ok) throw new Error("Gagal mengambil data favorit");
        return r.json();
      })
      .then((res: { data: Favorite[] }) => {
        setFavorites(res.data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, [CUSTOMER_ID]);

  const toggleFavorite = async (fav: Favorite) => {
    const isAlreadyFav = favorites.some((f) => f.id_sayur === fav.id_sayur);

    if (isAlreadyFav) {
      setRemovingId(fav.id);
      try {
        await removeFavorite(user.id, fav.id_sayur);

        setTimeout(() => {
          setFavorites((prev) =>
            prev.filter((f) => f.id_sayur !== fav.id_sayur)
          );
          setRemovingId(null);
        }, 350);
      } catch {
        setRemovingId(null);
      }
    } else {
      await addFavorite(user.id, fav.id_sayur);
      setFavorites((prev) => [...prev, fav]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0]">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');

        body { font-family: 'DM Sans', sans-serif; }

        .fav-card {
          transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
        }

        .fav-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 48px rgba(0,0,0,0.10);
        }

        .remove-btn {
          transition: all 0.2s ease;
        }

        .remove-btn:hover {
          transform: scale(1.1);
        }

        .fade-out {
          animation: fadeOut 0.35s ease forwards;
        }

        @keyframes fadeOut {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.9); }
        }
      `}</style>

     <div className="bg-teal-500 pb-16 pt-36 px-6">
        <div className="max-w-6xl mx-auto">
            <p className="text-white text-sm font-semibold uppercase tracking-widest mb-2">
            My Collection
            </p>

            <h1
            className="text-4xl md:text-5xl text-white mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
            >
            My Favorites
            </h1>

            <p className="text-white/70 text-sm">
            {favorites.length} favorite vegetables
            </p>
        </div>
        </div>

      <div className="max-w-6xl mx-auto px-6 py-12">

        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl overflow-hidden animate-pulse"
              >
                <div className="h-44 bg-gray-200" />
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-1/2 mb-4" />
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
            <p className="text-gray-400 text-sm mt-1">
              Pastikan server berjalan di localhost:8080
            </p>
          </div>
        )}

        {!loading && !error && favorites.length === 0 && (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
            <div className="text-6xl mb-4 flex justify-center text-gray-300">
                <BsHeart />
            </div>

            <p className="text-gray-500 font-semibold text-lg">
                No favorites yet
            </p>

            <p className="text-gray-400 text-sm mt-1">
                Add your favorite vegetables from the products page
            </p>

            <Link
                to="/products"
                className="inline-block mt-6 bg-teal-500 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#2d5a2d] transition-colors"
            >
                Browse Products →
            </Link>
            </div>
        </div>
        )}

        {!loading && !error && favorites.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {favorites.map((fav) => {
              const s = fav.sayur;

              return (
                <div
                  key={fav.id}
                  className={`fav-card bg-white rounded-3xl overflow-hidden ${
                    removingId === fav.id ? "fade-out" : ""
                  }`}
                  style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
                >
                  <div className="relative h-44 bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] overflow-hidden group">

                    {s.image ? (
                      <img
                        src={s.image}
                        alt={s.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-5xl">
                        🥗
                      </div>
                    )}

                    <button
                      onClick={() => toggleFavorite(fav)}
                      disabled={removingId === fav.id}
                      className="remove-btn absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-red-500 shadow-md hover:bg-red-50 disabled:opacity-50"
                    >
                      ❤️
                    </button>

                    {s.value === 0 && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="bg-white text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                          Stok Habis
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-[#1a2e1a] text-base mb-1 truncate">
                      {s.name}
                    </h3>

                    <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                      {s.desc}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="text-teal-500 font-bold text-base"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {formatRupiah(s.price)}
                      </span>

                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          s.value > 10
                            ? "bg-green-50 text-green-700"
                            : s.value > 0
                            ? "bg-yellow-50 text-yellow-700"
                            : "bg-red-50 text-red-500"
                        }`}
                      >
                        {s.value > 0 ? `Stok: ${s.value}` : "Habis"}
                      </span>
                    </div>

                    <Link
                      to="/products"
                      className="block w-full py-2.5 rounded-xl text-sm font-semibold text-center bg-teal-500 text-white hover:bg-[#2d5a2d] transition-all"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}