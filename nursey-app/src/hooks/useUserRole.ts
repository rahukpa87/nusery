// "use client";
// import { useEffect, useState } from "react";
// import { supabase } from "../../supabaseClinet";

// export function useUserRole() {
//   const [role, setRole] = useState<string | null>(null);
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     let isMounted = true;

//     async function fetchRole() {
//       try {
//         setLoading(true);

//         // ✅ Get current authenticated user
//         const { data: { user }, error: userError } = await supabase.auth.getUser();
//         if (userError) throw userError;

//         if (user) {
//           setUser(user);

//           // ✅ Fetch the role from the "profiles" table
//           const { data, error: profileError } = await supabase
//             .from("profiles")
//             .select("role")
//             .eq("id", user.id)
//             .single();

//           if (profileError) throw profileError;

//           if (isMounted) setRole(data?.role || null);
//         } else {
//           if (isMounted) setRole(null);
//         }
//       } catch (err: any) {
//         if (isMounted) setError(err.message);
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     }

//     fetchRole();

//     // ✅ Listen for auth state changes (login/logout)
//     const { data: subscription } = supabase.auth.onAuthStateChange(() => {
//       fetchRole();
//     });

//     return () => {
//       isMounted = false;
//       subscription?.subscription.unsubscribe();
//     };
//   }, []);

//   return { role, user, loading, error };
// }
