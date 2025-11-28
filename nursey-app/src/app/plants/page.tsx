"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../../supabaseClinet";
import Link from "next/link";

interface Plant {
  id: string;
  name: string;
  price: number;
  category?: string | null;
  image_url_1?: string | null;
}

async function fetchPlants(): Promise<Plant[]> {
  const { data, error } = await supabase.from("plants").select("*");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export default function PlantsPage() {
  const [user, setUser] = useState<any>(null);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    fetchUser();
  }, []);

  const {
    data: plants = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["plants"],
    queryFn: fetchPlants,
  });

  const categoryCounts = plants.reduce((acc: Record<string, number>, plant) => {
    const cat = plant.category || "Others";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const categories = ["All", ...Object.keys(categoryCounts)];

  const filteredPlants = plants.filter((p) => {
    const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
    const categoryMatch =
      selectedCategory === "All" || p.category === selectedCategory;
    return priceMatch && categoryMatch;
  });

  if (isLoading)
    return <p className="text-center mt-20 text-green-600">Loading plants...</p>;

  if (isError)
    return (
      <p className="text-center mt-20 text-red-500">
        Failed to load plants: {(error as Error).message}
      </p>
    );

  return (
    <div className="pt-25 flex flex-col md:flex-row p-10 bg-gray-100 min-h-screen">
      {/* Sidebar Filters */}
      <div className="w-full md:w-1/4 pr-8">
        {/* Prices */}
        <h2 className="text-xl font-semibold text-green-700 mb-3">PRICES</h2>
        <input
          type="range"
          min="0"
          max="5000"
          step="50"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          className="w-full accent-green-600"
        />
        <p className="text-sm text-gray-700 mt-2">
          PRICE: ₹{priceRange[0]} - ₹{priceRange[1]}
        </p>

        {/* Divider Line */}
        <div className="border-t border-gray-300 my-6"></div>

        {/* Categories */}
        <h2 className="text-xl font-semibold text-green-700 mb-3">
          CATEGORIES
        </h2>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left py-1 transition ${
                  selectedCategory === cat
                    ? "text-green-700 font-semibold"
                    : "text-gray-700 hover:text-green-600"
                }`}
              >
                {cat}{" "}
                {cat !== "All" && (
                  <span className="text-sm text-gray-500 ml-1">
                    ({categoryCounts[cat] || 0})
                  </span>
                )}
                {cat === "All" && (
                  <span className="text-sm text-gray-500 ml-1">
                    ({plants.length})
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Vertical Divider */}
      <div className="hidden md:block w-px bg-gray-300 mx-6"></div>

      {/* Plants Grid */}
      <div className="w-full md:w-3/4">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center md:text-left">
           Explore Our Plants
        </h1>

        {filteredPlants.length === 0 ? (
          <p className="text-center text-gray-600">
            No plants found in this range.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredPlants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ================= Plant Card =================
function PlantCard({ plant, user }: { plant: Plant; user: any }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!user) return alert("⚠️ Please log in to add items to your cart.");
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-gray-50 shadow-md rounded-2xl overflow-hidden transition-transform hover:scale-[1.02]">
      <Link href={`/plants/${plant.id}`}>
        <img
          src={
            plant.image_url_1 ||
            "https://via.placeholder.com/400x300?text=No+Image"
          }
          alt={plant.name}
          className="w-full h-64 object-cover"
        />
      </Link>

      <div className="p-4 text-center">
        <Link href={`/plants/${plant.id}`}>
          <h3 className="text-gray-800 font-semibold text-lg hover:underline">
            {plant.name}
          </h3>
        </Link>
        <p className="text-green-600 font-bold text-xl mt-1">
          ₹{plant.price.toLocaleString("en-IN")}
        </p>
        <p className="text-gray-500 text-sm mt-1">
          {plant.category || "Uncategorized"}
        </p>
      </div>
    </div>
  );
}
