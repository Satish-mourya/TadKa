const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream/80 mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-2xl text-cream mb-2">
            Tadka<span className="text-chili">.</span>
          </h3>
          <p className="text-sm text-cream/60 max-w-xs">
            Home-style food, cooked fresh and delivered hot — straight from our kitchen to your door.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-cream mb-3 text-sm uppercase tracking-wide">Hours</h4>
          <p className="text-sm text-cream/60">Mon – Sun: 10:00 AM – 11:00 PM</p>
        </div>
        <div>
          <h4 className="font-semibold text-cream mb-3 text-sm uppercase tracking-wide">Contact</h4>
          <p className="text-sm text-cream/60">support@tadka.example</p>
          <p className="text-sm text-cream/60">+91 98765 43210</p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Tadka. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
