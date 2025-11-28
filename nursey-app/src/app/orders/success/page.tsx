"use client";

// import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <div className="text-green-500 text-6xl mb-4">✓</div>
      <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
      <p className="text-gray-500 mb-6">
        Thank you for your purchase. You can track your order in your account.
      </p>
      {/* <Link
        href="/orders"
        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
      >
        View My Orders
      </Link> */}
    </div>
  );
}
