import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Truck, RefreshCw, Star, ShoppingBag, CreditCard, Headphones, Compass, Eye, Target } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

// Zero-dependency Luxury 3D Tilt Component
function Tilt({ 
  children, 
  className = "", 
  scale = 1.02, 
  perspective = 1000 
}: { 
  children: React.ReactNode; 
  className?: string; 
  scale?: number; 
  perspective?: number; 
}) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    // Max 8 degrees tilt for a refined look
    setRotateX(((yc - y) / yc) * 8);
    setRotateY(((x - xc) / xc) * 8);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY, scale: rotateX || rotateY ? scale : 1 }}
      transition={{ type: "spring" as const, stiffness: 200, damping: 22 }}
      style={{ transformStyle: "preserve-3d", perspective }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 3D Stagger Container Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// 3D "Reveal" Variant - Rotates up into place
const item3DVariants = {
  hidden: { 
    opacity: 0, 
    y: 60, 
    rotateX: -25, 
    rotateY: 10 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0, 
    rotateY: 0,
    transition: { 
      type: "spring" as const, 
      stiffness: 60, 
      damping: 18, 
      duration: 0.7 
    }
  },
};

export function AboutUs() {
  const whyUs = [
    { icon: ShoppingBag, title: "Curated Quality", desc: "Global brands across electronics, fashion, and home.", color: "bg-sky-100 text-sky-700 border-sky-200" },
    { icon: Truck, title: "Pan-India Express", desc: "Safe, tracked package deliveries to your doorstep.", color: "bg-teal-100 text-teal-700 border-teal-200" },
    { icon: CreditCard, title: "Encrypted Payments", desc: "Fully secure SSL checkouts and gateways.", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { icon: Target, title: "Exclusive Value", desc: "Unbeatable seasonal promotions and rewards.", color: "bg-amber-100 text-amber-700 border-amber-200" },
    { icon: RefreshCw, title: "Hassle-Free Returns", desc: "Simple 30-day policy and quick refunds.", color: "bg-red-100 text-red-700 border-red-200" },
    { icon: Headphones, title: "24/7 Concierge", desc: "Dedicated support helper desk always available.", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
  ];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects for hero
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#005D3B] selection:text-white font-sans overflow-x-hidden" style={{ perspective: "2000px" }}>
      <Navbar />

      {/* Hero Section */}
      <section ref={heroRef} className="relative px-4 sm:px-6 py-4 md:py-4 bg-white z-10">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="mx-auto max-w-7xl rounded-[3rem] bg-gradient-to-br from-[#f0f9f6] to-[#d9f0e7] overflow-hidden p-10 md:p-10 relative shadow-2xl shadow-[#005D3B]/5 border border-white/50"
        >
          {/* Animated 3D Floating blob bg */}
          <motion.div 
            animate={{ 
              rotateX: [0, 10, 0], 
              rotateY: [0, -10, 0], 
              y: [0, 15, 0],
              scale: [1, 1.03, 1]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut"}}
            className="absolute top-5 right-40 w-70 h-70 bg-white rounded-full blur-[100px] opacity-70 pointer-events-none" 
          />
          
          <div className="absolute inset-0 bg-radial-gradient from-white/50 to-transparent pointer-events-none" />
          
          <motion.div style={{ y: textY }} className="relative z-10 max-w-6xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm font-bold uppercase tracking-[0.3em] text-[#005D3B] mb-4 block"
            >
              — Define. Curate. Deliver.
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="font-display font-medium text-slate-950 text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-[0.95] mb-8"
            >
              About <span className="text-[#005D3B]">Nexora</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-slate-700 text-lg md:text-xl font-medium leading-relaxed max-w-3xl"
            >
              At Nexora, we believe shopping should be simple, enjoyable, and inspiring. We construct a trusted world of premium products across fashion, electronics, and lifestyle—all in one seamless destination.
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Detailed Editorial Row with 3D Side Cards */}
      <section className="py-8 md:py-10 bg-white relative z-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-[1fr,minmax(340px,400px)] gap-16 items-start">
          
          {/* Left Text */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={containerVariants}
            className="space-y-8 mt-4"
          >
            <motion.h2 variants={item3DVariants} className="font-display font-black text-4xl md:text-5xl text-slate-950 tracking-tight leading-tight">
              Our Story &<br/> Unwavering Commitment
            </motion.h2>
            <motion.p variants={item3DVariants} className="text-slate-600 text-lg font-medium leading-relaxed">
              We carefully curate every product to ensure exceptional quality, competitive pricing, and outstanding value. Whether you're looking for the latest technology, timeless fashion, or everyday essentials, Nexora offers a seamless shopping experience backed by secure payments, fast delivery, and reliable customer support.
            </motion.p>
            <motion.p variants={item3DVariants} className="text-slate-600 text-lg font-medium leading-relaxed">
              Customer satisfaction is at the heart of everything we do. We're committed to making online shopping convenient, transparent, and accessible for everyone.
            </motion.p>
            <motion.div variants={item3DVariants} className="border-l-4 border-[#005D3B] pl-6 py-2 italic text-[#005D3B] font-semibold text-xl font-serif bg-[#E6F3EE] rounded-r-2xl shadow-inner shadow-[#005D3B]/5">
              "Nexora isn't just an online store—it's your trusted shopping destination for quality, style, and innovation."
            </motion.div>
          </motion.div>

          {/* Right Mission & Vision Cards with TILT */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="grid gap-8 sticky top-24"
          >
            {[
              { icon: Compass, title: "Our Mission", desc: "To redefine online shopping by delivering high-quality products, exceptional customer service, and a seamless digital experience that customers can trust." },
              { icon: Eye, title: "Our Vision", desc: "To become India's most trusted and customer-centric eCommerce platform, connecting millions of shoppers with premium products at the best prices." },
            ].map((card) => (
              <motion.div key={card.title} variants={item3DVariants}>
                {/* 3D TILT WRAPPER */}
                <Tilt 
                  perspective={1000} 
                  scale={1.02} 
                  className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-950/5 relative group transition-all duration-300 will-change-transform cursor-default"
                >
                  <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent group-hover:border-[#005D3B]/10 transition-colors pointer-events-none" />
                  <div className="h-14 w-14 rounded-2xl bg-[#E6F3EE] text-[#005D3B] grid place-items-center mb-6 shadow-lg shadow-[#005D3B]/10 border border-[#005D3B]/10">
                    <card.icon className="h-6 w-6" strokeWidth={2.5}/>
                  </div>
                  <h3 className="font-display font-black text-2xl text-slate-950 mb-3 tracking-tight">{card.title}</h3>
                  <p className="text-base text-slate-600 font-medium leading-relaxed">
                    {card.desc}
                  </p>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - 3D Grid */}
      <section className="py-20 md:py-28 bg-slate-50 relative z-10 border-t border-slate-100 shadow-inner">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#005D3B] mb-3 block">— Premium Standards</span>
            <h2 className="font-display font-medium text-4xl md:text-5xl text-slate-950 tracking-tight mt-2">Why Choose Nexora?</h2>
            <p className="text-slate-600 font-medium text-lg mt-4 max-w-xl mx-auto">India-wide premium logistics, robust security, and curated luxury pricing.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={containerVariants}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {whyUs.map((w) => (
              <motion.div
                key={w.title}
                variants={item3DVariants}
                className="will-change-transform"
              >
                {/* TILT wrapper */}
                <Tilt perspective={1500} scale={1.03} className="h-full">
                  <div className="bg-white h-full p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-950/5 flex flex-col gap-5 hover:border-[#005D3B]/20 transition-all duration-300 group cursor-pointer">
                    <div className={`h-14 w-14 rounded-2xl ${w.color} border grid place-items-center shrink-0 shadow-inner shadow-white/70 group-hover:scale-106 transition-transform duration-200`}>
                      <w.icon className="h-6 w-6" strokeWidth={2.5}/>
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-lg text-slate-950 tracking-tight group-hover:text-indigo-800">{w.title}</h4>
                      <p className="text-sm text-slate-700 font-medium mt-2 leading-relaxed">{w.desc}</p>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Promise - Sophisticated 3D panel */}
      <section className="py-7 md:py-7 bg-white relative z-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <Tilt perspective={2000} scale={1.01}>
            <motion.div 
                initial={{ opacity: 0, rotateX: 30 }}
                whileInView={{ opacity: 1, rotateX: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{ type: "spring", stiffness: 40, damping: 15 }}
                className="bg-[#005D3B] rounded-[3rem] p-8 md:p-12 border-4 border-white shadow-2xl shadow-[#005D3B]/30 max-w-5xl mx-auto relative overflow-hidden"
            >
              {/* Bg decorative element */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none"/>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C9E7DC]/20 rounded-full blur-3xl pointer-events-none"/>

              <div className="relative z-10">
                <Star className="h-10 w-10 text-[#C9E7DC] mb-6 mx-auto" fill="#C9E7DC"/>
                <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-tight leading-tight">Our Elevated Promise</h3>
                <p className="text-[#C9E7DC] text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
                  Every purchase at Nexora is backed by our commitment to quality, transparency, and customer satisfaction. We strive to make every shopping experience effortless, secure, and rewarding.
                </p>
              </div>
            </motion.div>
          </Tilt>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutUs;