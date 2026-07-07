import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiClock,
  FiTruck,
  FiShield,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import api from "../api/axios";
import FoodCard from "../components/FoodCard";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop",
  ];

  // Auto slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  // Fetch featured foods
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/food");
        setFeatured(data.foods.slice(0, 4));
      } catch (error) {
        console.log(error);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-charcoal overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid sm:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-turmeric text-sm font-semibold tracking-widest uppercase mb-4">
              Fresh · Fast · Home-style
            </span>

            <h1 className="font-display text-5xl sm:text-6xl text-cream font-semibold leading-[1.05] mb-6">
              Real food,
              <br />
              <span className="italic text-chili">cooked with</span>
              <br />
              tadka.
            </h1>

            <p className="text-cream/60 text-lg max-w-md mb-8">
              Order from our kitchen and get it delivered hot — in under 40
              minutes, every time.
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-chili text-cream font-semibold px-7 py-3.5 rounded-card hover:bg-chili-dark transition-colors"
            >
              View the Menu <FiArrowRight />
            </Link>
          </div>

          {/* Slideshow */}
          <div className="relative w-[600px] h-[400px] rounded-card overflow-hidden shadow-2xl">
            <img
              src={images[currentImage]}
              alt="Indian Food"
              className="w-full h-full object-cover transition-all duration-700"
            />

            {/* Previous Button */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition"
            >
              <FiChevronLeft size={22} />
            </button>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition"
            >
              <FiChevronRight size={22} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentImage === index
                      ? "bg-white scale-125"
                      : "bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-charcoal/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <FiClock className="text-chili" size={22} />
            <span className="text-sm font-medium text-charcoal/80">
              Delivered in ~40 minutes
            </span>
          </div>

          <div className="flex items-center gap-3">
            <FiTruck className="text-chili" size={22} />
            <span className="text-sm font-medium text-charcoal/80">
              Live order tracking
            </span>
          </div>

          <div className="flex items-center gap-3">
            <FiShield className="text-chili" size={22} />
            <span className="text-sm font-medium text-charcoal/80">
              Secure payments
            </span>
          </div>
        </div>
      </section>

      {/* Featured Foods */}
      {featured.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-3xl font-semibold text-charcoal">
              Popular right now
            </h2>

            <Link
              to="/menu"
              className="text-sm font-semibold text-chili hover:text-chili-dark flex items-center gap-1"
            >
              See full menu <FiArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;