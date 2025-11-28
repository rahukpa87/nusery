"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { logoutUserAsync } from "@/store/authSlice";
import { useEffect, useState } from "react";
import { fetchCartAsync } from "@/store/cartSlice";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAppSelector((state) => state.auth);
  const cartItems = useAppSelector((state) => state.cart.items);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    if (user) dispatch(fetchCartAsync());
  }, [user, dispatch]);

  const handleLogout = async () => {
    await dispatch(logoutUserAsync());
    router.push("/");
  };

  
  const hiddenRoutes = [
    "/auth/user-login",
    "/auth/user-signup",
    "/auth/admin-login",
    "/super-dashboard",
    "/nursery-dashboard",
    "/nursery/plants",
  ];
  if (hiddenRoutes.includes(pathname)) return null;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black p-4 text-white shadow-md flex items-center justify-between">
      
      <h1
        onClick={() => router.push("/")}
        className="text-xl font-bold cursor-pointer"
      >
        🌿 PlantFlix
      </h1>

     
      <div className="flex-1 flex justify-center items-center gap-6">
        <Link href="/" className="hover:text-green-400 transition">Home</Link>
        <Link href="/about" className="hover:text-green-400 transition">About Us</Link>
        <Link href="/plants" className="hover:text-green-400 transition">Shop</Link>
        <Link href="/Contact" className="hover:text-green-400 transition">Contact Us</Link>
        <Link href="/orders" className="hover:text-green-400 transition">My Orders</Link>

        {/* Cart */}
        {user && (
          <Link
            href="/cart"
            className="relative hover:text-green-400 px-3 py-2 rounded-lg text-white font-semibold flex items-center gap-2 transition"
          >
             Cart
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems.reduce((total, item) => total + (item.quantity || 0), 0)}
              </span>
            )}
          </Link>
        )}
      </div>

     
      <div className="ml-4 relative">
        {!user ? (
          <div>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="bg-green-800 px-4 py-2 rounded-lg text-white font-semibold transition"
            >
              Account ⬇️
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-gray-700 rounded-lg shadow-lg z-50">
                <Link
                  href="/auth/user-login"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  User Login
                </Link>
                <Link
                  href="/auth/user-signup"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  User Signup
                </Link>
                <Link
                  href="/auth/admin-login"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  Admin Login
                </Link>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

