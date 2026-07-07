import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiUpload } from "react-icons/fi";
import api, { getImageUrl } from "../api/axios";

const CATEGORIES = [
  "Starters",
  "Main Course",
  "Desserts",
  "Beverages",
  "Pizza",
  "Burgers",
  "Salads",
  "Other",
];

const FoodForm = ({ initialData, foodId }) => {
  const isEdit = Boolean(foodId);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    category: initialData?.category || "Main Course",
    isVeg: initialData?.isVeg ?? true,
    isAvailable: initialData?.isAvailable ?? true,
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    initialData?.image ? getImageUrl(initialData.image) : null
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isEdit && !imageFile) {
      toast.error("Please upload an image");
      return;
    }
    if (!form.name || !form.description || !form.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("category", form.category);
      formData.append("isVeg", form.isVeg);
      formData.append("isAvailable", form.isAvailable);
      if (imageFile) formData.append("image", imageFile);

      if (isEdit) {
        await api.put(`/food/${foodId}`, formData);
        toast.success("Food item updated");
      } else {
        await api.post("/food", formData);
        toast.success("Food item added");
      }
      navigate("/food");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-card border border-ink/10 p-6 max-w-2xl space-y-5">
      <div>
        <label className="block text-sm font-medium text-ink/70 mb-1.5">Image {isEdit ? "" : "*"}</label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-ink/15 rounded-card h-40 flex items-center justify-center cursor-pointer hover:border-accent/50 transition-colors overflow-hidden"
        >
          {imagePreview ? (
            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <div className="text-center text-ink/40">
              <FiUpload size={24} className="mx-auto mb-1" />
              <span className="text-sm">Click to upload</span>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink/70 mb-1.5">Name *</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 rounded-card border border-ink/15 focus:border-accent outline-none transition-colors text-sm"
          placeholder="e.g. Paneer Tikka"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink/70 mb-1.5">Description *</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          rows={3}
          className="w-full px-4 py-2.5 rounded-card border border-ink/15 focus:border-accent outline-none transition-colors text-sm resize-none"
          placeholder="Short description of the dish"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1.5">Price (₹) *</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
            min="0"
            step="1"
            className="w-full px-4 py-2.5 rounded-card border border-ink/15 focus:border-accent outline-none transition-colors text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1.5">Category *</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-card border border-ink/15 focus:border-accent outline-none transition-colors text-sm bg-white"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm font-medium text-ink/70 cursor-pointer">
          <input type="checkbox" name="isVeg" checked={form.isVeg} onChange={handleChange} className="accent-accent" />
          Vegetarian
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-ink/70 cursor-pointer">
          <input
            type="checkbox"
            name="isAvailable"
            checked={form.isAvailable}
            onChange={handleChange}
            className="accent-accent"
          />
          Available for order
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-accent text-white font-semibold px-6 py-2.5 rounded-card hover:bg-accent-dark transition-colors disabled:opacity-60 text-sm"
        >
          {submitting ? "Saving..." : isEdit ? "Save changes" : "Add food item"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/food")}
          className="text-sm font-medium text-ink/60 hover:text-ink px-4"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default FoodForm;
