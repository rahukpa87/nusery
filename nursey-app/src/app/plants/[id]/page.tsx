"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../../../supabaseClinet";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { addToCartAsync } from "@/store/cartSlice";

// Fetch single plant by ID
async function fetchPlantById(id: string) {
  const { data, error } = await supabase
    .from("plants")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export default function PlantDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const [user, setUser] = useState<any>(null);
  const [currentImage, setCurrentImage] = useState(0);

  // Get logged-in user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    getUser();
  }, []);

  //  Fetch plant using React Query
  const { data: plant, isLoading, isError, error } = useQuery({
    queryKey: ["plant", id],
    queryFn: () => fetchPlantById(String(id)),
    enabled: !!id,
  });

  if (isLoading)
    return <p className="text-center mt-20 text-green-600">Loading...</p>;

  if (isError)
    return (
      <p className="text-center mt-20 text-red-500">
        Failed to load plant: {(error as Error).message}
      </p>
    );

  if (!plant)
    return <p className="text-center mt-20 text-gray-600">Plant not found</p>;

  const images = [plant.image_url_1, plant.image_url_2, plant.image_url_3].filter(Boolean);

  // Add to cart handler (dispatch Redux)
  const handleAddToCart = async () => {
    if (!user) {
      alert("⚠️ Please login to add items to your cart.");
      return;
    }
    try {
      await dispatch(addToCartAsync(plant)); 
      alert(`${plant.name} added to cart!`);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="pt-20 max-w-5xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold text-green-700 text-center mb-6">{plant.name}</h1>

      {/* Two-column layout */}
      <div className="flex flex-col md:flex-row gap-6">
        
        <div className="md:w-1/2 relative h-80 rounded-xl overflow-hidden shadow bg-gray-100">
          {images.length > 0 ? (
            <img
              src={images[currentImage]}
              alt={`${plant.name} main`}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              No Image Available
            </div>
          )}

          
          {images.length > 1 && (
            <>
              <button
                onClick={() => setCurrentImage(prev => prev === 0 ? images.length - 1 : prev - 1)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-3 py-1 rounded-full text-xl"
              >
                ‹
              </button>
              <button
                onClick={() => setCurrentImage(prev => prev === images.length - 1 ? 0 : prev + 1)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-3 py-1 rounded-full text-xl"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Right: Details */}
        <div className="md:w-1/2 flex flex-col justify-between">
          <div className="space-y-3 text-gray-800">
            <p><strong>Description:</strong> {plant.description || "No description available"}</p>
            <p><strong>Price:</strong> ₹{plant.price}</p>
            <p><strong>Stock:</strong> {plant.stock}</p>
          </div>

          <div className="mt-0 text-center md:text-left">
            <button
              onClick={handleAddToCart}
              disabled={!user}
              className={`px-8 py-3 rounded-lg text-lg font-semibold shadow transition ${
                user
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-400 text-gray-200 cursor-not-allowed"
              }`}
            >
              {user ? "🛒 Add to Cart" : "Login to Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
