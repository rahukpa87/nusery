"use client";

import { usePathname } from "next/navigation";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  const pathname = usePathname();

  //  Routes where Footer should be hidden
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
    <footer className="bg-[#064e3b] text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
        
        <div className="flex flex-col justify-between gap-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span>🌿 PlantFlix</span>
          </div>

          <div className="flex gap-3">
            <a
              href="#"
              className="p-2 bg-green-800 rounded-full hover:bg-green-600 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 bg-green-800 rounded-full hover:bg-green-600 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-2 bg-green-800 rounded-full hover:bg-green-600 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-2 bg-green-800 rounded-full hover:bg-green-600 transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="p-2 bg-green-800 rounded-full hover:bg-green-600 transition"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* 📄 Center: Navigation Links */}
        <div className="flex flex-col justify-between gap-6 text-center md:text-left">
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <a href="#" className="text-sm hover:underline">
              About Us
            </a>
            <a href="#" className="text-sm hover:underline">
              Contact Us
            </a>
            <a href="#" className="text-sm hover:underline">
              Shop
            </a>
            <a href="#" className="text-sm hover:underline">
              My Order
            </a>
          </div>
        </div>

        {/*Right: Email Subscription */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-medium mb-2">Subscribe to PlantFlix</h3>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-black bg-white rounded-l focus:outline-none"
              />
              <button className="bg-green-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 transition">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*Bottom Line */}
      <div className="text-center text-xs mt-10 text-green-100 border-t border-green-500 pt-6">
        © PlantFlix Inc.
      </div>
    </footer>
  );
}
