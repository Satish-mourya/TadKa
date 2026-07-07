import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import api from "../api/axios";

const STEPS = [
  { key: "placed", label: "Order placed" },
  { key: "preparing", label: "Preparing" },
  { key: "out_for_delivery", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
];

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data.order);
      } catch (error) {
        console.error("Failed to load order", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return <div className="text-center py-24 text-charcoal/50">Loading order...</div>;
  }

  if (!order) {
    return (
      <div className="text-center py-24">
        <p className="text-charcoal/60">Order not found.</p>
        <Link to="/orders" className="text-chili font-semibold">
          Back to orders
        </Link>
      </div>
    );
  }

  const currentStepIndex = STEPS.findIndex((s) => s.key === order.orderStatus);
  const isCancelled = order.orderStatus === "cancelled";

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-12">
      <Link to="/orders" className="text-sm font-medium text-charcoal/60 hover:text-chili mb-6 inline-block">
        ← Back to orders
      </Link>

      <h1 className="font-display text-3xl font-semibold text-charcoal mb-1">
        Order #{order._id.slice(-8).toUpperCase()}
      </h1>
      <p className="text-charcoal/50 text-sm mb-8">
        Placed on{" "}
        {new Date(order.createdAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      {isCancelled ? (
        <div className="bg-charcoal/5 rounded-card p-5 mb-8 text-center text-charcoal/60 font-medium">
          This order was cancelled.
        </div>
      ) : (
        <div className="mb-10">
          <div className="flex items-center">
            {STEPS.map((step, idx) => (
              <div key={step.key} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      idx <= currentStepIndex ? "bg-chili text-cream" : "bg-charcoal/10 text-charcoal/40"
                    }`}
                  >
                    {idx <= currentStepIndex ? <FiCheck size={16} /> : <span className="text-xs">{idx + 1}</span>}
                  </div>
                  <span className="text-[11px] mt-2 text-center text-charcoal/60 leading-tight">{step.label}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`h-0.5 flex-1 -mt-5 ${idx < currentStepIndex ? "bg-chili" : "bg-charcoal/10"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <section className="bg-white border border-charcoal/10 rounded-card p-6 mb-6">
        <h2 className="font-display text-lg font-semibold text-charcoal mb-4">Items</h2>
        <div className="space-y-2 mb-4">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm text-charcoal/70">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-charcoal/10 pt-3 space-y-1.5">
          <div className="flex justify-between text-sm text-charcoal/70">
            <span>Subtotal</span>
            <span>₹{order.itemsTotal}</span>
          </div>
          <div className="flex justify-between text-sm text-charcoal/70">
            <span>Delivery fee</span>
            <span>₹{order.deliveryFee}</span>
          </div>
          <div className="flex justify-between font-display text-lg font-semibold text-charcoal pt-1">
            <span>Total</span>
            <span>₹{order.totalAmount}</span>
          </div>
        </div>
      </section>

      <section className="bg-white border border-charcoal/10 rounded-card p-6">
        <h2 className="font-display text-lg font-semibold text-charcoal mb-2">Delivery address</h2>
        <p className="text-sm text-charcoal/70">
          {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} -{" "}
          {order.deliveryAddress.pincode}
        </p>
        <p className="text-sm text-charcoal/50 mt-1">Phone: {order.deliveryAddress.phone}</p>
      </section>
    </div>
  );
};

export default OrderDetail;
