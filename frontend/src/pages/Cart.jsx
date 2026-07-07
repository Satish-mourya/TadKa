import { Link, useNavigate } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { getImageUrl } from "../api/axios";

const DELIVERY_FEE = 40;

const Cart = () => {
  const { items, updateQuantity, removeFromCart, itemsTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const total = itemsTotal + (items.length > 0 ? DELIVERY_FEE : 0);

  const handleCheckout = () => {
    if (!user) {
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
      return;
    }
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-3">Your cart is empty</h1>
        <p className="text-charcoal/60 mb-8">Looks like you haven't added anything yet.</p>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 bg-chili text-cream font-semibold px-6 py-3 rounded-card hover:bg-chili-dark transition-colors"
        >
          Browse the menu <FiArrowRight />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12">
      <h1 className="font-display text-4xl font-semibold text-charcoal mb-8">Your Cart</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div
            key={item.foodId}
            className="flex items-center gap-4 bg-white border border-charcoal/10 rounded-card p-4"
          >
            <img
              src={getImageUrl(item.image)}
              alt={item.name}
              className="w-20 h-20 rounded-card object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-lg font-medium text-charcoal truncate">{item.name}</h3>
              <p className="text-sm text-charcoal/50">₹{item.price} each</p>
            </div>
            <div className="flex items-center gap-3 border border-charcoal/20 rounded-card px-2.5 py-1.5">
              <button
                onClick={() => updateQuantity(item.foodId, item.quantity - 1)}
                className="text-charcoal/70 hover:text-chili"
                aria-label="Decrease quantity"
              >
                <FiMinus size={14} />
              </button>
              <span className="w-5 text-center font-semibold text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.foodId, item.quantity + 1)}
                className="text-charcoal/70 hover:text-chili"
                aria-label="Increase quantity"
              >
                <FiPlus size={14} />
              </button>
            </div>
            <span className="font-semibold text-charcoal w-16 text-right">
              ₹{item.price * item.quantity}
            </span>
            <button
              onClick={() => removeFromCart(item.foodId)}
              className="text-charcoal/40 hover:text-chili transition-colors"
              aria-label={`Remove ${item.name}`}
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white border border-charcoal/10 rounded-card p-6 max-w-md ml-auto">
        <div className="flex justify-between text-sm text-charcoal/70 mb-2">
          <span>Subtotal</span>
          <span>₹{itemsTotal}</span>
        </div>
        <div className="flex justify-between text-sm text-charcoal/70 mb-4">
          <span>Delivery fee</span>
          <span>₹{DELIVERY_FEE}</span>
        </div>
        <div className="flex justify-between font-display text-xl font-semibold text-charcoal border-t border-charcoal/10 pt-4 mb-6">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full bg-chili text-cream font-semibold py-3 rounded-card hover:bg-chili-dark transition-colors flex items-center justify-center gap-2"
        >
          Proceed to checkout <FiArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Cart;
