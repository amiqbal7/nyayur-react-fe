import { useState, useEffect } from "react";
import { FaBasketShopping } from "react-icons/fa6";

interface OrderDetail {
  id: number;
  id_order: number;
  id_customer: number;
  id_sayur: number;
  price: number;
  quantity: number;
  subtotal: number;
  created_at: string;
  updated_at: string;
  sayur?: {      
    id: number;
    name: string;
    image: string;
  };
}

interface Order {
  id: number;
  uuid: string;
  id_customer: number;
  total_price: number;
  status: string | null;
  delivery_type: string | null;
  created_at: string;
  updated_at: string;
  order_details: OrderDetail[];
  
}

 const user = JSON.parse(localStorage.getItem("user") || "null");
 const CUSTOMER_ID: number = user?.id ?? 0;

function formatRupiah(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

  function StatusBadge({ status }: { status: string }) {
    const map: Record<string, { label: string; color: string }> = {
      pending:   { label: "Pending",   color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
      paid:      { label: "Paid",      color: "bg-blue-50 text-blue-700 border-blue-200" },
      process:   { label: "Processing",color: "bg-purple-50 text-purple-700 border-purple-200" },
      delivered: { label: "Shipped",   color: "bg-teal-50 text-teal-700 border-teal-200" },
      done:      { label: "Completed", color: "bg-green-50 text-green-700 border-green-200" },
      cancelled: { label: "Cancelled", color: "bg-red-50 text-red-600 border-red-200" },
    };

    const s =
      map[status?.toLowerCase()] ?? {
        label: "Pending",
        color: "bg-yellow-50 text-yellow-700 border-yellow-200",
      };

    return (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${s.color}`}>
        {s.label}
      </span>
    );
  }

  function DeliveryBadge({ type }: { type: string | null }) {
    const map: Record<string, { icon: string; label: string }> = {
      pickup:   { icon: "🏪", label: "Store Pickup" },
      delivery: { icon: "🚚", label: "Home Delivery" },
    };

    const d = type ? map[type.toLowerCase()] : null;

    return (
      <span className="text-xs text-gray-500 flex items-center gap-1">
        {d ? `${d.icon} ${d.label}` : "—"}
      </span>
    );
  }

const STATUS_STEPS = ["pending", "process", "delivered", "done"];
const STATUS_LABELS = ["Pesanan", "Diproses", "Dikirim", "Selesai"];
const STATUS_FILTERS = [
  { val: "all",       label: "Semua" },
  { val: "pending",   label: "Pending" },
  { val: "process",   label: "On Process" },
  { val: "delivered", label: "Shipped" },
  { val: "done",      label: "Completed" },
  { val: "cancelled", label: "Cancel" },
];

export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    fetch(`http://localhost:8080/orders/customers/${CUSTOMER_ID}`)
      .then((r) => {
        if (!r.ok) throw new Error("Gagal mengambil data order");
        return r.json();
      })
      .then((data: Order[]) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  const filtered = filter === "all"
    ? orders
    : orders.filter((o) => (o.status?.toLowerCase() || "pending") === filter);

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
        body { font-family: 'DM Sans', sans-serif; }
        .order-card { transition: all 0.3s ease; cursor: pointer; }
        .order-card:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(0,0,0,0.08) !important; }
        .detail-expand {
          display: grid;
          transition: grid-template-rows 0.35s ease, opacity 0.3s ease;
        }
        .detail-expand.open { grid-template-rows: 1fr; opacity: 1; }
        .detail-expand.closed { grid-template-rows: 0fr; opacity: 0; }
        .detail-inner { overflow: hidden; }
      `}</style>

      <div className="bg-teal-500 pb-16 pt-36 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-green-300 text-sm font-semibold uppercase tracking-widest mb-2">
            Your Orders
          </p>

          <h1
            className="text-4xl md:text-5xl text-white mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Order History
          </h1>

          <p className="text-white/60 text-sm">
            Review and track all your recent purchases. {orders.length} orders placed.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-6 pb-24">
        <div className="bg-white rounded-2xl shadow-md p-2 flex gap-1 overflow-x-auto mb-8">
          {STATUS_FILTERS.map(({ val, label }) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                filter === val ? "bg-teal-500 text-white shadow-sm" : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {label}
              {val !== "all" && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({orders.filter((o) => (o.status?.toLowerCase() || "pending") === val).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {loading && (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                <div className="flex justify-between mb-4">
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-4 bg-gray-200 rounded w-1/5" />
                </div>
                <div className="h-3 bg-gray-100 rounded w-1/2 mb-2" />
                <div className="h-8 bg-gray-100 rounded w-full mt-4" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">⚠️</div>
            <p className="text-red-500 font-medium">{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🛒</div>

            <p className="text-gray-500 font-semibold text-lg">
              No Orders Yet
            </p>

            <p className="text-gray-400 text-sm mt-1">
              {filter === "all"
                ? "Looks like you haven’t placed any orders yet. Start exploring our fresh vegetables!"
                : "No orders found with this status."}
            </p>

            <a
              href="/products"
              className="inline-block mt-6 bg-teal-500 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#2d5a2d] transition-colors"
            >
              Start Shopping →
            </a>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="space-y-4">
            {filtered.map((order) => {
              const isExpanded = expandedId === order.id;
              const status = order.status?.toLowerCase() || "pending";
              const currentIdx = STATUS_STEPS.indexOf(status);
              const isCancelled = status === "cancelled";
              const hasDetails = order.order_details?.length > 0;

              return (
                <div
                  key={order.id}
                  className="order-card bg-white rounded-2xl overflow-hidden"
                  style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}
                  onClick={() => toggleExpand(order.id)}
                >
                  {/* Header card */}
                  <div className="px-6 py-4 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-[#f0fdf4] rounded-lg flex items-center justify-center text-lg">
                        <FaBasketShopping className="text-teal-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#1a2e1a] text-sm">
                          Order #{order.id}
                        </p>
                        <p className="text-gray-400 text-xs">
                          {formatDate(order.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <StatusBadge status={order.status ?? "pending"} />
                      <svg
                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Order summary */}
                  <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Total Payment</p>
                        <p
                          className="font-bold text-teal-800 text-lg"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {formatRupiah(order.total_price)}
                        </p>
                      </div>

                      <div className="w-px h-10 bg-gray-100" />

                      <div>
                        <p className="text-xs text-gray-400 mb-1">Delivery</p>
                        <DeliveryBadge type={order.delivery_type} />
                      </div>

                      <div className="w-px h-10 bg-gray-100" />

                      <div>
                        <p className="text-xs text-gray-400 mb-1">Items</p>
                        <p className="text-sm font-medium text-gray-600">
                          {order.order_details?.length ?? 0} products
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 font-mono">
                      {order.uuid?.slice(0, 8).toUpperCase()}
                    </p>
                  </div>

                  {/* Order progress */}
                  <div className="px-6 pb-4">
                    <div className="flex items-center">
                      {STATUS_STEPS.map((step, i, arr) => {
                        const stepIdx = STATUS_STEPS.indexOf(step);
                        const isActive = stepIdx <= currentIdx && !isCancelled;

                        return (
                          <div key={step} className="flex items-center flex-1">
                            <div
                              className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-all ${
                                isCancelled
                                  ? "bg-red-300"
                                  : isActive
                                  ? "bg-teal-500"
                                  : "bg-gray-200"
                              }`}
                            />

                            {i < arr.length - 1 && (
                              <div
                                className={`flex-1 h-0.5 ${
                                  isCancelled
                                    ? "bg-red-100"
                                    : stepIdx < currentIdx
                                    ? "bg-teal-500"
                                    : "bg-gray-100"
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between mt-1.5">
                      {STATUS_LABELS.map((label) => (
                        <span key={label} className="text-xs text-gray-400">
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Order details */}
                  <div className={`detail-expand ${isExpanded ? "open" : "closed"}`}>
                    <div className="detail-inner">
                      <div className="mx-6 mb-5 border border-gray-100 rounded-2xl overflow-hidden">
                        <div className="bg-[#f8fdf8] px-4 py-3 border-b border-gray-100">
                          <p className="text-xs font-semibold text-teal-500 uppercase tracking-wider">
                            Order Details
                          </p>
                        </div>

                        {!hasDetails ? (
                          <div className="px-4 py-6 text-center text-gray-400 text-sm">
                            No order details available
                          </div>
                        ) : (
                          <>
                            {order.order_details.map((detail, idx) => (
                              <div
                                key={detail.id}
                                className={`flex items-center justify-between px-4 py-3 ${
                                  idx < order.order_details.length - 1
                                    ? "border-b border-gray-50"
                                    : ""
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <img
                                    src={detail.sayur?.image}
                                    className="w-8 h-8 bg-[#f0fdf4] rounded-lg"
                                  />

                                  <div>
                                    <p className="text-sm font-medium text-[#1a2e1a]">
                                      {detail.sayur?.name ??
                                        `Vegetable #${detail.id_sayur}`}
                                    </p>

                                    <p className="text-xs text-gray-400">
                                      {formatRupiah(detail.price)} × {detail.quantity}
                                    </p>
                                  </div>
                                </div>

                                <p className="text-sm font-bold text-teal-500">
                                  {formatRupiah(detail.subtotal)}
                                </p>
                              </div>
                            ))}

                            <div className="flex items-center justify-between px-4 py-3 bg-[#f0fdf4] border-t border-gray-100">
                              <p className="text-sm font-semibold text-teal-500">
                                Total
                              </p>

                              <p
                                className="font-bold text-teal-500"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                              >
                                {formatRupiah(order.total_price)}
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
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