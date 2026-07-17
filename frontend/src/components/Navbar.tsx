import { Link } from "react-router-dom";
import { 
  Search, ShoppingBag, Heart, User, Menu, ChevronDown, X, MapPin,
  Sparkles, Shirt, Smartphone, Laptop, Sparkle, Home as HomeIcon, Tv, Gamepad2, Watch, Snowflake 
} from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/redux/slice/cartSlice";
import { selectIsAuthenticated } from "@/redux/slice/authSlice";
import logo from "/NexoraLogo.png";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";



const categoryNavItems = [
  { label: "Home", icon: HomeIcon, color: "bg-amber-50 text-amber-600 hover:bg-amber-100 hover:text-amber-700", to: "/" },
  { label: "For You", icon: Sparkles, color: "bg-sky-50 text-sky-600 hover:bg-sky-100 hover:text-sky-700", to: "/shop" },
  { label: "Fashion", icon: Shirt, color: "bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700", to: "/shop" },
  { label: "Mobiles", icon: Smartphone, color: "bg-purple-50 text-purple-600 hover:bg-purple-100 hover:text-purple-700", to: "/shop" },
  { label: "Electronics", icon: Laptop, color: "bg-teal-50 text-teal-600 hover:bg-teal-100 hover:text-teal-700", to: "/shop" },
  { label: "Beauty", icon: Sparkle, color: "bg-pink-50 text-pink-600 hover:bg-pink-100 hover:text-pink-700", to: "/shop" },
  { label: "Appliances", icon: Tv, color: "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700", to: "/shop" },
  { label: "Toys", icon: Gamepad2, color: "bg-orange-50 text-orange-600 hover:bg-orange-100 hover:text-orange-700", to: "/shop" },
  { label: "Luxury", icon: Watch, color: "bg-amber-100/50 text-amber-700 hover:bg-amber-100 hover:text-amber-800", to: "/shop" },
  { label: "Winter", icon: Snowflake, color: "bg-cyan-50 text-cyan-600 hover:bg-cyan-100 hover:text-cyan-700", to: "/shop" },
];

export function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const profilePath = isAuthenticated ? "/profile" : "/login";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-50 select-none shadow-sm">
      {/* 1. Top Green Banner Bar - Hidden on mobile */}
      <div className="bg-[#005D3B] text-white py-1.5 text-xs font-sans hidden sm:block">
        <div className="mx-auto max-w-7xl px-4 flex flex-wrap justify-between items-center gap-2">
          <div className="flex gap-4 text-white/90">
            <Link to="/about" className="hover:underline">About Us</Link>
            <Link to="/shop" className="hover:underline">Privacy Policy</Link>
            <Link to="/shop" className="hover:underline">Terms & Conditions</Link>
          </div>
          <div className="font-semibold text-center flex-1 md:flex-none">
            ⚡ Get 50% off on Member Exclusive Month
          </div>
          <div className="text-white/90">
            📞 (480) 555-0103
          </div>
        </div>
      </div>

      {/* 2. Main Branding & Search Bar Row */}
      <div className="bg-white py-3 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Mobile controls wrapper */}
          <div className="flex items-center justify-between w-full md:w-auto gap-6 shrink-0">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="h-9 w-9 rounded-xl overflow-hidden grid place-items-center shadow-md">
                <img className="h-full w-full object-contain" src={logo} alt="logo" />
              </div>
              <span className="font-display font-black tracking-tight text-xl sm:text-2xl text-[#005D3B]">
                Nexora
              </span>
            </Link>

            {/* Mobile Actions: Only visible on screens < md */}
            <div className="flex items-center gap-2.5 md:hidden">
              <Link to={profilePath} className="h-9 w-9 border border-slate-200 rounded-full grid place-items-center text-slate-600 shadow-sm hover:bg-slate-50 transition">
                <User className="h-4 w-4" />
              </Link>
              <Link to="/cart" className="relative h-9 w-9 border border-slate-200 rounded-full grid place-items-center text-slate-600 shadow-sm hover:bg-slate-50 transition">
                <ShoppingBag className="h-4 w-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4.5 w-4.5 rounded-full bg-[#005D3B] text-[9px] font-bold text-white grid place-items-center shadow-md">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="h-9 w-9 border border-slate-200 rounded-full grid place-items-center text-slate-600 shadow-sm hover:bg-slate-50 transition"
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Search Pill & Delivery Location Selector */}
          <div className="flex-1 w-full max-w-2xl flex items-center gap-3">
            {/* Search Pill */}
            <div className="relative flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-full px-4 py-2 transition-all duration-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#005D3B]/20">
              <Search className="h-4 w-4 text-slate-400 mr-2" />
              <input
                placeholder="Search for Products, Brands and More"
                className="bg-transparent outline-none text-sm placeholder:text-slate-400 w-full text-slate-800 border-none focus:ring-0 py-0.5"
              />
            </div>

            {/* Location Selector (Hidden on Mobile) */}
            <div className="hidden lg:flex items-center gap-1.5 text-slate-600 text-xs font-bold hover:text-[#005D3B] transition cursor-pointer px-3.5 py-2.5 border border-slate-200 rounded-full bg-slate-50/50 hover:bg-slate-50">
              <MapPin className="h-3.5 w-3.5 text-[#005D3B]" />
              <span className="whitespace-nowrap">Select delivery location</span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </div>
          </div>

          {/* Desktop Actions & Login - Hidden on Mobile */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            {/* Account / Login */}
            <Link 
              to={profilePath} 
              className="flex items-center gap-1.5 text-slate-700 hover:text-[#005D3B] text-sm font-bold transition group"
            >
              <div className="h-8.5 w-8.5 rounded-full border border-slate-200 grid place-items-center group-hover:border-[#005D3B] group-hover:bg-[#E6F3EE]/50 transition">
                <User className="h-4 w-4 text-slate-500 group-hover:text-[#005D3B] transition" />
              </div>
              <span className="hidden lg:inline">Sign In</span>
            </Link>

            {/* Wishlist */}
            <button className="flex items-center gap-1.5 text-slate-700 hover:text-[#005D3B] text-sm font-bold transition group">
              <div className="h-8.5 w-8.5 rounded-full border border-slate-200 grid place-items-center group-hover:border-[#005D3B] group-hover:bg-[#E6F3EE]/50 transition">
                <Heart className="h-4 w-4 text-slate-500 group-hover:text-[#005D3B] transition" />
              </div>
              <span className="hidden lg:inline">Wishlist</span>
            </button>

            {/* Cart */}
            <Link 
              to="/cart" 
              className="flex items-center gap-1.5 text-slate-700 hover:text-[#005D3B] text-sm font-bold transition relative group"
            >
              <div className="h-8.5 w-8.5 rounded-full border border-slate-200 grid place-items-center group-hover:border-[#005D3B] group-hover:bg-[#E6F3EE]/50 transition">
                <ShoppingBag className="h-4 w-4 text-slate-500 group-hover:text-[#005D3B] transition" />
              </div>
              <span className="hidden lg:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 left-6 h-4.5 w-4.5 rounded-full bg-[#005D3B] text-[9px] font-bold text-white grid place-items-center shadow-md">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </div>

      {/* 3. Category Nav Row with Custom Illustrated Icons */}
      <div className={`border-b border-slate-100 px-4 transition-all duration-300 ${isScrolled ? 'bg-white py-1.5 shadow-sm' : 'bg-slate-50/50 py-2.5'}`}>
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-6 overflow-x-auto scrollbar-none w-full">
          
          {/* Visual Category List (Slide Scrollable) */}
          <div className="flex items-center gap-6 sm:gap-10 overflow-x-auto scrollbar-none py-0.5 w-full justify-start md:justify-center">
            {categoryNavItems.map((item) => (
              <Link 
                key={item.label}
                to={item.to} 
                className="flex flex-col items-center group cursor-pointer text-center flex-shrink-0 min-w-[65px] px-1"
              >
                <motion.div
                  animate={{ 
                    height: isScrolled ? 0 : 44,
                    opacity: isScrolled ? 0 : 1,
                    scale: isScrolled ? 0.7 : 1,
                    marginBottom: isScrolled ? 0 : 6
                  }}
                  transition={{ type: "spring" as const, stiffness: 220, damping: 24 }}
                  className={`w-11 rounded-2xl ${item.color} grid place-items-center overflow-hidden shrink-0`}
                >
                  <item.icon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:rotate-6" />
                </motion.div>
                
                <span className={`font-extrabold text-slate-600 group-hover:text-[#005D3B] transition-all duration-300 whitespace-nowrap uppercase tracking-wider ${
                  isScrolled ? 'text-[11px] py-1' : 'text-[10px]'
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

        </div>
      </div>

      {/* 4. Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-2xl z-50 md:hidden p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <img className="h-8 w-8 object-contain" src={logo} alt="logo" />
                    <span className="font-display font-black text-xl text-[#005D3B]">Nexora</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="h-8.5 w-8.5 grid place-items-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="flex flex-col gap-4 py-8">
                  {categoryNavItems.map((l) => (
                    <Link
                      key={l.label}
                      to={l.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-base font-bold text-slate-700 hover:text-[#005D3B] transition"
                    >
                      <div className={`h-8 w-8 rounded-lg ${l.color} grid place-items-center`}>
                        <l.icon className="h-4 w-4" />
                      </div>
                      <span>{l.label}</span>
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="border-t border-slate-100 pt-6 flex flex-col gap-3">
                <Link
                  to={profilePath}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center py-3 bg-[#005D3B] hover:bg-[#004d30] text-white font-bold rounded-xl text-sm transition"
                >
                  My Account
                </Link>
                <div className="text-center text-xs text-slate-400 font-medium py-2">
                  📞 Sourcing: (480) 555-0103
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
