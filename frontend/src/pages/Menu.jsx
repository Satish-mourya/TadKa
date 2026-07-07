import { useEffect, useState } from "react";
import api from "../api/axios";
import FoodCard from "../components/FoodCard";
import CategoryPills from "../components/CategoryPills";

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      try {
        const params = category !== "All" ? { category } : {};
        const { data } = await api.get("/food", { params });
        setFoods(data.foods);
      } catch (error) {
        console.error("Failed to load menu", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, [category]);

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-charcoal mb-2">Our Menu</h1>
        <p className="text-charcoal/60">Cooked fresh, every single order.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes..."
          className="w-full sm:w-72 px-4 py-2.5 rounded-card border border-charcoal/20 bg-white focus:border-chili outline-none transition-colors text-sm"
        />
      </div>

      <div className="mb-8">
        <CategoryPills active={category} onChange={setCategory} />
      </div>

      {loading ? (
        <div className="text-center py-20 text-charcoal/50">Loading menu...</div>
      ) : filteredFoods.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-charcoal/60 font-medium">No dishes found.</p>
          <p className="text-charcoal/40 text-sm mt-1">Try a different category or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFoods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
