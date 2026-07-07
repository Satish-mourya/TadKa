import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiMinus, FiPlus, FiArrowLeft } from "react-icons/fi";
import toast from "react-hot-toast";
import api, { getImageUrl } from "../api/axios";
import { useCart } from "../context/CartContext";

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFood = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/food/${id}`);
        setFood(data.food);
      } catch (error) {
        toast.error("Could not load this item");
        navigate("/menu");
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, [id, navigate]);

  if (loading) {
    return <div className="text-center py-24 text-charcoal/50">Loading...</div>;
  }

  if (!food) return null;

  const handleAddToCart = () => {
    addToCart(food, quantity);
    toast.success(`${quantity} × ${food.name} added to cart`);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-medium text-charcoal/60 hover:text-chili mb-6 transition-colors"
      >
        <FiArrowLeft /> Back
      </button>

      <div className="grid sm:grid-cols-2 gap-10">
        <div className="aspect-square rounded-card overflow-hidden bg-charcoal/5">
          <img src={getImageUrl(food.image)} alt={food.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`inline-flex items-center justify-center w-4 h-4 border-2 rounded-sm ${
                food.isVeg ? "border-basil" : "border-chili"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${food.isVeg ? "bg-basil" : "bg-chili"}`} />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">{food.category}</span>
          </div>

          <h1 className="font-display text-4xl font-semibold text-charcoal mb-3">{food.name}</h1>
          <p className="text-charcoal/60 leading-relaxed mb-6">{food.description}</p>
          <p className="font-display text-3xl font-semibold text-chili mb-6">₹{food.price}</p>

          {food.isAvailable ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 border border-charcoal/20 rounded-card px-3 py-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="text-charcoal/70 hover:text-chili"
                  aria-label="Decrease quantity"
                >
                  <FiMinus />
                </button>
                <span className="w-6 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="text-charcoal/70 hover:text-chili"
                  aria-label="Increase quantity"
                >
                  <FiPlus />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-chili text-cream font-semibold py-3 rounded-card hover:bg-chili-dark transition-colors"
              >
                Add to cart · ₹{food.price * quantity}
              </button>
            </div>
          ) : (
            <p className="text-charcoal/50 font-medium">This item is currently sold out.</p>
          )}

          <Link to="/menu" className="block mt-6 text-sm font-semibold text-chili hover:text-chili-dark">
            ← Continue browsing the menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;
