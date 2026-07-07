import { useEffect, useState } from "react";
import { FiPackage, FiShoppingBag, FiDollarSign, FiClock } from "react-icons/fi";
import api from "../api/axios";

const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="bg-white rounded-card p-5 border border-ink/10">
    <div className={`w-10 h-10 rounded-card flex items-center justify-center mb-3 ${accent}`}>
      <Icon size={18} className="text-white" />
    </div>
    <p className="text-2xl font-display font-semibold text-ink">{value}</p>
    <p className="text-sm text-ink/50 mt-0.5">{label}</p>
  </div>
);

const STATUS_LABELS = {
  placed: "Placed",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const Dashboard = () => {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [foodRes, orderRes] = await Promise.all([
          api.get("/food/admin/all"),
          api.get("/orders"),
        ]);
        setFoods(foodRes.data.foods);
        setOrders(orderRes.data.orders);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrders = orders.filter((o) => !["delivered", "cancelled"].includes(o.orderStatus));

  if (loading) {
    return <div className="text-ink/50">Loading dashboard...</div>;
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={FiPackage} label="Food items" value={foods.length} accent="bg-accent" />
        <StatCard icon={FiShoppingBag} label="Total orders" value={orders.length} accent="bg-success" />
        <StatCard icon={FiClock} label="Pending orders" value={pendingOrders.length} accent="bg-warn" />
        <StatCard icon={FiDollarSign} label="Revenue" value={`₹${totalRevenue}`} accent="bg-ink" />
      </div>

      <div className="bg-white rounded-card border border-ink/10 p-5">
        <h2 className="font-display font-semibold text-ink mb-4">Recent orders</h2>
        {orders.length === 0 ? (
          <p className="text-sm text-ink/50">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-ink/40 border-b border-ink/10">
                  <th className="pb-2 font-medium">Order</th>
                  <th className="pb-2 font-medium">Customer</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 8).map((order) => (
                  <tr key={order._id} className="border-b border-ink/5 last:border-0">
                    <td className="py-2.5 font-medium text-ink">#{order._id.slice(-8).toUpperCase()}</td>
                    <td className="py-2.5 text-ink/70">{order.user?.name || "—"}</td>
                    <td className="py-2.5 text-ink/70">{STATUS_LABELS[order.orderStatus]}</td>
                    <td className="py-2.5 text-right font-medium text-ink">₹{order.totalAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
