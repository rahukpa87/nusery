"use client";

import Image from "next/image";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { loginUser } from "@/store/authSlice";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await dispatch(loginUser({ email, password }));

    if (loginUser.fulfilled.match(result)) {
      const user = result.payload;

      if (user.role === "super_admin") {
        router.push("/super-dashboard");
      } else if (user.role === "nursery_admin") {
        router.push("/nursery-dashboard");
      } else {
        alert("⚠️ Only admins can log in here.");
        router.push("/auth/user-login");
      }
    } else {
      alert("❌ Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="w-[900px] h-[550px] bg-white rounded-3xl shadow-lg flex overflow-hidden">
        {/* 🌿 Left Section - Image with Overlay */}
        <div className="relative w-1/2">
          <Image
            src="/image/image1.webp"
            alt="Admin Dashboard Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white p-8">
            <h1 className="text-4xl font-bold mb-3 tracking-wide">
              ADMIN PANEL
            </h1>
            <p className="text-center text-sm text-gray-200 max-w-xs">
              Manage nurseries, plants, and users — keep your ecosystem thriving 
            </p>
          </div>
        </div>

        {/* 🌱 Right Section - Login Form */}
        <div className="w-1/2 flex flex-col justify-center p-10">
          <h2 className="text-3xl font-semibold text-green-700 mb-2 text-center">
            Plantflix Admin
          </h2>
          <p className="text-gray-500 mb-6 text-center">
            Welcome back, Admin 👩‍🌾
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {error && (
              <p className="text-red-500 text-center text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-sm text-center mt-6 text-gray-600">
            Not an admin?{" "}
            <span
              onClick={() => router.push("/auth/user-login")}
              className="text-green-700 font-medium cursor-pointer hover:underline"
            >
              Go to User Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
