import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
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
    <div className="min-h-screen bg-slate-50/30 text-slate-800 selection:bg-[#005D3B] selection:text-white">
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

// 1. Hero Section
function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      sub: "Luxury Shopping Experience",
      title1: "DISCOVER",
      title2: "NEXORA",
      desc: (
        <>
          Explore handpicked premium collections with{" "}
          <span className="text-[#005D3B] font-bold">exclusive prices</span> and
          fast delivery across India.
        </>
      ),
      img: heroHeadphones,
      btnLink: "/shop",
    },
    {
      sub: "Premium Electronics",
      title1: "NEXT-GEN",
      title2: "TECH",
      desc: (
        <>
          Shop flagship smartphones, laptops, wearables, and gadgets with{" "}
          <span className="text-[#005D3B] font-bold">exclusive launch deals</span>.
        </>
      ),
      img: watch2,
      btnLink: "/shop",
    },
    {
      sub: "Fashion Without Limits",
      title1: "ELEVATE",
      title2: "YOUR STYLE",
      desc: (
        <>
          From everyday essentials to luxury fashion, discover collections that
          redefine elegance with{" "}
          <span className="text-[#005D3B] font-bold">up to 60% OFF</span>.
        </>
      ),
      img: bag,
      btnLink: "/shop",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[activeSlide];

  return (
    <section className="relative px-2 sm:px-4 py-5 md:py-1 bg-white select-none">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-gradient-to-br from-[#E6F3EE] to-[#C9E7DC] overflow-hidden p-8 sm:p-12 md:p-16 relative shadow-2xl shadow-[#005D3B]/5 min-h-[480px] md:min-h-[500px] flex items-center">
        {/* Soft lighting highlight overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-white/40 to-transparent pointer-events-none" />

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-center relative z-10 w-full">
          
          {/* Hero text */}
          <motion.div
            key={`text-${activeSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
            className="flex flex-col items-start"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2 text-[#005D3B]">
              <span className="w-6 h-[2px] bg-[#005D3B]"></span> {slide.sub}
            </p>
            <h1 className="font-display font-medium text-slate-900 text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.05] drop-shadow-sm select-none tracking-tight">
              {slide.title1} <br />
              <span className="text-[#005D3B] relative inline-block mt-1">
                {slide.title2}
              </span>
            </h1>
            <p className="mt-6 text-slate-700 text-base md:text-lg max-w-md font-medium leading-relaxed font-sans">
              {slide.desc}
            </p>
            <Link
              to={slide.btnLink}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#005D3B] text-white hover:bg-slate-900 px-8 py-4 font-bold text-base shadow-xl shadow-[#005D3B]/20 transition-all duration-300 hover:scale-105 group"
            >
              Shop Now <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Hero image with continuous floating effect */}
          <div className="relative flex justify-center items-center h-[260px] sm:h-[320px] md:h-[380px] w-full">
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full flex items-center justify-center relative z-20"
            >
              <motion.img
                key={`img-${activeSlide}`}
                initial={{ opacity: 0, scale: 0.95, rotate: -3 }}
                animate={{ opacity: 1, scale: 1.02, rotate: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                src={slide.img}
                alt="Elite Sale Item"
                className="h-full w-full object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.12)]"
              />
            </motion.div>
          </div>
        </div>

        {/* Premium Slider dots (Animated Progress) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {slides.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className="relative h-2 w-12 rounded-full bg-black/10 cursor-pointer overflow-hidden transition-all duration-300"
            >
              {idx === activeSlide && (
                <motion.div
                  key={`dot-${idx}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="absolute top-0 left-0 h-full bg-[#005D3B]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Best Categories
function BestCategories() {
  const cats = [
    { name: "Shoes", count: 128, bg: "bg-[#A3E2D7]", img: sneaker },
    { name: "Toys & Collection", count: 214, bg: "bg-[#B5C2F3]", img: wallet },
    { name: "Movies & TV", count: 76, bg: "bg-[#FBB9B9]", img: watch2 },
    { name: "Fashion", count: 138, bg: "bg-[#E3E49D]", img: bag },
    { name: "Electronics", count: 92, bg: "bg-[#ECC2D9]", img: headphones },
    { name: "Winter", count: 54, bg: "bg-[#A3DBC5]", img: sunglasses },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-800">Best Categories</h2>
          <div className="flex gap-2">
            <button className="h-9 w-9 rounded-full border border-slate-200 grid place-items-center text-slate-400 hover:text-slate-600 hover:border-slate-300 transition">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="h-9 w-9 rounded-full bg-[#005D3B] text-white grid place-items-center hover:bg-[#004d30] transition">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {cats.map((c, i) => (
            <motion.div
              key={c.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              custom={i}
            >
              <Link
                to="/shop"
                className={`group flex flex-col items-center justify-between p-6 ${c.bg} rounded-[2rem] aspect-[5/6] hover:shadow-soft hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="w-full aspect-square bg-white/60 rounded-2xl p-3 grid place-items-center overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="font-display font-extrabold text-sm text-slate-800 text-center mt-3 truncate w-full">
                  {c.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 3. For You Grid
function ForYou() {
  const displayItems = products.slice(0, 8); // Showing 8 items

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-800">For You</h2>
          <Link to="/shop" className="text-sm font-bold text-[#005D3B] hover:underline flex items-center gap-1">
            See All Product <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 4. Promo Banner
function PromoBanner() {
  return (
    <section className="py-10 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-[2.5rem] bg-gradient-to-r from-[#D9E9FA] to-[#C9DEF5] overflow-hidden p-8 md:p-12 relative flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-start max-w-lg">
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-800 leading-tight">
              Up to 50% OFF on your favorite items 🛍️
            </h2>
            <p className="mt-4 text-slate-600 font-medium">
              Limited time only — grab your deal before it's gone! ⏰
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#005D3B] hover:bg-[#004d30] text-white font-extrabold text-sm rounded-full px-7 py-3.5 shadow-md transition-all duration-300"
            >
              Shop New & Save Big <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative h-60 w-full md:w-96 flex justify-center items-center">
            <img
              src={promoManShopping}
              alt="Happy Shopper Bags Offer"
              className="h-full object-contain scale-110 md:scale-120 drop-shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// 5. Trending Products
function TrendingProducts() {
  const tabs = ["Fashion", "Movies & TV", "Electronic", "Health & Beauty", "Video Games", "Books", "Kids & Baby"];
  const displayItems = products.slice(0, 4);

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-800">Trending Products</h2>
          <Link to="/shop" className="text-sm font-bold text-[#005D3B] hover:underline flex items-center gap-1">
            See All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tab row */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-6">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 ${idx === 0
                  ? "bg-[#005D3B] text-white shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
    { icon: ShieldCheck, title: "Authenticity Guaranteed", desc: "Every item is certified by our panel of master authenticators before dispatch." },
    { icon: Truck, title: "White-Glove Delivery", desc: "Premium courier services with signatures and tracked packaging." },
    { icon: RefreshCw, title: "60-Day Serenity Return", desc: "Complimentary return shipping and custom servicing options." },
    { icon: Sparkles, title: "Private Access Drops", desc: "Invitations to archive showcases and private preorder catalogs." },
  ];
  return (
    <section className="py-20 md:py-24 bg-slate-50/40 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#005D3B] mb-4 font-bold">Why Elite Commerce</p>
            <h2 className="font-display font-black text-4xl md:text-5xl leading-tight text-slate-800 tracking-tight">The Elite Standard.</h2>
            <p className="mt-6 text-slate-500 text-base leading-relaxed font-medium">Four decades of luxury curation, modernised for discerning digital collectors.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {items.map((it) => (
              <div
                key={it.title}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-soft transition-all duration-300"
              >
                <div className="h-11 w-11 rounded-xl bg-[#E6F3EE] text-[#005D3B] grid place-items-center mb-5">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-black text-lg text-slate-800 tracking-tight">{it.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed font-medium">{it.desc}</p>
              </div>
            ))}
          </div>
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
      <CardContent className="p-4 pt-4">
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
    <section className="py-20 md:py-24 bg-white border-t border-slate-100 overflow-hidden">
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
