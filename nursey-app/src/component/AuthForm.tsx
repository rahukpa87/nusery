// "use client";

// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { AppDispatch, RootState } from "@/store/store";
// import { signUpUser, loginUser } from "@/store/authSlice";
// import { useRouter } from "next/navigation";

// interface AuthFormProps {
//   type?: "login" | "signup";
// }

// export default function AuthForm({ type = "login" }: AuthFormProps) {
//   const [isLogin, setIsLogin] = useState(type === "login");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");

//   const dispatch = useDispatch<AppDispatch>();
//   const { loading, error } = useSelector((state: RootState) => state.auth);
//   const router = useRouter();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (isLogin) {
//       // ✅ Handle login
//       const result = await dispatch(loginUser({ email, password }));

//       if (loginUser.fulfilled.match(result)) {
//         const { profile } = result.payload;

//         // ✅ Redirect based on role
//         if (profile?.role === "super_admin") {
//           router.push("/superadmin");
//         } else if (profile?.role === "nursery_admin") {
//           router.push("/nurseryadmin");
//         } else {
//           router.push("/home");
//         }
//       }
//     } else {
//       // ✅ Handle signup
//       const result = await dispatch(signUpUser({ email, password, full_name: fullName }));

//       if (signUpUser.fulfilled.match(result)) {
//         router.push("/home");
//       }
//     }
//   };

//   return (
//     <div className="max-w-sm mx-auto mt-16 p-8 border rounded-2xl shadow-lg bg-white">
//       <h1 className="text-3xl font-bold mb-6 text-center text-green-700">
//         {isLogin ? "Welcome Back 👋" : "Create Your Account 🌱"}
//       </h1>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {!isLogin && (
//           <div>
//             <label className="block text-sm font-medium text-gray-600 mb-1">
//               Full Name
//             </label>
//             <input
//               type="text"
//               placeholder="John Doe"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               required
//               className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>
//         )}

//         <div>
//           <label className="block text-sm font-medium text-gray-600 mb-1">
//             Email Address
//           </label>
//           <input
//             type="email"
//             placeholder="you@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-600 mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             placeholder="••••••••"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//         </div>

//         {error && (
//           <p className="text-red-500 text-center text-sm mt-2">{error}</p>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all disabled:opacity-50"
//         >
//           {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
//         </button>
//       </form>

//       <p
//         onClick={() => setIsLogin(!isLogin)}
//         className="text-sm mt-6 text-center text-green-700 cursor-pointer hover:underline"
//       >
//         {isLogin
//           ? "Don’t have an account? Sign up here"
//           : "Already have an account? Login here"}
//       </p>
//     </div>
//   );
// }
