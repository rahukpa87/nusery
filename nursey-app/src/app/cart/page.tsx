"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../supabaseClinet";

//  Define CartItem type
interface CartItem {
  id: string;
  quantity: number;
  plant_id: string;
  plants: {
    id: string;
    name: string;
    price: number;
    nursery_id: string;
    image_url_1: string;
    stock: number; 
  };
}

export default function CartPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showPayment, setShowPayment] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });

  //  Fetch cartwith TanStack Query
  const {
    data: cartItems = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["cart"],
    queryFn: async (): Promise<CartItem[]> => {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData?.user) {
        router.push("/auth/user-login");
        throw new Error("User not logged in");
      }

      const { data, error } = await supabase
        .from("cart")
        .select(`
          id,
          quantity,
          plant_id,
          plants:plant_id (
            id,
            name,
            price,
            nursery_id,
            image_url_1,
            stock
          )
        `)
        .eq("user_id", userData.user.id);

      if (error) throw error;

      return Array.isArray(data) ? (data as unknown as CartItem[]) : [];
    },
  });

  //  Update Quantity Mutation with Stock Validation
  const updateQuantity = useMutation({
    mutationFn: async ({ id, quantity, maxStock }: { id: string; quantity: number; maxStock: number }) => {
      if (quantity < 1) return;
      if (quantity > maxStock) throw new Error("Stock limit exceeded!");
      await supabase.from("cart").update({ quantity }).eq("id", id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: (error: any) => alert(error.message),
  });

  //  Remove Item Mutation
  const removeItem = useMutation({
    mutationFn: async (id: string) => {
      await supabase.from("cart").delete().eq("id", id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  // Checkout Mutation
  const checkout = useMutation({
    mutationFn: async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) throw new Error("Please login first!");

      const { data: freshCart, error: cartError } = await supabase
        .from("cart")
        .select(`
          id,
          quantity,
          plant_id,
          plants:plant_id (
            id,
            name,
            price,
            nursery_id,
            image_url_1,
            stock
          )
        `)
        .eq("user_id", user.id);

      if (cartError) throw cartError;
      const cartArray: CartItem[] = Array.isArray(freshCart)
        ? (freshCart as unknown as CartItem[])
        : [];

      if (cartArray.length === 0) throw new Error("Your cart is empty!");

      // Stock validation before checkout
      for (const item of cartArray) {
        if (item.quantity > item.plants.stock) {
          throw new Error(`Stock limit exceeded for ${item.plants.name}`);
        }
      }

      const nurseryId = cartArray[0].plants.nursery_id;
      const total = cartArray.reduce(
        (sum, item) => sum + item.plants.price * item.quantity,
        0
      );

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            user_id: user.id,
            nursery_id: nurseryId,
            total_amount: total,
            status: "paid",
            payment_method: "card",
          },
        ])
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = cartArray.map((item) => ({
        order_id: order.id,
        plant_id: item.plants.id,
        quantity: item.quantity,
        price: item.plants.price,
      }));

      const { error: orderItemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (orderItemsError) throw orderItemsError;

      await supabase.from("cart").delete().eq("user_id", user.id);
      router.push("/orders/success");
    },
  });

  //  Handle Payment
  const handleConfirmPayment = async () => {
    if (!card.number || !card.name || !card.expiry || !card.cvv) {
      alert("Please fill all payment fields!");
      return;
    }

    setProcessing(true);
    setTimeout(async () => {
      try {
        await checkout.mutateAsync();
      } finally {
        setProcessing(false);
        setShowPayment(false);
      }
    }, 1500);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.plants.price * item.quantity,
    0
  );

  // UI
  if (isLoading) return <p className="text-center mt-10">Loading cart...</p>;
  if (isError)
    return <p className="text-center mt-10 text-red-500">Failed to load cart.</p>;

  return (
    <div className=" pt-20 max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold mb-6 text-green-700 text-center">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.plants.image_url_1}
                    alt={item.plants.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <p className="font-semibold">{item.plants.name}</p>
                    <p className="text-sm text-gray-500">
                      ₹{item.plants.price} × {item.quantity} ={" "}
                      <span className="font-semibold text-green-700">
                        ₹{(item.plants.price * item.quantity).toFixed(2)}
                      </span>
                    </p>
                    <p className="text-xs text-gray-400">
                      Available Stock: {item.plants.stock}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQuantity.mutate({
                        id: item.id,
                        quantity: item.quantity - 1,
                        maxStock: item.plants.stock,
                      })
                    }
                    className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    disabled={item.quantity <= 1 || processing}
                  >
                    −
                  </button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity.mutate({
                        id: item.id,
                        quantity: item.quantity + 1,
                        maxStock: item.plants.stock,
                      })
                    }
                    className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    disabled={processing}
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem.mutate(item.id)}
                    className="text-red-500 hover:underline ml-3"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-6 text-lg font-semibold">
            <span>Total: ₹{total.toFixed(2)}</span>
            <button
              onClick={() => setShowPayment(true)}
              disabled={processing}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow"
            >
              {processing ? "Processing..." : "Proceed to Payment"}
            </button>
          </div>
        </>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4 text-green-700">💳 Card Payment</h2>

            <input
              type="text"
              placeholder="Card Number"
              value={card.number}
              onChange={(e) => setCard({ ...card, number: e.target.value })}
              className="w-full border p-2 rounded mb-3"
            />
            <input
              type="text"
              placeholder="Cardholder Name"
              value={card.name}
              onChange={(e) => setCard({ ...card, name: e.target.value })}
              className="w-full border p-2 rounded mb-3"
            />
            <div className="flex gap-3 mb-3">
              <input
                type="text"
                placeholder="MM/YY"
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                className="w-1/2 border p-2 rounded"
              />
              <input
                type="password"
                placeholder="CVV"
                value={card.cvv}
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                className="w-1/2 border p-2 rounded"
              />
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setShowPayment(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPayment}
                disabled={processing}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                {processing ? "Processing..." : `Pay ₹${total.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
