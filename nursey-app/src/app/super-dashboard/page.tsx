"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import ProtectedRoute from "@/component/ProctectedRoute";
import { supabase } from "../../../supabaseClinet";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { logoutUserAsync } from "@/store/authSlice";
import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


  //  FETCH DASHBOARD DATA

const fetchDashboardData = async () => {
  const { count: nurseryCount } = await supabase
    .from("nurseries")
    .select("*", { count: "exact", head: true });

  const { data: orders, count: orderCount } = await supabase
    .from("orders")
    .select("id, total_amount, nursery_id, status", { count: "exact" });

  let { data: settings, error: settingsError } = await supabase
    .from("settings")
    .select("commission_rate")
    .single();

  if (settingsError && settingsError.code === "PGRST116") {
    const { data: newSettings } = await supabase
      .from("settings")
      .insert({ commission_rate: 10 })
      .select("commission_rate")
      .single();
    settings = newSettings;
  }

  const currentRate = settings?.commission_rate || 0;

  const totalCommission =
    orders?.reduce(
      (sum, o) => sum + (o.total_amount || 0) * (currentRate / 100),
      0
    ) || 0;

  const { data: nurseryData } = await supabase
    .from("nurseries")
    .select("id, name");

  const salesByNursery =
    nurseryData?.map((n) => {
      const sales = orders
        ?.filter((o) => o.nursery_id === n.id)
        .reduce((sum, o) => sum + (o.total_amount || 0), 0);
      return { name: n.name, sales: sales || 0 };
    }) || [];

  const topNurseries = salesByNursery
    .filter((n) => typeof n.sales === "number")
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 5);

  const statusMap: Record<string, number> = {};
  orders?.forEach((o) => {
    statusMap[o.status] = (statusMap[o.status] || 0) + 1;
  });

  const orderStats = Object.keys(statusMap).map((status) => ({
    name: status,
    value: statusMap[status],
  }));

  const { data: recent } = await supabase
    .from("orders")
    .select("id, total_amount, status, created_at")
    .order("created_at", { ascending: false })
    .limit(5);

  return {
    totalNurseries: nurseryCount || 0,
    totalOrders: orderCount || 0,
    commissionRate: currentRate,
    totalCommission,
    topNurseries,
    orderStats,
    recentOrders: recent || [],
  };
};


  //  UPDATE COMMISSION RATE

const updateCommissionRate = async (rate: number) => {
  const { error } = await supabase
    .from("settings")
    .upsert({ id: 1, commission_rate: rate });

  if (error) throw new Error(error.message);
};


  //  COMPONENT

export default function SuperDashboardPage() {
  const queryClient = useQueryClient();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const COLORS = ["#34d399", "#60a5fa", "#fbbf24", "#f87171"];

  const { data, isLoading, isError } = useQuery({
    queryKey: ["super-dashboard"],
    queryFn: fetchDashboardData,
  });

  const [commissionRate, setCommissionRate] = useState(0);

  const { mutate, isPending: updating } = useMutation({
    mutationFn: updateCommissionRate,
    onSuccess: () => {
      alert("Commission rate updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["super-dashboard"] });
    },
    onError: (err: any) => alert("❌ Failed to update: " + err.message),
  });

  useEffect(() => {
    if (data?.commissionRate) setCommissionRate(data.commissionRate);
  }, [data]);

  // Logout handler
  const handleLogout = async () => {
    await dispatch(logoutUserAsync());
    router.push("/"); // redirect to home/login
  };

  if (isLoading)
    return <div className="text-center mt-0 text-gray-600">Loading dashboard...</div>;

  if (isError || !data)
    return <div className="text-center mt-0 text-red-500">Failed to load dashboard data.</div>;

  const {
    totalNurseries,
    totalOrders,
    totalCommission,
    topNurseries,
    orderStats,
    recentOrders,
  } = data;

  return (
    <ProtectedRoute role="super_admin">
      <div className="max-w-7xl mx-auto mt-0 p-8 bg-white shadow-xl rounded-xl">
        {/* Header with Logout */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-green-700">
           Super Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold"
          >
            Logout
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard title="Nurseries" value={totalNurseries} color="green" />
          <StatCard title="Orders" value={totalOrders} color="blue" />
          <StatCard
            title="Commission"
            value={`₹${totalCommission.toFixed(2)}`}
            color="yellow"
          />
          <StatCard title="Rate" value={`${commissionRate}%`} color="gray" />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <ChartCard title="Top Nurseries by Sales">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topNurseries}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#34d399" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title=" Order Status Breakdown">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={orderStats}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                  dataKey="value"
                >
                  {orderStats.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Update Commission */}
        <div className="mt-10 p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
             Update Commission Rate
          </h2>
          <div className="flex items-center gap-4">
            <input
              type="number"
              value={commissionRate}
              onChange={(e) => setCommissionRate(Number(e.target.value))}
              className="border p-2 rounded w-24 text-center"
            />
            <span className="text-gray-600">%</span>
            <button
              onClick={() => mutate(commissionRate)}
              disabled={updating}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow"
            >
              {updating ? "Updating..." : "Save Rate"}
            </button>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="mt-10 p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            🧾 Recent Orders
          </h2>
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Order ID</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="px-4 py-2">{o.id}</td>
                  <td className="px-4 py-2 capitalize">{o.status}</td>
                  <td className="px-4 py-2">₹{o.total_amount}</td>
                  <td className="px-4 py-2">
                    {new Date(o.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedRoute>
  );
}


    // Reusable Components
function StatCard({ title, value, color }: { title: string; value: string | number; color: string }) {
  return (
    <div className={`bg-${color}-100 p-6 rounded-lg text-center shadow`}>
      <h2 className={`text-lg font-semibold text-${color}-800`}>{title}</h2>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 border rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">{title}</h2>
      {children}
    </div>
  );
}
