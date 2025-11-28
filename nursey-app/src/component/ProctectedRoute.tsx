"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

interface ProtectedRouteProps {
  role?: "super_admin" | "nursery_admin" | "user";
  children: React.ReactNode;
}

export default function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const router = useRouter();
  const { user, loading } = useSelector((state: RootState) => state.auth);
  const redirecting = useRef(false); 

  useEffect(() => {
    if (loading || redirecting.current) return;

    if (!user) {
      redirecting.current = true;
      router.replace("/login");
      return;
    }

    if (role && user.role !== role) {
      redirecting.current = true;
      alert("You do not have permission to access this page.");

      if (user.role === "super_admin") router.replace("/super-dashboard");
      else if (user.role === "nursery_admin") router.replace("/nursery-dashboard");
      else router.replace("/home");
    }
  }, [user, loading, role, router]);

  if (loading)
    return (
      <div className="text-center mt-20 text-gray-500">Checking access...</div>
    );

  return <>{children}</>;
}
