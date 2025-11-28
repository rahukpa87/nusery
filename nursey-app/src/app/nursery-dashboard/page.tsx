"use client";

import { Fragment, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { supabase } from "../../../supabaseClinet";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/component/ProctectedRoute";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutUserAsync } from "@/store/authSlice";

export default function NurseryDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    contact_email: "",
  });

  // const COMMISSION_RATE = 0.10;

  // Logout
  const handleLogout = async () => {
    await dispatch(logoutUserAsync());
    router.push("/");
  };

  // Fetch or create nursery
  const nurseryQuery = useQuery({
    queryKey: ["nursery", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;

      const { data, error } = await supabase
        .from("nurseries")
        .select("*")
        .eq("owner_id", user.id)
        .single();

      if (error && error.code !== "PGRST116") throw error;

      if (!data) {
        const { data: created, error: createError } = await supabase
          .from("nurseries")
          .insert([
            {
              name: `${user.email?.split("@")[0]}'s Nursery`,
              location: "Unknown Location",
              contact_email: user.email,
              owner_id: user.id,
            },
          ])
          .select()
          .single();

        if (createError) throw createError;
        return created;
      }

      return data;
    },
    enabled: !!user?.id,
  });

  const nursery = nurseryQuery.data;

  // Fetch orders
  const ordersQuery = useQuery({
    queryKey: ["orders", nursery?.id],
    queryFn: async () => {
      if (!nursery?.id) return [];
      const { data, error } = await supabase
        .from("orders")
        .select(`
          id, total_amount, status, created_at, user_id,
          profiles(email),
          order_items(quantity, price, plants(name))
        `)
        .eq("nursery_id", nursery.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data ?? [];
    },
    enabled: !!nursery?.id,
  });

  const handleToggleItems = (orderId: string) => {
    setExpandedOrder((prev) => (prev === orderId ? null : orderId));
  };

  // Update order status
  const updateStatusMutation = useMutation({
    mutationFn: async ({ orderId, newStatus }: { orderId: string; newStatus: string }) => {
      const { error } = await supabase
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);
      if (error) throw error;
      return { orderId, newStatus };
    },
    onSuccess: ({ orderId, newStatus }) => {
      queryClient.setQueryData(["orders", nursery?.id], (old: any) =>
        old?.map((o: any) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      alert(` Order updated to "${newStatus}"`);
    },
  });

  // Edit nursery info
  const handleEditToggle = () => {
    if (!nursery) return;
    setFormData({
      name: nursery.name ?? "",
      location: nursery.location ?? "",
      contact_email: nursery.contact_email ?? "",
    });
    setIsEditing(true);
  };

  const updateNurseryMutation = useMutation({
    mutationFn: async () => {
      if (!nursery) throw new Error("Nursery not found");
      const { data, error } = await supabase
        .from("nurseries")
        .update(formData)
        .eq("id", nursery.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["nursery", user?.id], updated);
      setIsEditing(false);
      alert(" Nursery info updated!");
    },
  });

  if (nurseryQuery.isLoading)
    return <p className="text-center mt-10 text-gray-500">Loading nursery...</p>;
  if (nurseryQuery.isError)
    return <p className="text-center text-red-500">Error loading nursery data.</p>;

  return (
    <ProtectedRoute role="nursery_admin">
      <div className="max-w-6xl mx-auto mt-4 p-4 bg-white rounded-xl shadow-lg space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-green-700">Nursery Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold"
          >
            Logout
          </button>
        </div>

        {/* Nursery Info */}
        <div className="border-b pb-6 space-y-4">
          {!isEditing ? (
            <>
              <p><strong>Name:</strong> {nursery?.name ?? "Unknown"}</p>
              <p><strong>Location:</strong> {nursery?.location ?? "Unknown"}</p>
              <p><strong>Contact:</strong> {nursery?.contact_email ?? "Unknown"}</p>
              <p>
                <strong>Created:</strong>{" "}
                {nursery?.created_at ? new Date(nursery.created_at).toLocaleString() : "Unknown"}
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={handleEditToggle}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                >
                  Edit Info
                </button>
                <button
                  onClick={() => router.push("/nursery/plants")}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  Manage Plants
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <input
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="Nursery Name"
              />
              <input
                name="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="Location"
              />
              <input
                name="contact_email"
                value={formData.contact_email}
                onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                placeholder="Contact Email"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => updateNurseryMutation.mutate()}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                   Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
                >
                   Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Orders */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-4 text-center">🧾 Orders</h2>
          {ordersQuery.isLoading ? (
            <p className="text-gray-500 text-center">Loading orders...</p>
          ) : !ordersQuery.data || ordersQuery.data.length === 0 ? (
            <p className="text-gray-500 text-center">No orders yet.</p>
          ) : (
            <table className="w-full border border-gray-300 text-left rounded-lg overflow-hidden">
              <thead className="bg-green-100">
                <tr>
                  <th className="p-3 border">User</th>
                  <th className="p-3 border">Total</th>
                  <th className="p-3 border">Status</th>
                  <th className="p-3 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {ordersQuery.data.map((order: any) => (
                  <Fragment key={order.id}>
                    <tr>
                      <td className="p-3 border">{order.profiles?.email ?? "Unknown"}</td>
                      <td className="p-3 border">₹{order.total_amount ?? 0}</td>
                      <td className="p-3 border">{order.status ?? "Unknown"}</td>
                      <td className="p-3 border flex gap-2">
                        <select
                          value={order.status ?? ""}
                          onChange={(e) => {
                            if (order.status === "delivered") return;
                            updateStatusMutation.mutate({
                              orderId: order.id,
                              newStatus: e.target.value,
                            });
                          }}
                          disabled={order.status === "delivered"}
                          className={`border rounded px-2 py-1 ${
                            order.status === "delivered" ? "bg-gray-200 cursor-not-allowed" : ""
                          }`}
                        >
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                        <button
                          onClick={() => handleToggleItems(order.id)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                        >
                          {expandedOrder === order.id ? "Hide Items" : "View Items"}
                        </button>
                      </td>
                    </tr>
                    {expandedOrder === order.id && (
                      <tr>
                        <td colSpan={4} className="bg-gray-50 p-4 border-t">
                          {order.order_items && order.order_items.length > 0 ? (
                            <table className="w-full text-sm border">
                              <thead className="bg-gray-100">
                                <tr>
                                  <th className="p-2 border">Plant</th>
                                  <th className="p-2 border">Qty</th>
                                  <th className="p-2 border">Price</th>
                                </tr>
                              </thead>
                              <tbody>
                                {order.order_items.map((item: any,index: number) => (
                                  <tr key={`${item.plant_id}-${index}`}>
                                    <td className="p-2 border">{item.plants?.name ?? "Unknown"}</td>
                                    <td className="p-2 border">{item.quantity ?? 0}</td>
                                    <td className="p-2 border">₹{item.price ?? 0}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          ) : (
                            <p className="text-gray-500">No items found.</p>
                          )}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
