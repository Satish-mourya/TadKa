import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import toast from "react-hot-toast";
import api, { getImageUrl } from "../api/axios";

const ManageFood = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchFoods = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/food/admin/all");
      setFoods(data.foods);
    } catch (error) {
      toast.error("Failed to load food items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await api.delete(`/food/${id}`);
      setFoods((prev) => prev.filter((f) => f._id !== id));
      toast.success("Food item deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete");
    } finally {
      setDeletingId(null);
    }
  };

  const toggleAvailability = async (food) => {
    try {
      const formData = new FormData();
      formData.append("isAvailable", !food.isAvailable);
      const { data } = await api.put(`/food/${food._id}`, formData);
      setFoods((prev) => prev.map((f) => (f._id === food._id ? data.food : f)));
    } catch (error) {
      toast.error("Failed to update availability");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-semibold text-ink">Manage Food</h1>
        <Link
          to="/food/add"
          className="flex items-center gap-2 bg-accent text-white text-sm font-semibold px-4 py-2.5 rounded-card hover:bg-accent-dark transition-colors"
        >
          <FiPlus size={16} /> Add food
        </Link>
      </div>

      {loading ? (
        <p className="text-ink/50">Loading...</p>
      ) : foods.length === 0 ? (
        <div className="bg-white rounded-card border border-ink/10 p-10 text-center">
          <p className="text-ink/60 mb-4">No food items yet.</p>
          <Link to="/food/add" className="text-accent font-semibold text-sm">
            Add your first item
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-card border border-ink/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/40 border-b border-ink/10 bg-slate-50">
                <th className="px-5 py-3 font-medium">Item</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food) => (
                <tr key={food._id} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={getImageUrl(food.image)}
                        alt={food.name}
                        className="w-10 h-10 rounded-card object-cover"
                      />
                      <span className="font-medium text-ink">{food.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink/70">{food.category}</td>
                  <td className="px-5 py-3 text-ink/70">₹{food.price}</td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => toggleAvailability(food)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
                        food.isAvailable ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
                      }`}
                    >
                      {food.isAvailable ? "Available" : "Sold out"}
                    </button>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link to={`/food/edit/${food._id}`} className="text-ink/50 hover:text-accent transition-colors">
                        <FiEdit2 size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(food._id, food.name)}
                        disabled={deletingId === food._id}
                        className="text-ink/50 hover:text-danger transition-colors disabled:opacity-40"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageFood;
