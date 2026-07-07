const CATEGORIES = [
  "All",
  "Starters",
  "Main Course",
  "Pizza",
  "Burgers",
  "Salads",
  "Desserts",
  "Beverages",
  "Other",
];

const CategoryPills = ({ active, onChange }) => {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            active === cat
              ? "bg-charcoal text-cream border-charcoal"
              : "bg-transparent text-charcoal/70 border-charcoal/20 hover:border-charcoal/50"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryPills;
