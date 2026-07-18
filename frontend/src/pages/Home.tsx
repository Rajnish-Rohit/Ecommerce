import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/3d-testimonails";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

// Visual assets imports
import heroHeadphones from "@/assets/hero_headphones.png";
import promoManShopping from "@/assets/promo_man_shopping.png";
import headphones from "@/assets/product-headphones.jpg";
import bag from "@/assets/product-bag.jpg";
import sneaker from "@/assets/product-sneaker.jpg";
import sunglasses from "@/assets/product-sunglasses.jpg";
import watch2 from "@/assets/product-watch2.jpg";
import wallet from "@/assets/product-wallet.jpg";

export function Home() {
  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 selection:bg-blue-600 selection:text-white">
      <Navbar />
      <Hero />
      <BestCategories />
      <ForYou />
      <PromoBanner />
      <TrendingProducts />
      <WhyUs />
      <Reviews />
      <Footer />
    </div>
  );
}

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: i * 0.1,
    },
  }),
};

// 1. E-Commerce Hero Section
const heroSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop",
    title: "The Ultimate Tech Fest",
    subtitle: "Up to 40% Off on Premium Electronics",
    cta: "Shop Now",
    color: "from-blue-900/80 to-transparent",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    title: "Autumn Collection '24",
    subtitle: "Elevate your wardrobe with the latest trends",
    cta: "Explore Fashion",
    color: "from-rose-900/80 to-transparent",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2025&auto=format&fit=crop",
    title: "Step Into Greatness",
    subtitle: "Exclusive drops from top global brands",
    cta: "Grab Yours",
    color: "from-emerald-900/80 to-transparent",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop",
    title: "Glow Up Sale",
    subtitle: "Premium Skincare and Beauty Essentials",
    cta: "Shop Beauty",
    color: "from-pink-900/80 to-transparent",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop",
    title: "Timeless Elegance",
    subtitle: "Discover our curated collection of luxury watches",
    cta: "Discover More",
    color: "from-amber-900/80 to-transparent",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop",
    title: "Modern Living",
    subtitle: "Revamp your space with our latest home decor",
    cta: "Shop Home",
    color: "from-violet-900/80 to-transparent",
  }
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));

  return (
    <section className="relative w-full bg-slate-50 select-none pb-3 sm:pb-0 lg:pb-0">
      {/* Carousel Container */}
      <div className="relative w-full h-[calc(100vh-104px)] min-h-[420px] max-h-[750px] overflow-hidden bg-slate-900 group">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              className="w-full h-full object-cover object-center"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className={`absolute inset-0 bg-gradient-to-r ${heroSlides[currentSlide].color} via-black/40 to-transparent`} />

            {/* Content Box */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-xl">
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-white/80 font-bold uppercase tracking-wider text-sm mb-4"
                  >
                    Exclusive Offer
                  </motion.p>
                  <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white leading-tight mb-6"
                  >
                    {heroSlides[currentSlide].title}
                  </motion.h1>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg md:text-xl text-white/90 font-medium mb-8"
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 bg-white text-slate-900 font-medium px-8 py-4 rounded-full hover:bg-slate-100 transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                      {heroSlides[currentSlide].cta} <ArrowRight className="h-5 w-5" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>



        {/* Dots */}
        <div className="absolute bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 rounded-full h-2 shadow-sm ${currentSlide === idx ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Best Categories
function BestCategories() {
  const cats = [
    { name: "Premium Footwear", offer: "Min 40% Off", img: sneaker, bg: "from-blue-100/80 via-white to-cyan-100/80", shadow: "group-hover:shadow-blue-200/50" },
    { name: "Accessories", offer: "Under ₹999", img: wallet, bg: "from-pink-100/80 via-white to-rose-100/80", shadow: "group-hover:shadow-pink-200/50" },
    { name: "Designer Watches", offer: "Top Brands", img: watch2, bg: "from-amber-100/80 via-white to-yellow-100/80", shadow: "group-hover:shadow-amber-200/50" },
    { name: "Travel & Bags", offer: "Up to 60% Off", img: bag, bg: "from-emerald-100/80 via-white to-teal-100/80", shadow: "group-hover:shadow-emerald-200/50" },
    { name: "Smart Electronics", offer: "New Arrivals", img: headphones, bg: "from-purple-100/80 via-white to-fuchsia-100/80", shadow: "group-hover:shadow-purple-200/50" },
    { name: "Eyewear", offer: "Buy 1 Get 1", img: sunglasses, bg: "from-orange-100/80 via-white to-amber-100/80", shadow: "group-hover:shadow-orange-200/50" },
  ];

  return (
    <section className="py-10 md:py-12 bg-white relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-slate-50 rounded-[100%] blur-[80px] -z-10" />
      
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-8 gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display font-medium text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight"
            >
              Shop by Category
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/shop" className="group inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-medium text-sm hover:bg-[#0473e6] transition-colors shadow-lg hover:shadow-xl hover:shadow-[#0473e6]/30 active:scale-95">
              Explore All <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {cats.map((c, i) => (
            <motion.div
              key={c.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
              custom={i}
              className="h-full"
            >
              <Link
                to="/shop"
                className={`group relative flex flex-col h-full bg-gradient-to-br ${c.bg} rounded-[2rem] p-4 sm:p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${c.shadow} border border-slate-100 overflow-hidden`}
              >
                {/* Glassmorphic Offer Tag */}
                <div className="absolute top-4 right-4 z-20 bg-white/70 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm border border-white text-[9px] sm:text-[10px] font-bold text-slate-800 tracking-wide uppercase">
                  {c.offer}
                </div>
                
                {/* Subtle Background pattern/glow on hover */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/40 transition-colors duration-500 z-0" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/50 blur-[30px] rounded-full group-hover:scale-150 transition-transform duration-700 z-0" />

                {/* Product Image */}
                <div className="relative z-10 flex-grow flex items-center justify-center my-4">
                  <div className="w-full max-w-[140px] aspect-square bg-white/60 rounded-full p-2 grid place-items-center border border-white/50 shadow-sm group-hover:bg-white/80 group-hover:shadow-md transition-all duration-500 relative">
                    <img
                      src={c.img}
                      alt={c.name}
                      className="w-full h-full object-cover rounded-full shadow-[0_8px_15px_rgba(0,0,0,0.1)]"
                    />
                  </div>
                </div>
                
                {/* Title */}
                <div className="relative z-10 text-center mt-auto">
                  <h3 className="font-display font-medium text-slate-800 text-sm sm:text-base leading-tight group-hover:text-[#0473e6] transition-colors">
                    {c.name}
                  </h3>
                  <div className="h-1 w-8 bg-slate-900 rounded-full mx-auto mt-3 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 3. Recommended Deals (Simple & Clean)
function ForYou() {
  const displayItems = products.slice(0, 5); // Showing 5 items in a single row for desktop

  return (
    <section className="py-6 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-display font-medium text-2xl sm:text-3xl text-slate-800">
            Recommended Deals
          </h2>
          <Link to="/shop" className="text-sm font-bold text-[#0473e6] hover:underline flex items-center gap-1">
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {displayItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 4. Promo Banner (Mega Sale Style - Amazon/Flipkart/Myntra/Meesho Mix)
const promoImages = [
  { name: "Shopping Bags", src: promoManShopping, style: "h-full max-h-[350px] object-contain scale-125 drop-shadow-2xl" },
  { name: "Electronics", src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop", style: "h-72 sm:h-80 w-full object-cover rounded-2xl shadow-2xl border-4 border-white/20" },
  { name: "Clothes", src: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=800&auto=format&fit=crop", style: "h-72 sm:h-80 w-full object-cover rounded-2xl shadow-2xl border-4 border-white/20" },
  { name: "Mobiles", src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop", style: "h-72 sm:h-80 w-full object-cover rounded-2xl shadow-2xl border-4 border-white/20" },
  { name: "Beauty", src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop", style: "h-72 sm:h-80 w-full object-cover rounded-2xl shadow-2xl border-4 border-white/20" },
];

function PromoBanner() {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % promoImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Safeguard against HMR out-of-bounds array index
  const safeIndex = currentImgIndex % promoImages.length;
  const currentImg = promoImages[safeIndex] || promoImages[0];

  return (
    <section className="py-8 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 overflow-hidden relative flex flex-col md:flex-row items-center justify-between shadow-2xl border border-indigo-500/20">
          
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/30 rounded-full blur-[80px]" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-500/30 rounded-full blur-[80px]" />
          </div>

          <div className="p-8 sm:p-12 md:p-16 flex flex-col items-start max-w-2xl relative z-10">
            {/* Top Badges (Amazon/Meesho Style) */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-[#ff9900] text-slate-900 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded shadow-sm">
                Mega Clearance
              </span>
              <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded flex items-center gap-1">
                🚚 Free Delivery
              </span>
            </div>

            {/* Huge Typography (Myntra/Flipkart Style) */}
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white leading-[1.1] tracking-tight mb-4">
              End of Season <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                Grand Sale
              </span>
            </h2>
            
            <p className="text-lg sm:text-xl text-indigo-100 font-medium mb-8">
              50% - 80% OFF on Top Brands. <br className="hidden sm:block" />
              <span className="text-sm text-indigo-300">Plus extra 10% instant discount on select cards.</span>
            </p>

            <Link
              to="/shop"
              className="group inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-sm sm:text-base uppercase tracking-wider rounded-full px-8 py-4 shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Explore Offers <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Image Slider Area */}
          <div className="relative h-80 sm:h-96 md:h-auto md:min-h-[450px] w-full md:w-[45%] flex justify-center items-center p-8 bg-black/20 backdrop-blur-sm border-t md:border-t-0 md:border-l border-white/10 z-10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImg.name}
                src={currentImg.src}
                alt={currentImg.name}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                className={currentImg.style}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

// 5. Trending Products (Sleek Myntra/Amazon Mixed Style)
function TrendingProducts() {
  const [activeTab, setActiveTab] = useState("Fashion");
  const tabs = ["Fashion", "Movies & TV", "Electronics", "Health & Beauty", "Video Games", "Books", "Kids & Baby"];
  const displayItems = products.slice(0, 4);

  return (
    <section className="py-8 bg-slate-50 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
          <div>
            <h2 className="font-display font-medium text-2xl md:text-3xl text-slate-900">
              Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Now</span>
            </h2>
          </div>
          <Link to="/shop" className="group flex items-center text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">
            Explore All <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Modern Underline Tabs (Myntra/Ajio Vibe) */}
        <div className="flex gap-6 overflow-x-auto scrollbar-none border-b border-slate-200 mb-8 pb-1">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-bold whitespace-nowrap transition-all duration-300 relative ${
                  isActive ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {tab}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: ShieldCheck, title: "100% Original", desc: "Authentic products from trusted brands.", color: "text-blue-600", bg: "bg-blue-50" },
    { icon: Truck, title: "Free Delivery", desc: "On all orders with no minimum spend.", color: "text-green-600", bg: "bg-green-50" },
    { icon: RefreshCw, title: "Easy Returns", desc: "Hassle-free 14-day return & exchange.", color: "text-purple-600", bg: "bg-purple-50" },
    { icon: Sparkles, title: "Lowest Prices", desc: "Unbeatable deals and daily discounts.", color: "text-orange-600", bg: "bg-orange-50" },
  ];

  return (
    <section className="py-6 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((it) => (
            <div
              key={it.title}
              className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 transition-colors cursor-default group"
            >
              <div className={`h-16 w-16 rounded-full ${it.bg} ${it.color} flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                <it.icon className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-bold text-slate-800 text-lg mb-2">{it.title}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-[200px]">
                {it.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: 'Sofia Renaud',
    username: '@sofia',
    body: 'Every order arrives in impeccable status. The custom case makes unboxing feel like a true privilege.',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    country: '🇮🇹',
  },
  {
    name: 'Kenji Ito',
    username: '@kenji',
    body: 'The authentication transparency is absolute. The only online marketplace I trust for collectors.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    country: '🇯🇵',
  },
  {
    name: 'Amelia Clarke',
    username: '@amelia',
    body: 'Nexora concierge service is top tier. They sourced an archival timepiece for me in hours.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    country: '🇬🇧',
  },
  {
    name: 'Ava Green',
    username: '@ava',
    body: 'The Pan-India express delivery is incredibly fast! Ordered a designer bag and it arrived within 24 hours.',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80',
    country: '🇦🇺',
  },
  {
    name: 'Ana Miller',
    username: '@ana',
    body: 'Exceptional quality on the premium winter collection. The fabrics feel absolutely luxurious!',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80',
    country: '🇩🇪',
  },
  {
    name: 'Mateo Rossi',
    username: '@mateo',
    body: 'I purchased the elite noise-canceling headphones. Sound quality is flawless and checkout was secure.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    country: '🇮🇹',
  },
  {
    name: 'Maya Patel',
    username: '@maya',
    body: 'Finding authentic global brands in India has never been this simple. Excellent support team!',
    img: 'https://images.unsplash.com/photo-1534751516642-a131fed10495?auto=format&fit=crop&w=100&q=80',
    country: '🇮🇳',
  },
  {
    name: 'Noah Smith',
    username: '@noah',
    body: 'Hassle-free 30-day returns policy. Had to change a shoe size and the exchange took just 2 days!',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80',
    country: '🇺🇸',
  },
  {
    name: 'Lucas Stone',
    username: '@lucas',
    body: 'Outstanding customer service. They helped me track my watch shipment and kept me updated at every stage.',
    img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80',
    country: '🇫🇷',
  },
];

function TestimonialCard({ img, name, username, body, country }: (typeof testimonials)[number]) {
  return (
    <Card className="w-56 select-none bg-white border border-slate-100 shadow-md">
      <CardContent className="p-4">
        <div className="flex items-center gap-2.5">
          <Avatar className="h-9 w-9">
            <AvatarImage src={img} alt={name} />
            <AvatarFallback className="bg-[#E6F3EE] text-[#005D3B] font-extrabold">{name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
              {name} <span className="text-[10px]">{country}</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400">{username}</span>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-600 font-medium italic">"{body}"</p>
      </CardContent>
    </Card>
  );
}

function Reviews() {
  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">

        {/* Left side text column */}
        <div className="max-w-md">
          <p className="text-xs uppercase tracking-[0.3em] text-[#005D3B] mb-3 font-bold">— Patron Journals</p>
          <h2 className="font-display font-medium text-slate-950 text-4xl sm:text-5xl tracking-tight leading-[1.1] mb-6">
            Loved by <br />
            <span className="text-[#005D3B]">Collectors Worldwide.</span>
          </h2>
          <p className="text-slate-600 font-medium text-base leading-relaxed mb-8">
            Nexora is trusted by discerning shoppers globally. From archival timepieces to high-end fashion and state-of-the-art tech, our clients experience unparalleled authenticity and concierge support.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {testimonials.slice(0, 4).map((t, i) => (
                <img
                  key={i}
                  src={t.img}
                  alt={t.name}
                  className="h-9 w-9 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">12k+ Active Members</p>
              <p className="text-xs text-slate-500 font-semibold">Rated 4.9/5 stars based on 8,240 reviews</p>
            </div>
          </div>
        </div>

        {/* Right side 3D Marquee column */}
        <div className="relative w-full h-[450px] overflow-hidden rounded-[2.5rem] border border-slate-100 bg-slate-50/50 shadow-inner flex items-center justify-center">
          <div className="relative flex h-[430px] w-full items-center justify-center overflow-hidden gap-4 [perspective:1000px]">
            <div
              className="flex flex-row items-center gap-4 origin-center"
              style={{
                transform:
                  'translateX(15px) translateY(-10px) translateZ(-40px) rotateX(15deg) rotateY(-10deg) rotateZ(8deg)',
              }}
            >
              {/* Col 1 */}
              <Marquee vertical pauseOnHover repeat={3} className="[--duration:10s] gap-4">
                {testimonials.slice(0, 3).map((review) => (
                  <TestimonialCard key={review.username} {...review} />
                ))}
              </Marquee>
              {/* Col 2 */}
              <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:10s] gap-4">
                {testimonials.slice(3, 6).map((review) => (
                  <TestimonialCard key={review.username + '-rev'} {...review} />
                ))}
              </Marquee>
              {/* Col 3 */}
              <Marquee vertical pauseOnHover repeat={3} className="[--duration:10s] gap-4">
                {testimonials.slice(6, 9).map((review) => (
                  <TestimonialCard key={review.username + '-col3'} {...review} />
                ))}
              </Marquee>
            </div>

            {/* Fade Overlays */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-50/90 to-transparent"></div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-50/90 to-transparent"></div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-50/90 to-transparent"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-50/90 to-transparent"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
