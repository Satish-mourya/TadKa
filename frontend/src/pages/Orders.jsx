import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const STATUS_LABELS = {
  placed: "Order placed",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_COLORS = {
  placed: "bg-turmeric/20 text-turmeric",
  preparing: "bg-turmeric/20 text-turmeric",
  out_for_delivery: "bg-chili/15 text-chili",
  delivered: "bg-basil/15 text-basil",
  cancelled: "bg-charcoal/10 text-charcoal/50",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/my");
        setOrders(data.orders);
      } catch (error) {
        console.error("Failed to load orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="text-center py-24 text-charcoal/50">Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-3">No orders yet</h1>
        <p className="text-charcoal/60 mb-8">When you place an order, it'll show up here.</p>
        <Link
          to="/menu"
          className="inline-block bg-chili text-cream font-semibold px-6 py-3 rounded-card hover:bg-chili-dark transition-colors"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
      <h1 className="font-display text-4xl font-semibold text-charcoal mb-8">Your Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order._id}
            to={`/orders/${order._id}`}
            className="block bg-white border border-charcoal/10 rounded-card p-5 hover:border-chili/30 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="font-semibold text-charcoal text-sm">Order #{order._id.slice(-8).toUpperCase()}</p>
                <p className="text-xs text-charcoal/50 mt-0.5">
                  {new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${STATUS_COLORS[order.orderStatus]}`}
              >
                {STATUS_LABELS[order.orderStatus]}
              </span>
            </div>
            <p className="text-sm text-charcoal/60 truncate">
              {order.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
            </p>
            <p className="font-display font-semibold text-charcoal mt-2">₹{order.totalAmount}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Orders;
