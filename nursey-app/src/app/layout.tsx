"use client";

import { Provider, useDispatch } from "react-redux";
import { store, type AppDispatch } from "@/store/store";
import { restoreSession } from "@/store/authSlice";
import Navbar from "../component/Navbar";
import Footer from "@/component/Footer";
import "./globals.css";

import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { CartProvider } from "@/Context/CartContext"; // 🛒 Import Cart Context

// ✅ Restores Supabase session on app load
function SessionRestorer() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return null;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="en">
      <body className="bg-gray-50">
        {/* 🏗️ Redux Store */}
        <Provider store={store}>
          {/* ⚙️ React Query */}
          <QueryClientProvider client={queryClient}>
            {/* 🛒 Cart Context Provider */}
            <CartProvider>
              {/* 🔄 Restore Supabase Session */}
              <SessionRestorer />

              {/* 🌿 Global Navbar */}
              <Navbar />

              {/* 📦 Main Page Content */}
              <main className="pt-0">{children}</main>

              {/* 🌱 Footer */}
              <Footer />
            </CartProvider>

            {/* 🧠 React Query Devtools (for debugging) */}
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </Provider>
      </body>
    </html>
  );
}
