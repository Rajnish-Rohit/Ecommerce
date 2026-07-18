import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";

interface IconPreloaderProps {
  onLoadingComplete?: () => void;
}

export function IconPreloader({ onLoadingComplete }: IconPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Fast e-commerce loading: 2.5 seconds total
    const duration = 2500;
    const intervalTime = 25;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = "unset";
          if (onLoadingComplete) onLoadingComplete();
        }, 400); // short exit delay
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "unset";
    };
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="ecommerce-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white selection:bg-transparent overflow-hidden"
        >
          {/* Central Logo & Animation */}
          <div className="relative flex flex-col items-center justify-center z-20">
            {/* Animated Shopping Bag / Logo combo */}
            <div className="relative mb-8 mt-12">
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 1.2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="relative z-10 w-24 h-24 bg-gradient-to-tr from-[#0473e6] to-[#00a5ff] rounded-3xl flex items-center justify-center shadow-[0_10px_40px_rgba(4,115,230,0.3)] border-b-4 border-blue-700"
              >
                <ShoppingBag className="w-12 h-12 text-white absolute" strokeWidth={1.5} />
                
                {/* Amazon style smile/arrow */}
                <motion.div
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                  className="absolute bottom-4"
                >
                  <svg width="40" height="15" viewBox="0 0 40 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 5C15 15 25 15 35 5" stroke="#ff9900" strokeWidth="3" strokeLinecap="round" />
                    <path d="M35 5L30 2M35 5L33 9" stroke="#ff9900" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Flipkart style accent dots orbiting */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20px] rounded-full border border-dashed border-slate-200"
              >
                <div className="absolute -top-1.5 left-1/2 w-3 h-3 bg-[#ff9900] rounded-full shadow-sm" />
                <div className="absolute -bottom-1.5 left-1/4 w-2 h-2 bg-[#f13abc] rounded-full shadow-sm" />
                <div className="absolute top-1/2 -right-1.5 w-2.5 h-2.5 bg-[#0473e6] rounded-full shadow-sm" />
              </motion.div>
            </div>

            {/* Brand Name (Myntra style premium typography) */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-1 mb-2 mt-4"
            >
              <div className="flex items-center gap-3">
                <img src="/NexoraLogo.png" alt="Nexora" className="h-8 w-8 object-contain drop-shadow-md" />
                <h1 className="font-display font-black text-4xl tracking-[0.2em] text-slate-900 uppercase">
                  Nexora
                </h1>
              </div>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-10"
            >
              The Big Shopping Festival
            </motion.p>

            {/* Progress bar */}
            <div className="w-64 flex flex-col items-center gap-3">
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden relative shadow-inner">
                <motion.div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#0473e6] via-[#f13abc] to-[#ff9900] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear", duration: 0.1 }}
                />
              </div>
              <span className="text-slate-400 font-bold text-[10px] tracking-wider uppercase">
                {progress < 30 ? 'Fetching Trends...' : 
                 progress < 60 ? 'Unpacking Deals...' : 
                 progress < 90 ? 'Preparing Store...' : 
                 'Ready to Shop!'}
              </span>
            </div>
          </div>

          {/* Decorative Background Elements */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full mix-blend-multiply filter blur-[80px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-100 rounded-full mix-blend-multiply filter blur-[80px]" />
            <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-yellow-100 rounded-full mix-blend-multiply filter blur-[80px]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
