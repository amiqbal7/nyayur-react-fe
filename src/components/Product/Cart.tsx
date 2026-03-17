import { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

export default function Cart() {
  const { cart, cartOpen, setCartOpen, updateQty, clearCart, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const CUSTOMER_ID: number = user?.id_customer ?? 0;

  const DELIVERY_FEE = 3000;

  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutMsg, setCheckoutMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const finalPrice = deliveryType === "delivery"
    ? totalPrice + DELIVERY_FEE
    : totalPrice;

  useEffect(() => {
    if (!checkoutMsg) return;
    const timer = setTimeout(() => setCheckoutMsg(null), 3000);
    return () => clearTimeout(timer);
  }, [checkoutMsg]);

  useEffect(() => {
    async function fetchCustomer() {
      try {
        const res = await fetch(`http://localhost:8080/customers/${CUSTOMER_ID}`);
        const data = await res.json();
        setAddress(data.address);
      } catch {
        console.error("Failed to fetch address");
      }
    }

    if (cartOpen && CUSTOMER_ID) fetchCustomer();
  }, [cartOpen, CUSTOMER_ID]);

  async function handleCheckout() {
    setCheckoutLoading(true);
    setCheckoutMsg(null);

    try {
      const res = await fetch(`http://localhost:8080/orders/checkout/${CUSTOMER_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          delivery_type: deliveryType
        })
      });

      if (!res.ok) throw new Error("Checkout failed");

      clearCart();
      setCartOpen(false);

      setCheckoutMsg({
        type: "success",
        text: "Your order has been placed!"
      });

      setTimeout(() => navigate("/history-orders"), 2500);

    } catch (e: any) {
      setCheckoutMsg({
        type: "error",
        text: e.message
      });
    } finally {
      setCheckoutLoading(false);
    }
  }

  return (
    <>
      {checkoutMsg && (
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[70] px-6 py-4 rounded-xl shadow-xl text-white flex items-center gap-3
          ${checkoutMsg.type === "success" ? "bg-green-700" : "bg-red-600"}`}>
          <span>{checkoutMsg.type === "success" ? "🎉" : "❌"}</span>
          <p>{checkoutMsg.text}</p>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">

          {/* overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          {/* cart panel */}
          <div className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl">

            {/* header */}
            <div className="bg-[#1a3a1a] px-6 py-5 flex justify-between items-center">
              <div>
                <h2 className="text-white text-xl font-semibold">Shopping Cart</h2>
                <p className="text-white/60 text-sm">{totalItems} items</p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-white/70 text-xl"
              >
                ✕
              </button>
            </div>

            {/* delivery section */}
            <div className="px-6 py-4 border-b space-y-4">

              <p className="text-sm font-semibold text-gray-600">
                Delivery Method
              </p>

              <div className="grid grid-cols-2 gap-3">

                <button
                  onClick={() => setDeliveryType("pickup")}
                  className={`border rounded-xl py-3 font-medium transition
                  ${deliveryType === "pickup"
                      ? "bg-[#1a3a1a] text-white"
                      : "bg-white hover:bg-gray-50"
                    }`}
                >
                  🏪 Pickup
                </button>

                <button
                  onClick={() => setDeliveryType("delivery")}
                  className={`border rounded-xl py-3 font-medium transition
                  ${deliveryType === "delivery"
                      ? "bg-[#1a3a1a] text-white"
                      : "bg-white hover:bg-gray-50"
                    }`}
                >
                  🚚 Delivery
                </button>

              </div>

              {deliveryType === "delivery" && (
                <div className="bg-gray-50 border rounded-xl p-3 text-sm text-gray-700">
                  <p className="font-semibold">Delivery Address</p>
                  <p className="text-gray-600">{address || "Loading address..."}</p>
                </div>
              )}

            </div>

            {/* cart items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">

              {cart.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  🛒 Your cart is empty
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-[#F7F5F0] rounded-xl p-4"
                  >

                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white">
                      {item.image
                        ? <img src={item.image} className="w-full h-full object-cover" />
                        : "🥗"}
                    </div>

                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-green-700 text-sm">
                        {formatRupiah(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-7 h-7 rounded-full border flex items-center justify-center"
                      >
                        −
                      </button>

                      <span className="text-sm font-semibold">
                        {item.qty}
                      </span>

                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-7 h-7 rounded-full border flex items-center justify-center"
                      >
                        +
                      </button>

                    </div>

                  </div>
                ))
              )}

            </div>

            {/* checkout section */}
            {cart.length > 0 && (
              <div className="border-t px-6 py-5 space-y-4">

                <div className="space-y-2 text-sm">

                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatRupiah(totalPrice)}</span>
                  </div>

                  {deliveryType === "delivery" && (
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span>{formatRupiah(DELIVERY_FEE)}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>{formatRupiah(finalPrice)}</span>
                  </div>

                </div>

                <button
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                  className="w-full bg-[#1a3a1a] hover:bg-[#244524] text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-2"
                >
                  {checkoutLoading ? "Processing..." : "Place Order"}
                </button>

                <button
                  onClick={clearCart}
                  className="w-full text-gray-400 hover:text-red-500 text-sm"
                >
                  Clear Cart
                </button>

              </div>
            )}

          </div>

        </div>
      )}
    </>
  );
}