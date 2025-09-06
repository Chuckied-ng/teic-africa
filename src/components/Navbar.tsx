import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  transparent?: boolean;
}

const Navbar = ({ transparent = false }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for transparent navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    if (transparent) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [transparent]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Determine navbar background style based on props and scroll state
  const navbarBgClass = transparent
    ? scrolled
      ? "bg-white/95 backdrop-blur-glass shadow-soft"
      : "bg-transparent"
    : "bg-white/95 backdrop-blur-glass shadow-soft";

  return (
    <nav
      className={`w-full py-4 transition-all duration-300 ${navbarBgClass} relative z-50`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-xl font-bold text-text-strong">
                TEIC Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/who-we-are"
              className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors"
            >
              Who We Are
            </Link>
            <Link
              to="/why-teic-matters"
              className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors"
            >
              Why TEIC Matters
            </Link>
            <Link
              to="/news"
              className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors"
            >
              News
            </Link>
            <Link
              to="/esg-impact"
              className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors"
            >
              ESG/Impact
            </Link>
            <Link
              to="/signin"
              className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors"
            >
              Login
            </Link>

            <Button variant="gradient" size="default" asChild>
              <Link to="/get-started">Sign Up</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-grad-start"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 glass-card rounded-2xl">
            <div className="flex flex-col space-y-4 px-4">
              <Link
                to="/who-we-are"
                className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Who We Are
              </Link>
              <Link
                to="/why-teic-matters"
                className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Why TEIC Matters
              </Link>
              <Link
                to="/news"
                className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                News
              </Link>
              <Link
                to="/esg-impact"
                className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                ESG/Impact
              </Link>
              <Link
                to="/signin"
                className="text-sm font-medium text-text-muted hover:text-text-strong transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Button
                variant="gradient"
                className="w-full mt-4"
                onClick={() => setIsMenuOpen(false)}
                asChild
              >
                <Link to="/get-started">Sign Up</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
