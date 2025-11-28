"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClinet";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    const { data, error } = await supabase
      .from("orders")
      .select(`
        id,
        total_amount,
        status,
        payment_method,
        payment_status,
        created_at,
        order_items (
          id,
          quantity,
          price,
          plant_id,
          plants:plant_id (
            name,
            image_url_1
          )
        )
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching orders:", error.message);
    setOrders(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading orders...
      </div>
    );

  if (!orders.length)
    return (
      <div className="flex items-center justify-center h-screen text-gray-400">
        No orders found.
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Your Orders</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="border rounded-lg p-4 mb-6 shadow-sm bg-white"
        >
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-lg">Order #{order.id.slice(0, 8)}</p>
            <p
              className={`text-sm px-3 py-1 rounded-full ${
                order.status === "delivered"
                  ? "bg-green-100 text-green-700"
                  : order.status === "processing"
                  ? "bg-yellow-100 text-yellow-700"
                  : order.status === "paid"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {order.status}
            </p>
          </div>

          <p className="text-sm text-gray-500 mb-4">
            Payment: {order.payment_method} ({order.payment_status})
          </p>

          <div className="space-y-2">
            {order.order_items?.map((item: any, i: number) => (
              <div
                key={i}
                className="flex items-center gap-4 border-b pb-2 last:border-none"
              >
                {item.plants ? (
                  <>
                    <img
                      src={item.plants.image_url_1}
                      alt={item.plants.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium">{item.plants.name}</p>
                      <p className="text-sm text-gray-500">
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-gray-400 text-sm">
                    Plant details not available
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 text-right font-semibold">
            Total: ₹{order.total_amount}
          </div>
        </div>
      ))}
    </div>
  );
}
