import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { getImageUrl } from "../api/axios";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const VegBadge = ({ isVeg }) => (
  <span
    className={`inline-flex items-center justify-center w-4 h-4 border-2 rounded-sm ${
      isVeg ? "border-basil" : "border-chili"
    }`}
    title={isVeg ? "Vegetarian" : "Non-vegetarian"}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${isVeg ? "bg-basil" : "bg-chili"}`} />
  </span>
);

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(food, 1);
    toast.success(`${food.name} added to cart`);
  };

  return (
    <div
      onClick={() => navigate(`/food/${food._id}`)}
      className="group cursor-pointer bg-white rounded-card overflow-hidden border border-charcoal/10 hover:border-chili/40 hover:shadow-lg transition-all duration-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal/5">
        <img
          src={getImageUrl(food.image)}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {!food.isAvailable && (
          <div className="absolute inset-0 bg-charcoal/60 flex items-center justify-center">
            <span className="text-cream text-sm font-semibold tracking-wide">Sold out</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <VegBadge isVeg={food.isVeg} />
            <h3 className="font-display text-lg font-medium text-charcoal leading-tight">{food.name}</h3>
          </div>
        </div>
        <p className="text-sm text-charcoal/60 mt-1 line-clamp-2">{food.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-semibold text-charcoal">₹{food.price}</span>
          <button
            onClick={handleAdd}
            disabled={!food.isAvailable}
            className="flex items-center gap-1 text-sm font-semibold px-3 py-1.5 rounded-card bg-chili text-cream hover:bg-chili-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <FiPlus size={14} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
