import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";

const STATUS_OPTIONS = ["placed", "preparing", "out_for_delivery", "delivered", "cancelled"];

const STATUS_LABELS = {
  placed: "Placed",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/orders");
      setOrders(data.orders);
    } catch {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const { data } = await api.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
      setOrders((prev) => prev.map((o) => (o._id === orderId ? data.order : o)));
      toast.success("Order status updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <p className="text-ink/50">Loading orders...</p>;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink mb-6">Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-card border border-ink/10 p-10 text-center text-ink/60">
          No orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-card border border-ink/10 p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-semibold text-ink">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-ink/50 mt-0.5">
                    {order.user?.name} · {order.user?.email}
                  </p>
                  <p className="text-xs text-ink/40 mt-0.5">
                    {new Date(order.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
                <select
                  value={order.orderStatus}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  disabled={updatingId === order._id}
                  className="text-sm font-medium border border-ink/15 rounded-card px-3 py-1.5 focus:border-accent outline-none bg-white"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-sm text-ink/70 mb-2">
                {order.items.map((item, idx) => (
                  <span key={idx}>
                    {item.name} ×{item.quantity}
                    {idx < order.items.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/50">
                  {order.deliveryAddress.street}, {order.deliveryAddress.city} - {order.deliveryAddress.pincode} ·{" "}
                  {order.deliveryAddress.phone}
                </span>
                <span className="font-display font-semibold text-ink">₹{order.totalAmount}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
