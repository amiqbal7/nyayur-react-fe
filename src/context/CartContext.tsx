import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

interface Sayur {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Sayur {
  qty: number;
  cartId: number;
}

interface CartContextType {
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Sayur) => Promise<void>;
  removeFromCart: (id: number) => Promise<void>;
  updateQty: (id: number, qty: number) => Promise<void>;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  addedId: number | null;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const CUSTOMER_ID: number = user?.id ?? 0;

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);

  // Fetch cart dari server saat pertama load
  useEffect(() => {
    if (!CUSTOMER_ID) return;
    fetch(`http://localhost:8080/carts/${CUSTOMER_ID}`)
      .then((r) => r.json())
      .then((res) => {
        const items = res.data?.map((c: any) => ({
          ...c.sayur,
          qty: c.qty,
          cartId: c.id,
        })) ?? [];
        setCart(items);
      })
      .catch(console.error);
  }, [CUSTOMER_ID]);

  const totalItems = cart.reduce((a, c) => a + c.qty, 0);
  const totalPrice = cart.reduce((a, c) => a + c.price * c.qty, 0);

  async function addToCart(item: Sayur) {
    const existing = cart.find((c) => c.id === item.id);
    const newQty = existing ? existing.qty + 1 : 1;

    try {
      if (existing) {
        await fetch(`http://localhost:8080/carts/${existing.cartId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id_sayur: item.id, id_customer: CUSTOMER_ID, qty: newQty }),
        });
        setCart((prev) =>
          prev.map((c) => (c.id === item.id ? { ...c, qty: newQty } : c))
        );
      } else {
        const res = await fetch("http://localhost:8080/carts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id_sayur: item.id, id_customer: CUSTOMER_ID, qty: 1 }),
        });
        const newCart = await res.json();
        setCart((prev) => [...prev, { ...item, qty: 1, cartId: newCart.id }]);
      }
    } catch (e) {
      console.error("Gagal sync cart:", e);
    }

    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1000);
  }

  async function removeFromCart(id: number) {
    const item = cart.find((c) => c.id === id);
    if (item?.cartId) {
      await fetch(`http://localhost:8080/carts/${item.cartId}`, { method: "DELETE" });
    }
    setCart((prev) => prev.filter((c) => c.id !== id));
  }

  async function updateQty(id: number, qty: number) {
    if (qty < 1) return removeFromCart(id);
    const item = cart.find((c) => c.id === id);
    if (item?.cartId) {
      await fetch(`http://localhost:8080/carts/${item.cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_sayur: item.id, id_customer: CUSTOMER_ID, qty }),
      });
    }
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, qty } : c)));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider value={{
      cart, cartOpen, setCartOpen,
      addToCart, removeFromCart, updateQty, clearCart,
      totalItems, totalPrice, addedId,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider");
  return ctx;
}