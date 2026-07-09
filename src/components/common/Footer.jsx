import { Link } from 'react-router-dom';
import { Leaf, ArrowUp, MapPin, Mail, Phone, Clock } from 'lucide-react';
import Button from '../ui/Button';

// Social SVG icons
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.261 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
  </svg>
);
const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface border-t border-border pt-20 pb-10 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Socials */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="font-heading text-2xl font-bold tracking-tight text-text">GreenNest</span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed">
              Breathe fresh life into your modern home, office, and living spaces with hand-selected premium foliage.
            </p>
            {/* Newsletter Subscription */}
            <div className="space-y-2 pt-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-text">Join The Green Club</h5>
              <form onSubmit={(e) => { e.preventDefault(); alert('Welcome to the Green Club!'); }} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter email address..."
                  className="flex-grow px-3 py-2 text-xs rounded-xl border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary font-semibold text-text"
                />
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-hover transition-colors">
                  Join
                </button>
              </form>
            </div>
            <div className="flex gap-4 pt-2">
              <a href="#" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 text-text hover:bg-primary hover:text-white transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Twitter / X" className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 text-text hover:bg-primary hover:text-white transition-colors">
                <TwitterIcon />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 text-text hover:bg-primary hover:text-white transition-colors">
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-text">Quick Links</h4>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li><Link to="/shop" className="text-text-muted hover:text-primary transition-colors">Shop Catalog</Link></li>
              <li><Link to="/categories" className="text-text-muted hover:text-primary transition-colors">Premium Categories</Link></li>
              <li><Link to="/care" className="text-text-muted hover:text-primary transition-colors">Plant Care Guides</Link></li>
              <li><Link to="/blog" className="text-text-muted hover:text-primary transition-colors">Editorial Blog</Link></li>
            </ul>
          </div>

          {/* Business Policy links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-text">Our Policies</h4>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li><Link to="/contact" className="text-text-muted hover:text-primary transition-colors">Help Center & FAQ</Link></li>
              <li><Link to="/contact" className="text-text-muted hover:text-primary transition-colors">Transit Guarantees</Link></li>
              <li><Link to="/about" className="text-text-muted hover:text-primary transition-colors">About Our Story</Link></li>
              <li><Link to="/contact" className="text-text-muted hover:text-primary transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Nursery Contact Details */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-text">The Greenhouse</h4>
            <ul className="flex flex-col gap-4 text-xs font-semibold text-text-muted">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Indiranagar Double Road,<br/>Bengaluru, Karnataka 560038</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:support@greennest.in" className="hover:text-primary">support@greennest.in</a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:+919035205357" className="hover:text-primary">+91 90352 05357</a>
              </li>
              <li className="flex gap-2.5 items-start">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Mon–Sat: 9AM - 7PM IST<br/>Sunday: Closed</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border gap-4">
          <p className="text-text-muted text-xs text-center md:text-left font-semibold">
            &copy; {new Date().getFullYear()} GreenNest Luxury Nursery. All rights reserved.
          </p>
          
          <Button variant="ghost" size="sm" onClick={scrollToTop} className="gap-2 font-bold text-xs">
            Back to Top <ArrowUp className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
