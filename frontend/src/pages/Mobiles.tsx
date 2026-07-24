import { useState, useMemo, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart, ChevronDown, Check, LayoutGrid, List, ChevronRight, Tag, X, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Filter } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getAllProductsThunk } from "@/redux/thunk/productThunk";


const BRANDS = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Nothing"];
const RAM_OPTIONS = ["4 GB", "6 GB", "8 GB", "12 GB", "16 GB"];
const PRICE_RANGES = [
  { label: "Under $500", min: 0, max: 500 },
  { label: "$500 - $800", min: 500, max: 800 },
  { label: "$800 - $1200", min: 800, max: 1200 },
  { label: "Over $1200", min: 1200, max: 99999 },
];

const heroSlides = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    subtitle: "Titanium. So strong. So light. So Pro.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    bg: "bg-slate-900",
    text: "text-white",
    align: "left"
  },
  {
    id: 2,
    title: "Galaxy S24 Ultra",
    subtitle: "Galaxy AI is here. Unleash new ways to create and connect.",
    image: "https://res.cloudinary.com/zlxjeaeo/image/upload/v1784911218/ecommerce_products/k8p64lh6vcwc7zttbmc0.jpg",
    bg: "bg-indigo-900",
    text: "text-white",
    align: "right"
  },
  {
    id: 3,
    title: "Pixel 8 Pro",
    subtitle: "The wow of Google. The whoa of pro.",
    image: "https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=1200&auto=format&fit=crop",
    bg: "bg-blue-50",
    text: "text-slate-900",
    align: "left"
  }
];

export function Mobiles() {
  const dispatch = useAppDispatch();
  const { products } = useAppSelector(state => state.product);

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRam, setSelectedRam] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [sortBy, setSortBy] = useState("Relevance");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Fetch products from backend
  useEffect(() => {
    dispatch(getAllProductsThunk());
  }, [dispatch]);

  const mobileProducts = useMemo(() => {
    if (!products) return [];
    const mobiles = products.filter((p: any) =>
      p.category?.toLowerCase().includes('mobile') ||
      p.category?.toLowerCase().includes('smartphone') ||
      p.category?.toLowerCase().includes('phone')
    );
    return mobiles.length > 0 ? mobiles : products;
  }, [products]);

  // Auto carousel effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  const toggleRam = (ram: string) => {
    setSelectedRam(prev => prev.includes(ram) ? prev.filter(r => r !== ram) : [...prev, ram]);
  };

  const filteredProducts = useMemo(() => {
    return mobileProducts.filter(p => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;

      const pRam = p.specs?.ram || p.specs?.RAM || p.specs?.Ram;
      if (selectedRam.length > 0 && pRam && !selectedRam.includes(pRam)) return false;

      if (selectedPriceRange) {
        const range = PRICE_RANGES.find(r => r.label === selectedPriceRange);
        if (range && (p.price < range.min || p.price >= range.max)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Newest First") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return (b.rating || 0) - (a.rating || 0);
    });
  }, [mobileProducts, selectedBrands, selectedRam, selectedPriceRange, sortBy]);

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedRam([]);
    setSelectedPriceRange(null);
  };

  const activeFiltersCount = selectedBrands.length + selectedRam.length + (selectedPriceRange ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans">
      <Navbar />

      <div className="pt-4">

        {/* Hero Carousel */}
        <div className="relative w-full h-[calc(100vh-4rem)] overflow-hidden bg-slate-900 group">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className={`absolute inset-0 w-full h-full flex flex-col justify-center ${heroSlides[currentSlide].bg}`}
            >
              <div className="container-custom mx-auto px-4 sm:px-8 relative z-10 w-full">
                <div className={`w-full md:w-1/2 ${heroSlides[currentSlide].align === 'right' ? 'md:ml-auto md:text-right' : ''}`}>
                  <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className={`text-5xl md:text-7xl font-bold mb-6 tracking-tight ${heroSlides[currentSlide].text}`}
                  >
                    {heroSlides[currentSlide].title}
                  </motion.h2>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className={`text-xl md:text-2xl mb-10 opacity-90 max-w-lg ${heroSlides[currentSlide].align === 'right' ? 'ml-auto' : ''} ${heroSlides[currentSlide].text}`}
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>
                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className={`px-10 py-4 font-bold text-lg rounded-full transition-all shadow-xl hover:scale-105 ${heroSlides[currentSlide].text === 'text-white'
                      ? 'bg-white text-slate-900 hover:bg-gray-100'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                  >
                    Shop Now
                  </motion.button>
                </div>
              </div>
              <div className="absolute inset-0 w-full h-full opacity-40 md:opacity-60 pointer-events-none">
                <img
                  src={heroSlides[currentSlide].image}
                  alt=""
                  className="w-full h-full object-cover object-center mix-blend-overlay"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4 z-20">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-white w-8' : 'bg-white/40 w-2 hover:bg-white/70'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
          <div className="container-custom mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-center text-xs sm:text-sm text-gray-500 gap-2">
              <Link to="/" className="hover:text-indigo-600 transition-colors font-medium">Home</Link>
              <ChevronRight size={14} />
              <span className="text-slate-900 font-semibold">Mobiles</span>
            </div>
          </div>
        </div>

        <div className="container-custom mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Sidebar Filters */}
            <div className={`shrink-0 transition-all duration-300 ${isMobileFilterOpen ? 'fixed inset-0 z-50 w-full h-full bg-white overflow-y-auto' : 'hidden lg:block w-[260px]'}`}>
              <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ${isMobileFilterOpen ? 'min-h-screen flex flex-col' : 'sticky top-32'}`}>

                {/* Filter Header */}
                <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <h3 className="font-bold text-lg text-slate-900">Filters</h3>
                  <div className="flex items-center gap-3">
                    {activeFiltersCount > 0 && (
                      <button
                        onClick={clearAllFilters}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-wider"
                      >
                        Clear
                      </button>
                    )}
                    {isMobileFilterOpen && (
                      <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-full lg:hidden">
                        <X size={20} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Brands Filter */}
                <div className="p-5 border-b border-gray-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Brands</h4>
                  <div className="space-y-3">
                    {BRANDS.map(brand => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${selectedBrands.includes(brand) ? "bg-indigo-600 border-indigo-600" : "border-slate-300 bg-white group-hover:border-indigo-400"
                          }`}>
                          {selectedBrands.includes(brand) && <Check size={12} className="text-white" />}
                        </div>
                        <input type="checkbox" className="hidden" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} />
                        <span className="text-slate-700 group-hover:text-slate-900 font-medium text-sm transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="p-5 border-b border-gray-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Price</h4>
                  <div className="space-y-3">
                    {PRICE_RANGES.map(range => (
                      <label key={range.label} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${selectedPriceRange === range.label ? "border-indigo-600" : "border-slate-300 group-hover:border-indigo-400"
                          }`}>
                          {selectedPriceRange === range.label && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <input
                          type="radio"
                          name="price-range"
                          className="hidden"
                          checked={selectedPriceRange === range.label}
                          onChange={() => setSelectedPriceRange(range.label)}
                        />
                        <span className="text-slate-700 group-hover:text-slate-900 font-medium text-sm transition-colors">
                          {range.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* RAM Filter */}
                <div className="p-5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">RAM</h4>
                  <div className="space-y-3">
                    {RAM_OPTIONS.map(ram => (
                      <label key={ram} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${selectedRam.includes(ram) ? "bg-indigo-600 border-indigo-600" : "border-slate-300 bg-white group-hover:border-indigo-400"
                          }`}>
                          {selectedRam.includes(ram) && <Check size={12} className="text-white" />}
                        </div>
                        <input type="checkbox" className="hidden" checked={selectedRam.includes(ram)} onChange={() => toggleRam(ram)} />
                        <span className="text-slate-700 group-hover:text-slate-900 font-medium text-sm transition-colors">{ram}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mobile Apply Filters Button */}
                {isMobileFilterOpen && (
                  <div className="sticky bottom-0 p-4 bg-white border-t border-gray-100 mt-auto z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <button 
                      onClick={() => setIsMobileFilterOpen(false)}
                      className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 flex items-center justify-center gap-2"
                    >
                      Show {filteredProducts.length} Results
                    </button>
                  </div>
                )}

              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1">

              {/* Top Controls Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-medium text-slate-900">
                  Smartphones <span className="text-sm font-medium text-slate-500 ml-2 bg-slate-100 px-2 py-1 rounded-full">{filteredProducts.length}</span>
                </h1>

                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <button 
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-200 shadow-sm text-sm font-medium text-slate-700"
                  >
                    <Filter size={16} /> Filters
                    {activeFiltersCount > 0 && (
                      <span className="bg-indigo-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                        {activeFiltersCount}
                      </span>
                    )}
                  </button>

                  {/* Sort */}
                  <div className="hidden sm:flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-200 shadow-sm">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Sort</span>
                    <div className="relative group">
                      <button className="flex items-center gap-1 text-sm font-medium text-slate-700 transition-all">
                        {sortBy}
                        <ChevronDown size={14} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                      </button>

                      <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                        {["Relevance", "Price: Low to High", "Price: High to Low", "Newest First"].map(option => (
                          <button
                            key={option}
                            onClick={() => setSortBy(option)}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${sortBy === option ? 'text-indigo-600 font-bold bg-indigo-50/50' : 'text-slate-600 font-medium hover:bg-slate-50'}`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* View Toggles */}
                  <div className="hidden sm:flex items-center bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-slate-100 text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
                      title="List View"
                    >
                      <List size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-slate-100 text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
                      title="Grid View"
                    >
                      <LayoutGrid size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters Tags */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedBrands.map(brand => (
                    <span key={brand} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                      {brand} <button onClick={() => toggleBrand(brand)} className="text-slate-400 hover:text-red-500 transition-colors"><X size={14} /></button>
                    </span>
                  ))}
                  {selectedRam.map(ram => (
                    <span key={ram} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                      {ram} <button onClick={() => toggleRam(ram)} className="text-slate-400 hover:text-red-500 transition-colors"><X size={14} /></button>
                    </span>
                  ))}
                  {selectedPriceRange && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                      {selectedPriceRange} <button onClick={() => setSelectedPriceRange(null)} className="text-slate-400 hover:text-red-500 transition-colors"><X size={14} /></button>
                    </span>
                  )}
                </div>
              )}

              {/* Products Container */}
              <div className="w-full">
                {filteredProducts.length === 0 ? (
                  <div className="py-24 text-center flex flex-col items-center bg-white rounded-3xl border border-gray-100 shadow-sm">
                    <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                      <LayoutGrid size={32} className="text-slate-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">No products found</h3>
                    <p className="text-slate-500 mt-2 mb-8 max-w-sm">We couldn't find any products matching your selected filters. Try broadening your search.</p>
                    <button onClick={clearAllFilters} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-indigo-600 transition-colors shadow-lg">
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className={viewMode === 'grid'
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"
                  }>
                    <AnimatePresence>
                      {filteredProducts.map(product => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          key={product.id}
                          className={`group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-indigo-100 transition-all duration-300 ${viewMode === 'list'
                            ? 'flex flex-col sm:flex-row p-4 gap-6'
                            : 'flex flex-col p-4'
                            }`}
                        >
                          {/* Image Container */}
                          <div className={`relative shrink-0 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center ${viewMode === 'list' ? 'w-full sm:w-56 h-40 sm:h-56' : 'w-full aspect-square mb-5'
                            }`}>
                            <button className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white shadow-sm transition-all">
                              <Heart size={16} />
                            </button>
                            {product.badge && (
                              <div className="absolute top-3 left-3 z-10 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide">
                                {product.badge}
                              </div>
                            )}
                            <Link to={`/product/${product._id || product.id}`} className="w-full h-full flex items-center justify-center">
                              <img
                                src={product.images?.[0] || product.image || 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=800'}
                                alt={product.name}
                                className="w-full h-full object-cover mix-blend-multiply"
                              />
                            </Link>
                          </div>

                          {/* Product Info (Modern Layout) */}
                          <div className={`flex flex-1 ${viewMode === 'list' ? 'flex-col sm:flex-row gap-6' : 'flex-col'}`}>
                            {/* Details Container */}
                            <div className={`flex flex-col ${viewMode === 'list' ? 'flex-1 justify-center py-2' : 'flex-1'}`}>
                              <div className="flex flex-col mb-2">
                                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-1">
                                  {product.brand}
                                </span>
                                <Link to={`/product/${product._id || product.id}`} className="block mb-2">
                                  <h2 className={`font-bold text-slate-900 hover:text-indigo-600 transition-colors line-clamp-2 ${viewMode === 'list' ? 'text-xl' : 'text-lg'}`}>
                                    {product.name}
                                  </h2>
                                </Link>

                                {/* Flipkart Style Ratings & Reviews */}
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="flex items-center gap-1 bg-green-600 text-white px-1.5 py-0.5 rounded text-xs font-bold shadow-sm">
                                    {product.ratings || 0} <Star size={10} className="fill-white text-white" />
                                  </div>
                                  {product.numReviews > 0 && (
                                    <span className="text-xs font-medium text-slate-500">
                                      ({product.numReviews.toLocaleString()} Ratings & Reviews)
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Bulleted Specifications for List View */}
                              {viewMode === 'list' && product.specs && Object.keys(product.specs).length > 0 && (
                                <ul className="text-sm text-slate-600 space-y-1.5 mb-4 list-disc pl-5 marker:text-slate-300">
                                  {Object.entries(product.specs).slice(0, 6).map(([key, value]) => (
                                    <li key={key}>
                                      <span className="font-medium text-slate-800">{String(value)}</span> {key}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>

                            {/* Price & Action */}
                            <div className={`flex ${viewMode === 'list' ? 'flex-col justify-center sm:w-[240px] shrink-0 sm:border-l sm:border-gray-100 sm:pl-6 gap-4' : 'flex-wrap items-end justify-between gap-4 mt-auto pt-4 border-t border-gray-100'}`}>
                              <div>
                                <div className="flex flex-wrap items-baseline gap-2">
                                  {(() => {
                                    const hasDiscount = product.discountPrice > 0 && product.discountPrice !== product.price;
                                    const sellingPrice = hasDiscount ? Math.min(product.price, product.discountPrice) : product.price;
                                    const originalPrice = hasDiscount ? Math.max(product.price, product.discountPrice) : null;
                                    return (
                                      <>
                                        <span className="text-2xl font-black text-slate-900">&#8377;{sellingPrice?.toLocaleString('en-IN')}</span>
                                        {originalPrice && (
                                          <>
                                            <span className="text-sm font-medium text-slate-400 line-through">&#8377;{originalPrice?.toLocaleString('en-IN')}</span>
                                            <span className="text-sm font-medium text-emerald-600">
                                              {Math.round(((originalPrice - sellingPrice) / originalPrice) * 100)}% off
                                            </span>
                                          </>
                                        )}
                                      </>
                                    );
                                  })()}
                                </div>
                                {product.offers?.length > 0 && (
                                  <div className="text-[11px] font-bold text-emerald-600 mt-1 flex items-center gap-1 uppercase tracking-wide">
                                    <Tag size={12} className="text-emerald-500" /> {product.offers[0]}
                                  </div>
                                )}
                                <div className={`text-xs font-medium mt-1.5 ${product.stock > 0 ? (product.stock < 10 ? 'text-orange-500' : 'text-slate-500') : 'text-red-500'}`}>
                                  {product.stock > 0 ? (
                                    product.stock < 10 ? `Only ${product.stock} left in stock - order soon` : `In stock`
                                  ) : (
                                    <span className="font-bold">Out of stock</span>
                                  )}
                                </div>
                              </div>
                              <button className={`flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200 transition-all active:scale-95 ${viewMode === 'list' ? 'w-full' : ''}`}>
                                <ShoppingCart size={16} />
                                <span className={viewMode === 'grid' ? 'hidden sm:inline' : 'inline'}>Add to Cart</span>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

