"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../../supabaseClinet";
import Image from "next/image";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role: "user" },
          emailRedirectTo: `${window.location.origin}/auth/user-login`,
        },
      });

      if (error) throw error;

      localStorage.setItem("signup_full_name", fullName);
      alert("✅ Please check your email to confirm your account.");
      router.push("/auth/user-login");
    } catch (err: any) {
      console.error("Signup error:", err);
      setError(err.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="w-[900px] h-[550px] bg-white rounded-3xl shadow-lg flex overflow-hidden">
        {/* 🌿 Left Section - Image with Logo Overlay */}
        <div className="relative w-1/2">
          <Image
            src="/image/image1.webp" // ✅ Put your uploaded file in /public folder
            alt="Signup Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white">
            {/* <div className="bg-white/20 p-6 rounded-full backdrop-blur-sm mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="white"
                className="w-16 h-16"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2.25v19.5m0 0l-6-6m6 6l6-6"
                />
              </svg>
            </div> */}
            <h1 className="text-3xl font-semibold tracking-wide">Welcome!</h1>
            <p className="text-gray-100 text-sm mt-2 px-8 text-center">
              Join our green community and grow with us 
            </p>
          </div>
        </div>

        {/* 🌱 Right Section - Signup Form */}
        <div className="w-1/2 flex flex-col justify-center px-10 bg-white">
          <h2 className="text-3xl font-semibold text-green-700 mb-6 text-center">
            Create Account
          </h2>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-red-500 text-center text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="text-sm text-center mt-6 text-gray-600">
            Already have an account?{" "}
            <span
              className="text-green-700 font-medium cursor-pointer hover:underline"
              onClick={() => router.push("/auth/user-login")}
            >
              Log In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
