"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../../supabaseClinet";

export default function ManagePlantsPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image_url_1: "",
    image_url_2: "",
    image_url_3: "",
  });
  const [isEditing, setIsEditing] = useState<string | null>(null);

  const queryClient = useQueryClient();
  const nurseryId =
    typeof window !== "undefined" ? localStorage.getItem("nursery_id") : null;

  // ✅ Fetch plants
  const {
    data: plants = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["plants", nurseryId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("plants")
        .select("*")
        .eq("nursery_id", nurseryId);
      if (error) throw error;
      return data || [];
    },
    // only run when nurseryId
    enabled: !!nurseryId, 
  });

  // Add / Update mutation
  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock || "0"),
        nursery_id: nurseryId,
      };

      if (!payload.name || !payload.price) {
        throw new Error("⚠️ Name and price are required.");
      }

      if (isEditing) {
        const { error } = await supabase
          .from("plants")
          .update(payload)
          .eq("id", isEditing);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("plants").insert([payload]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plants", nurseryId] });
      resetForm();
      alert(isEditing ? "Plant updated!" : " Plant added!");
    },
    onError: (err: any) => alert(err.message || "Failed to save plant."),
  });

  //  Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("plants").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plants", nurseryId] });
      alert("🗑️ Plant deleted successfully!");
    },
    onError: () => alert("Failed to delete plant."),
  });

  //  Helpers
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = () => saveMutation.mutate();

  const handleEdit = (plant: any) => {
    setForm({
      name: plant.name || "",
      description: plant.description || "",
      price: plant.price?.toString() || "",
      stock: plant.stock?.toString() || "",
      category: plant.category || "",
      image_url_1: plant.image_url_1 || "",
      image_url_2: plant.image_url_2 || "",
      image_url_3: plant.image_url_3 || "",
    });
    setIsEditing(plant.id);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this plant?")) {
      deleteMutation.mutate(id);
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      image_url_1: "",
      image_url_2: "",
      image_url_3: "",
    });
    setIsEditing(null);
  };

  // UI
  if (isLoading) return <p className="text-center mt-10">Loading plants...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">Error loading plants</p>;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
         Manage Plants
      </h1>

      {/* ➕ Add / Edit Form */}
      <div className="space-y-4 mb-8">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={(form as any)[key]}
            onChange={handleInput}
            placeholder={key.replace("_", " ")}
            className="w-full border px-3 py-2 rounded"
          />
        ))}

        <button
          onClick={handleSave}
          disabled={saveMutation.isPending}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full"
        >
          {saveMutation.isPending
            ? "⏳ Saving..."
            : isEditing
            ? "💾 Update Plant"
            : "➕ Add Plant"}
        </button>
      </div>

      {/* Plant List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {plants.length === 0 ? (
          <p className="text-gray-600 col-span-full text-center">
            No plants added yet.
          </p>
        ) : (
          plants.map((plant) => (
            <div
              key={plant.id}
              className="p-4 bg-green-50 rounded-lg shadow border hover:shadow-md transition"
            >
              <div className="flex gap-2 mb-3">
                {[plant.image_url_1, plant.image_url_2, plant.image_url_3]
                  .filter(Boolean)
                  .map((url: string, i: number) => (
                    <img
                      key={i}
                      src={url}
                      alt={plant.name}
                      className="w-1/3 h-24 object-cover rounded-md"
                    />
                  ))}
              </div>

              <h2 className="text-xl font-semibold text-green-800">
                {plant.name}
              </h2>
              <p className="text-sm text-gray-700">{plant.description}</p>
              <p>
                <strong>₹{plant.price}</strong> • {plant.stock} in stock
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Category: {plant.category}
              </p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleEdit(plant)}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-1 rounded"
                >
                   Edit
                </button>
                <button
                  onClick={() => handleDelete(plant.id)}
                  disabled={deleteMutation.isPending}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-1 rounded"
                >
                  {deleteMutation.isPending ? "Deleting..." : "🗑️ Delete"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
