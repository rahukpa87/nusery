"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../../supabaseClinet";

interface CartItem {
  id: string;
  user_id: string;
  plant_id: string;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  fetchCart: () => Promise<void>;
  addToCart: (plantId: string) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  //  Fetch cart 
  const fetchCart = async () => {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData?.user) return;

    const { data, error } = await supabase
      .from("cart")
      .select("*")
      .eq("user_id", userData.user.id);

    if (error) {
      console.error("Error fetching cart:", error.message);
      return;
    }

    setCartItems(data || []);
  };

  //Add an item tocart
  const addToCart = async (plantId: string) => {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData?.user) {
      alert("Please log in to add items to your cart.");
      return;
    }

    const user = userData.user;

    //Optimistic UI 
    setCartItems((prev) => {
      const existing = prev.find((item) => item.plant_id === plantId);
      if (existing) {
        return prev.map((item) =>
          item.plant_id === plantId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: crypto.randomUUID(),
          user_id: user.id,
          plant_id: plantId,
          quantity: 1,
        },
      ];
    });

    //  Sync to Supabase in background
    const { error } = await supabase.from("cart").insert([
      {
        user_id: user.id,
        plant_id: plantId,
        quantity: 1,
      },
    ]);

    if (error) {
      console.error("Error adding to cart:", error.message);
      await fetchCart(); // resync if failed
    } else {
      await fetchCart(); // refresh for consistency
    }
  };

  //  Load cart when component mounts
  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider value={{ cartItems, fetchCart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
