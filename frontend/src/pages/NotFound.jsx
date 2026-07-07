import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="max-w-md mx-auto px-5 py-24 text-center">
      <h1 className="font-display text-6xl font-semibold text-charcoal mb-4">404</h1>
      <p className="text-charcoal/60 mb-8">This page doesn't exist.</p>
      <Link to="/" className="font-semibold text-chili hover:text-chili-dark">
        ← Back to home
      </Link>
    </div>
  );
};

export default NotFound;
