import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import FoodForm from "../components/FoodForm";

const EditFood = () => {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const { data } = await api.get(`/food/${id}`);
        setFood(data.food);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, [id]);

  if (loading) return <p className="text-ink/50">Loading...</p>;
  if (error || !food) return <p className="text-danger">Food item not found.</p>;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink mb-6">Edit Food Item</h1>
      <FoodForm initialData={food} foodId={id} />
    </div>
  );
};

export default EditFood;
