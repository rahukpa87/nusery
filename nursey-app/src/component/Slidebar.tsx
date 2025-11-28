// "use client";
// import Link from "next/link";
// import { useUserRole } from "@/hooks/useUserRole";
// import { LogOut, Leaf, Home, Settings } from "lucide-react";

// export default function Sidebar() {
//   const { role } = useUserRole();

//   return (
//     <aside className="w-64 bg-white shadow-lg flex flex-col p-4">
//       <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
//         <Leaf className="text-green-500" /> PlantFlix
//       </h1>

//       <nav className="space-y-3">
//         <Link href="/dashboard" className="flex items-center gap-2 hover:text-green-600">
//           <Home size={18} /> Dashboard
//         </Link>

//         {role === "nursery_admin" && (
//           <>
//             <Link href="/dashboard/plants" className="block hover:text-green-600">🌱 Plants</Link>
//             <Link href="/dashboard/orders" className="block hover:text-green-600">🛒 Orders</Link>
//           </>
//         )}

//         {role === "super_admin" && (
//           <>
//             <Link href="/dashboard/nurseries" className="block hover:text-green-600">🏡 Nurseries</Link>
//             <Link href="/dashboard/commission" className="block hover:text-green-600">💰 Commission</Link>
//             <Link href="/dashboard/users" className="block hover:text-green-600">👥 Users</Link>
//           </>
//         )}
//       </nav>

//       <div className="mt-auto pt-4 border-t">
//         <button className="flex items-center gap-2 text-red-600 hover:text-red-800">
//           <LogOut size={18} /> Logout
//         </button>
//       </div>
//     </aside>
//   );
// }
