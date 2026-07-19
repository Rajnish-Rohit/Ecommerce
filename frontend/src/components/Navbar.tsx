import { Link, useLocation } from "react-router-dom";
import { 
  Search, ShoppingBag, Heart, User, Menu, ChevronDown, X, 
  Zap, ShieldCheck, CreditCard, Headphones, Shirt, Smartphone, Laptop, Sparkle, Tv, Gamepad2, Watch, Trophy, Truck, RefreshCcw, MapPin 
} from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/redux/slice/cartSlice";
import { selectIsAuthenticated } from "@/redux/slice/authSlice";
import logo from "/NexoraLogo.png";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

// Mega Menu Category Items
const megaMenuCategories = [
  { label: "Fashion", icon: Shirt, desc: "Trending apparel & couture", to: "/shop" },
  { label: "Mobiles", icon: Smartphone, desc: "Flagship smartphones & gadgets", to: "/mobiles" },
  { label: "Electronics", icon: Laptop, desc: "Audio, laptops & smart devices", to: "/shop" },
  { label: "Beauty", icon: Sparkle, desc: "Skincare, cosmetics & fragrances", to: "/shop" },
  { label: "Home", icon: Tv, desc: "Appliances & home automation", to: "/shop" },
  { label: "Gaming", icon: Gamepad2, desc: "Consoles, accessories & gear", to: "/shop" },
  { label: "Luxury", icon: Watch, desc: "Fine watches, jewelry & optics", to: "/shop" },
  { label: "Sports", icon: Trophy, desc: "Athletic wear & fitness gear", to: "/shop" },
  { label: "Accessories", icon: Headphones, desc: "Bags, wallets & daily carry", to: "/shop" },
];

function TopAnnouncementBar() {
  return (
    <div className="w-full h-8 bg-[#0F172A] text-slate-400 text-xs font-medium border-b border-slate-800 flex items-center justify-between px-4 sm:px-8 z-50 relative select-none hidden sm:flex">
      <div className="mx-auto max-w-[1500px] w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 sm:gap-8 justify-start">
          <span className="flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer text-[#F8FAFC]">
            <Truck className="h-3 w-3 text-[#3B82F6]" /> Free Shipping over ₹999
          </span>
          <span className="hidden md:flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer">
            <Zap className="h-3 w-3" /> Express Delivery
          </span>
          <span className="hidden lg:flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer">
            <ShieldCheck className="h-3 w-3" /> Buyer Protection
          </span>
          <span className="hidden xl:flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer">
            <CreditCard className="h-3 w-3" /> Secure Payments
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <span className="hidden lg:flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer">
            <RefreshCcw className="h-3 w-3" /> 30-Day Returns
          </span>
          <span className="hidden lg:flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer">
            <MapPin className="h-3 w-3" /> Order Tracking
          </span>
          <span className="flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors cursor-pointer">
            <Headphones className="h-3 w-3" /> 24/7 Support
          </span>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const profilePath = isAuthenticated ? "/profile" : "/login";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Deals", to: "/shop" },
    { label: "New Arrivals", to: "/shop" },
    { label: "Brands", to: "/shop" },
    { label: "About", to: "/about" },
  ];

  return (
    <header className={`sticky top-0 z-[100] w-full select-none transition-colors duration-400 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm' : 'bg-white'}`}>
      {!isScrolled && <TopAnnouncementBar />}

      <div className="w-full mx-auto max-w-[1500px] h-[72px] px-4 sm:px-8 flex items-center justify-between">
        {/* LEFT: Logo */}
        <Link to="/" className="flex items-center gap-1 shrink-0 group">
          <img src={logo} alt="Nexora" className="h-10 w-10 sm:h-12 sm:w-12 object-contain" />
          <span className="font-display font-medium text-2xl tracking-tight text-slate-900 transition-colors -ml-1">
            Nexora
          </span>
        </Link>

        {/* CENTER: Search Bar */}
        <div className="hidden md:flex flex-1 justify-center px-8">
          <div className="relative w-full max-w-md flex items-center h-10 rounded-full bg-slate-100 border border-slate-200 px-4 transition-colors focus-within:border-[#3B82F6] group">
            <Search className="h-4 w-4 text-slate-500 mr-2 group-focus-within:text-[#3B82F6] transition-colors" />
            <input
              placeholder="Search products..."
              className="bg-transparent outline-none text-sm text-slate-900 placeholder-slate-500 w-full"
            />
          </div>
        </div>

        {/* RIGHT: Navigation Links & Actions */}
        <div className="hidden lg:flex items-center gap-8 shrink-0">
          {/* Nav Links */}
          <nav className="flex items-center gap-6">
            <Link to="/" className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-[#3B82F6]' : 'text-slate-700 hover:text-[#3B82F6]'}`}>Home</Link>
            
            {/* Categories Dropdown Trigger */}
            <div ref={megaMenuRef} className="relative">
              <button
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-[#3B82F6] transition-colors"
              >
                Categories
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isMegaMenuOpen ? "rotate-180 text-[#3B82F6]" : "text-slate-500"}`} />
              </button>

              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-6 w-[600px] p-5 rounded-xl bg-white border border-slate-200 shadow-xl z-50 grid grid-cols-3 gap-3"
                  >
                    {megaMenuCategories.map((cat) => (
                      <Link
                        key={cat.label}
                        to={cat.to}
                        onClick={() => setIsMegaMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="mt-0.5 text-slate-500 group-hover:text-[#3B82F6] transition-colors">
                          <cat.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-800 group-hover:text-[#3B82F6] transition-colors">
                            {cat.label}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {cat.desc}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(1).map((link) => (
              <Link key={link.label} to={link.to} className="text-sm font-medium text-slate-700 hover:text-[#3B82F6] transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors group">
              <Heart className="h-5 w-5 group-hover:text-[#3B82F6]" />
            </button>
            <Link to="/cart" className="relative p-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors group">
              <ShoppingBag className="h-5 w-5 group-hover:text-[#3B82F6]" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-[#F43F5E] text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to={profilePath} className="p-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors group">
              <User className="h-5 w-5 group-hover:text-[#3B82F6]" />
            </Link>
          </div>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link to="/cart" className="relative p-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-[#F43F5E] text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer via Portal */}
      {createPortal(
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-slate-900 z-[99998] lg:hidden"
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="fixed right-0 top-0 bottom-0 w-80 bg-white border-l border-slate-200 z-[99999] lg:hidden p-6 flex flex-col"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-1">
                    <img src={logo} alt="Nexora" className="h-9 w-9 object-contain" />
                    <span className="font-display font-bold text-xl text-slate-900 -ml-1">Nexora</span>
                  </div>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="mt-6 relative flex items-center h-10 rounded-full bg-slate-100 border border-slate-200 px-4">
                  <Search className="h-4 w-4 text-slate-500 mr-2" />
                  <input placeholder="Search..." className="bg-transparent outline-none text-sm text-slate-900 placeholder-slate-500 w-full" />
                </div>

                <nav className="flex flex-col gap-2 mt-6 overflow-y-auto">
                  {navLinks.map((l) => (
                    <Link key={l.label} to={l.to} onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-slate-700 hover:text-[#3B82F6] transition-colors py-2">
                      {l.label}
                    </Link>
                  ))}
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Categories</div>
                    <div className="flex flex-col gap-2">
                      {megaMenuCategories.map((c) => (
                        <Link key={c.label} to={c.to} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-sm text-slate-700 hover:text-[#3B82F6] transition-colors py-1.5">
                          <c.icon className="h-4 w-4 text-slate-500 group-hover:text-[#3B82F6]" />
                          <span>{c.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </nav>
                
                <div className="mt-auto pt-6 border-t border-slate-200">
                  <Link to={profilePath} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center w-full py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors">
                    {isAuthenticated ? "My Account" : "Sign In / Register"}
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}

export default Navbar;
