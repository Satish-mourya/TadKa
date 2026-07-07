import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPlus, FiCheck } from "react-icons/fi";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const DELIVERY_FEE = 40;
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const Checkout = () => {
  const { items, itemsTotal, clearCart } = useCart();
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const [placing, setPlacing] = useState(false);

  const [newAddress, setNewAddress] = useState({
    label: "Home",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const total = itemsTotal + DELIVERY_FEE;

  useEffect(() => {
    if (items.length === 0) {
      navigate("/cart");
    }
  }, [items, navigate]);

  useEffect(() => {
    if (user?.addresses?.length > 0 && !selectedAddressId) {
      setSelectedAddressId(user.addresses[user.addresses.length - 1]._id);
    } else if (user?.addresses?.length === 0) {
      setShowNewAddressForm(true);
    }
  }, [user, selectedAddressId]);

  const handleAddressChange = (e) => {
    setNewAddress({ ...newAddress, [e.target.name]: e.target.value });
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setSavingAddress(true);
    try {
      const { data } = await api.post("/auth/address", newAddress);
      await refreshUser();
      const saved = data.addresses[data.addresses.length - 1];
      setSelectedAddressId(saved._id);
      setShowNewAddressForm(false);
      setNewAddress({ label: "Home", street: "", city: "", state: "", pincode: "", phone: "" });
      toast.success("Address saved");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save address");
    } finally {
      setSavingAddress(false);
    }
  };

  const handlePayment = async () => {
    const address = user.addresses.find((a) => a._id === selectedAddressId);
    if (!address) {
      toast.error("Please select or add a delivery address");
      return;
    }

    setPlacing(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error("Could not load payment gateway. Check your connection.");
        setPlacing(false);
        return;
      }

      // 1. Create Razorpay order on backend
      const { data: orderData } = await api.post("/payment/create-order", { amount: total });

      // 2. Open Razorpay checkout
      const options = {
        key: orderData.key_id || RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Tadka Food Delivery",
        description: "Order payment",
        order_id: orderData.order.id,
        prefill: {
          name: user.name,
          email: user.email,
          contact: address.phone,
        },
        theme: { color: "#C8392B" },
        handler: async (response) => {
          // 3. Place order on backend with payment verification
          try {
            const { data } = await api.post("/orders", {
              items: items.map((item) => ({ foodId: item.foodId, quantity: item.quantity })),
              deliveryAddress: {
                street: address.street,
                city: address.city,
                state: address.state,
                pincode: address.pincode,
                phone: address.phone,
              },
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            clearCart();
            toast.success("Order placed successfully!");
            navigate(`/orders/${data.order._id}`);
          } catch (error) {
            toast.error(error.response?.data?.message || "Failed to confirm order");
          } finally {
            setPlacing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPlacing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not start payment");
      setPlacing(false);
    }
  };

  if (!user || items.length === 0) return null;

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
      <h1 className="font-display text-4xl font-semibold text-charcoal mb-8">Checkout</h1>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold text-charcoal mb-4">Delivery address</h2>

        {user.addresses?.length > 0 && (
          <div className="space-y-3 mb-4">
            {user.addresses.map((addr) => (
              <button
                key={addr._id}
                onClick={() => setSelectedAddressId(addr._id)}
                className={`w-full text-left p-4 rounded-card border-2 transition-colors ${
                  selectedAddressId === addr._id
                    ? "border-chili bg-chili/5"
                    : "border-charcoal/15 bg-white hover:border-charcoal/30"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-semibold text-charcoal text-sm">{addr.label}</span>
                    <p className="text-sm text-charcoal/60 mt-0.5">
                      {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="text-sm text-charcoal/50 mt-0.5">Phone: {addr.phone}</p>
                  </div>
                  {selectedAddressId === addr._id && <FiCheck className="text-chili shrink-0" size={20} />}
                </div>
              </button>
            ))}
          </div>
        )}

        {!showNewAddressForm ? (
          <button
            onClick={() => setShowNewAddressForm(true)}
            className="flex items-center gap-2 text-sm font-semibold text-chili hover:text-chili-dark"
          >
            <FiPlus /> Add a new address
          </button>
        ) : (
          <form onSubmit={handleSaveAddress} className="bg-white border border-charcoal/15 rounded-card p-5 space-y-3 mt-2">
            <div className="grid grid-cols-2 gap-3">
              <input
                name="label"
                value={newAddress.label}
                onChange={handleAddressChange}
                placeholder="Label (e.g. Home)"
                className="col-span-2 px-3 py-2 rounded-card border border-charcoal/20 text-sm focus:border-chili outline-none"
              />
              <input
                name="street"
                value={newAddress.street}
                onChange={handleAddressChange}
                placeholder="Street / area"
                required
                className="col-span-2 px-3 py-2 rounded-card border border-charcoal/20 text-sm focus:border-chili outline-none"
              />
              <input
                name="city"
                value={newAddress.city}
                onChange={handleAddressChange}
                placeholder="City"
                required
                className="px-3 py-2 rounded-card border border-charcoal/20 text-sm focus:border-chili outline-none"
              />
              <input
                name="state"
                value={newAddress.state}
                onChange={handleAddressChange}
                placeholder="State"
                required
                className="px-3 py-2 rounded-card border border-charcoal/20 text-sm focus:border-chili outline-none"
              />
              <input
                name="pincode"
                value={newAddress.pincode}
                onChange={handleAddressChange}
                placeholder="Pincode"
                required
                className="px-3 py-2 rounded-card border border-charcoal/20 text-sm focus:border-chili outline-none"
              />
              <input
                name="phone"
                value={newAddress.phone}
                onChange={handleAddressChange}
                placeholder="Phone number"
                required
                className="px-3 py-2 rounded-card border border-charcoal/20 text-sm focus:border-chili outline-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={savingAddress}
                className="bg-charcoal text-cream font-semibold px-5 py-2 rounded-card text-sm hover:bg-charcoal-light transition-colors disabled:opacity-60"
              >
                {savingAddress ? "Saving..." : "Save address"}
              </button>
              {user.addresses?.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowNewAddressForm(false)}
                  className="text-sm font-medium text-charcoal/60 hover:text-charcoal"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}
      </section>

      <section className="bg-white border border-charcoal/10 rounded-card p-6 mb-8">
        <h2 className="font-display text-xl font-semibold text-charcoal mb-4">Order summary</h2>
        <div className="space-y-2 mb-4">
          {items.map((item) => (
            <div key={item.foodId} className="flex justify-between text-sm text-charcoal/70">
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
            <span>₹{itemsTotal}</span>
          </div>
          <div className="flex justify-between text-sm text-charcoal/70">
            <span>Delivery fee</span>
            <span>₹{DELIVERY_FEE}</span>
          </div>
          <div className="flex justify-between font-display text-lg font-semibold text-charcoal pt-1">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>
      </section>

      <button
        onClick={handlePayment}
        disabled={placing || !selectedAddressId}
        className="w-full bg-chili text-cream font-semibold py-3.5 rounded-card hover:bg-chili-dark transition-colors disabled:opacity-50"
      >
        {placing ? "Processing..." : `Pay ₹${total} & place order`}
      </button>
      <p className="text-xs text-charcoal/40 text-center mt-3">
        Payments are processed securely via Razorpay (test mode).
      </p>
    </div>
  );
};

export default Checkout;
