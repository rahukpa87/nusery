"use client";

import Image from "next/image";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { loginUser } from "@/store/authSlice";
import { useRouter } from "next/navigation";

export default function UserLogin() {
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
      if (user.role === "user") router.push("/");
      else {
        alert("Admins must log in from the admin login page.");
        router.push("/admin-login");
      }
    } else {
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="w-[900px] h-[550px] bg-white rounded-3xl shadow-lg flex overflow-hidden">
        {/* Left Section with Image */}
        <div className="relative w-1/2">
          <Image
            src="/image/image1.webp" // ✅ your uploaded image (place it in /public)
            alt="Login Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white p-8">
            <h1 className="text-4xl font-bold mb-2">Login</h1>
            {/* <p className="text-center text-sm text-gray-200 max-w-xs">
              Lorem ipsum dolor sit amet consectetur adipiscing.
            </p> */}
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="w-1/2 flex flex-col justify-center p-10">
          <h2 className="text-3xl font-semibold text-green-700 mb-2">Welcome</h2>
          <p className="text-gray-500 mb-6">Log in to your account</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-sm text-center mt-6 text-gray-600">
            Don’t have an account?{" "}
            <span
              className="text-green-700 font-medium cursor-pointer hover:underline"
              onClick={() => router.push("/auth/user-signup")}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
