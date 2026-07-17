import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";


interface IconPreloaderProps {
  onLoadingComplete?: () => void;
}

export function IconPreloader({ onLoadingComplete }: IconPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isCurtainOpening, setIsCurtainOpening] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Simulate cinematic loading progress over 6 seconds (6000ms)
    const duration = 6000;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        // Step 1: Progress is 100%. Welcome Screen displays for exactly 1 second (1000ms)
        setTimeout(() => {
          // Step 2: Trigger curtain parting animation
          setIsCurtainOpening(true);
          
          // Step 3: Wait 1.2 seconds for curtains to slide off-screen, then unmount
          setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = "unset";
            if (onLoadingComplete) onLoadingComplete();
          }, 1200);
        }, 1000); // 1-second welcome screen hold
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "unset";
    };
  }, [onLoadingComplete]);

  // Determine current journey phase based on progress percentage
  const phase = Math.min(Math.floor(progress / 15), 6);

  const getStatusText = () => {
    if (progress < 15) return "Preparing Order";
    if (progress < 30) return "Packing Items";
    if (progress < 45) return "Scanning Package";
    if (progress < 60) return "Dispatching Cargo";
    if (progress < 75) return "In Transit";
    if (progress < 90) return "Out for Delivery";
    return "Welcome to Nexora";
  };

  // 3D Cardboard Box style helper classes
  const boxFace = "absolute w-24 h-24 border border-[#8a6c2d]/30 bg-gradient-to-br from-[#d4af37] to-[#a3802b] shadow-2xl flex items-center justify-center overflow-hidden";
  const tapeStyle = "absolute bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-300 h-6 w-full opacity-90 shadow-md border-y border-yellow-400/30";

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="cinematic-preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.5 } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-transparent selection:bg-transparent overflow-hidden"
          style={{ perspective: "1500px" }}
        >
          {/* ============================================================== */}
          {/* THEATRICAL PARTING CURTAINS (BACKGROUND) */}
          {/* ============================================================== */}
          {/* Left Curtain Panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isCurtainOpening ? "-100%" : 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#02180F] to-[#05291B] border-r border-[#d4af37]/10 z-0"
          />
          {/* Right Curtain Panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isCurtainOpening ? "100%" : 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#02180F] to-[#05291B] border-l border-[#d4af37]/10 z-0"
          />

          {/* Ambient Bokeh and Dust Particle Layer */}
          <motion.div 
            animate={{ opacity: isCurtainOpening ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none overflow-hidden z-10"
          >
            {/* Soft lights */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#005D3B] rounded-full blur-[140px] opacity-20" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600 rounded-full blur-[140px] opacity-10 animate-pulse" />

            {/* Glowing stars/embers */}
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-10, -100], 
                  x: [0, (i % 2 === 0 ? 25 : -25)],
                  opacity: [0, 0.6, 0],
                  scale: [1, 1.2, 0.8]
                }}
                transition={{ 
                  duration: 4 + (i % 3), 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.25 
                }}
                className="absolute w-1 h-1 bg-yellow-300/80 rounded-full"
                style={{
                  top: `${40 + (i * 2.5)}%`,
                  left: `${10 + (i * 4.2)}%`,
                }}
              />
            ))}
          </motion.div>

          {/* Top Right Mini Brand Logo (Visible after Stage 0) */}
          <AnimatePresence>
            {phase > 0 && phase < 6 && !isCurtainOpening && (
              <motion.div
                initial={{ opacity: 0, y: -20, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, y: -20, x: 20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute top-6 right-6 sm:top-10 sm:right-10 flex items-center gap-3 z-30 select-none pointer-events-none"
              >
                <img src="/NexoraLogo.png" alt="Nexora Logo" className="h-8 w-8 filter drop-shadow-[0_0_5px_rgba(234,179,8,0.25)] object-contain" />
                <div className="flex flex-col items-start">
                  <span className="font-display font-black text-sm tracking-[0.25em] bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-500 bg-clip-text text-transparent uppercase ml-[0.25em]">
                    NEXORA
                  </span>
                  <span className="text-[7px] tracking-[0.2em] text-[#d4af37]/50 font-bold uppercase mt-0.5">
                    Est. 2026
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Central content container - Fades out on curtain parting */}
          <motion.div 
            animate={{ 
              opacity: isCurtainOpening ? 0 : 1,
              scale: isCurtainOpening ? 0.95 : 1
            }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center justify-center z-20 w-full max-w-lg h-[400px]"
          >
            
            {/* ============================================================== */}
            {/* STAGE 0: Metallic NEXORA Logo Intro */}
            {/* ============================================================== */}
            {phase === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center justify-center"
              >
                <img src="/NexoraLogo.png" alt="Nexora Logo" className="h-16 w-16 mb-4 filter drop-shadow-[0_0_8px_rgba(234,179,8,0.35)] object-contain" />
                <div className="relative overflow-hidden group">
                  <h1 className="font-display font-black text-5xl tracking-[0.35em] bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-500 bg-clip-text text-transparent uppercase select-none drop-shadow-[0_0_20px_rgba(234,179,8,0.25)] ml-[0.35em]">
                    NEXORA
                  </h1>
                  {/* Gold sweep shine effect */}
                  <motion.div 
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                  />
                </div>
                <p className="text-[10px] tracking-[0.35em] text-[#d4af37]/60 font-semibold uppercase mt-4">
                  Define. Curate. Deliver.
                </p>
              </motion.div>
            )}

            {/* ============================================================== */}
            {/* STAGE 1 & 2: 3D Package Rotates & Gets Scanned */}
            {/* ============================================================== */}
            {(phase === 1 || phase === 2) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotateX: 20 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.7, y: 50 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative flex flex-col items-center justify-center w-full h-56"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 3D Package Box Structure */}
                <div className="relative w-28 h-28" style={{ transformStyle: "preserve-3d" }}>
                  <motion.div
                    animate={{ 
                      rotateY: phase === 1 ? [0, 360] : 15,
                      rotateX: phase === 1 ? [15, -15, 15] : 10,
                      rotateZ: phase === 1 ? [5, -5, 5] : 0
                    }}
                    transition={{ 
                      duration: 8, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className="w-full h-full relative"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Front Face */}
                    <div className={boxFace} style={{ transform: "rotateY(0deg) translateZ(56px)" }}>
                      <div className={tapeStyle} />
                      <div className="text-[8px] font-bold text-emerald-950/40 uppercase rotate-90 select-none">Nexora Pack</div>
                    </div>
                    {/* Back Face */}
                    <div className={boxFace} style={{ transform: "rotateY(180deg) translateZ(56px)" }}>
                      <div className={tapeStyle} />
                    </div>
                    {/* Right Face */}
                    <div className={boxFace} style={{ transform: "rotateY(90deg) translateZ(56px)" }}>
                      <div className="w-1.5 h-full bg-[#8a6c2d]/25 absolute left-1/2 -ml-[3px]" />
                    </div>
                    {/* Left Face */}
                    <div className={boxFace} style={{ transform: "rotateY(-90deg) translateZ(56px)" }}>
                      <div className="w-1.5 h-full bg-[#8a6c2d]/25 absolute left-1/2 -ml-[3px]" />
                    </div>
                    {/* Top Face */}
                    <div className={boxFace} style={{ transform: "rotateX(90deg) translateZ(56px)" }}>
                      <div className={tapeStyle} style={{ transform: "rotate(90deg)" }} />
                    </div>
                    {/* Bottom Face */}
                    <div className={boxFace} style={{ transform: "rotateX(-90deg) translateZ(56px)" }}>
                      <div className={tapeStyle} style={{ transform: "rotate(90deg)" }} />
                    </div>
                  </motion.div>
                </div>

                {/* Laser scan lines (Phase 2 only) */}
                {phase === 2 && (
                  <div className="absolute inset-x-0 w-full h-32 flex items-center justify-center pointer-events-none">
                    <motion.div
                      animate={{ y: [-60, 60, -60] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="w-48 h-[3px] bg-yellow-400 shadow-[0_0_15px_#eab308,0_0_30px_#eab308] opacity-80 rounded-full"
                    />
                  </div>
                )}
              </motion.div>
            )}

            {/* ============================================================== */}
            {/* STAGE 3: Truck Pickup */}
            {/* ============================================================== */}
            {phase === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative flex flex-col items-center justify-center w-full h-56"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Visualizing package dropping down */}
                <motion.div
                  initial={{ y: -80, opacity: 0, scale: 1.1 }}
                  animate={{ y: -10, opacity: 1, scale: 0.65 }}
                  transition={{ duration: 0.8, ease: "easeIn" }}
                  className="relative w-20 h-20"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="w-full h-full relative rotate-y-[35deg] rotate-x-[15deg]" style={{ transformStyle: "preserve-3d" }}>
                    <div className={boxFace} style={{ transform: "rotateY(0deg) translateZ(40px)" }}><div className={tapeStyle}/></div>
                    <div className={boxFace} style={{ transform: "rotateY(180deg) translateZ(40px)" }}><div className={tapeStyle}/></div>
                    <div className={boxFace} style={{ transform: "rotateY(90deg) translateZ(40px)" }} />
                    <div className={boxFace} style={{ transform: "rotateY(-90deg) translateZ(40px)" }} />
                    <div className={boxFace} style={{ transform: "rotateX(90deg) translateZ(40px)" }}><div className={tapeStyle} style={{ transform: "rotate(90deg)" }}/></div>
                    <div className={boxFace} style={{ transform: "rotateX(-90deg) translateZ(40px)" }}><div className={tapeStyle} style={{ transform: "rotate(90deg)" }}/></div>
                  </div>
                </motion.div>

                {/* Truck Container Open */}
                <motion.div
                  initial={{ x: -120, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.7, type: "spring" }}
                  className="mt-6 flex items-end gap-1"
                >
                  <div className="w-24 h-14 bg-gradient-to-br from-emerald-950 to-emerald-900 border border-emerald-500/25 rounded-l-md relative shadow-lg">
                    <div className="absolute right-0 h-full w-[2px] bg-yellow-500/40" />
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-r-lg relative shadow-md">
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-900/80 rounded-sm" />
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* ============================================================== */}
            {/* STAGE 4: Truck Driving in Transit */}
            {/* ============================================================== */}
            {phase === 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex flex-col items-center justify-center w-full h-56 overflow-hidden"
              >
                {/* Glowing Ground Grid/Road */}
                <div 
                  className="absolute bottom-4 w-[200%] h-24 border-t border-yellow-500/10 pointer-events-none opacity-40 overflow-hidden"
                  style={{
                    transform: "rotateX(75deg)",
                    backgroundImage: "linear-gradient(90deg, transparent 49%, rgba(234,179,8,0.15) 50%, transparent 51%)",
                    backgroundSize: "40px 100%",
                  }}
                >
                  <motion.div
                    animate={{ backgroundPositionY: ["0px", "80px"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="w-full h-full"
                    style={{
                      backgroundImage: "linear-gradient(0deg, transparent 49%, rgba(234,179,8,0.15) 50%, transparent 51%)",
                      backgroundSize: "100% 20px",
                    }}
                  />
                </div>

                {/* Animated City bokeh background */}
                <div className="absolute inset-0 flex items-center justify-around opacity-25 pointer-events-none">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ x: [250, -250], opacity: [0, 0.4, 0] }}
                      transition={{ duration: 3 + (i % 2), repeat: Infinity, ease: "linear", delay: i * 0.6 }}
                      className="w-8 h-8 rounded-full bg-emerald-500/30 blur-[6px]"
                    />
                  ))}
                </div>

                {/* Driving Truck */}
                <motion.div
                  animate={{ 
                    x: ["-85vw", "85vw"],
                    y: [0, -3, 0] 
                  }}
                  transition={{ 
                    x: { duration: 3.5, repeat: Infinity, ease: "linear" },
                    y: { duration: 0.3, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="flex items-end gap-1.5 z-10"
                >
                  <div className="relative">
                    {/* Trailer */}
                    <div className="w-28 h-16 bg-gradient-to-br from-emerald-950 to-emerald-900 border border-emerald-500/20 rounded-l-xl relative shadow-2xl flex items-center justify-center">
                      <span className="text-[7px] tracking-[0.25em] text-[#d4af37] font-black uppercase font-display">N E X O R A</span>
                    </div>
                    {/* Wheels */}
                    <div className="absolute -bottom-2.5 left-4 flex gap-10">
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }} 
                        className="w-5 h-5 rounded-full border-[3px] border-[#d4af37] bg-slate-900 flex items-center justify-center"
                      >
                        <div className="w-1 h-2 bg-yellow-500/50" />
                      </motion.div>
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }} 
                        className="w-5 h-5 rounded-full border-[3px] border-[#d4af37] bg-slate-900 flex items-center justify-center"
                      >
                        <div className="w-1 h-2 bg-yellow-500/50" />
                      </motion.div>
                    </div>
                  </div>

                  <div className="relative">
                    {/* Cabin */}
                    <div className="w-12 h-11 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-r-2xl relative shadow-lg">
                      {/* Windshield */}
                      <div className="absolute top-1.5 right-1 w-6 h-4 bg-emerald-950/80 rounded-tr-md rounded-bl-sm" />
                      {/* Headlight */}
                      <div className="absolute bottom-3 -right-0.5 w-1.5 h-3 bg-yellow-300 rounded-r-full shadow-[0_0_12px_rgba(253,224,71,0.8)]" />
                    </div>
                    {/* Front Wheel */}
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }} 
                      className="absolute -bottom-2.5 right-2 w-5 h-5 rounded-full border-[3px] border-[#d4af37] bg-slate-900 flex items-center justify-center"
                    >
                      <div className="w-1 h-2 bg-yellow-500/50" />
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* ============================================================== */}
            {/* STAGE 5: Golden Particle Unboxing Explosion */}
            {/* ============================================================== */}
            {phase === 5 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex flex-col items-center justify-center w-full h-56"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Floating Rising Box */}
                <motion.div
                  animate={{ y: [-10, -50], rotateY: [0, 180] }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="relative w-20 h-20"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="w-full h-full relative" style={{ transformStyle: "preserve-3d" }}>
                    <div className={boxFace} style={{ transform: "rotateY(0deg) translateZ(40px)" }}><div className={tapeStyle}/></div>
                    <div className={boxFace} style={{ transform: "rotateY(180deg) translateZ(40px)" }}><div className={tapeStyle}/></div>
                    <div className={boxFace} style={{ transform: "rotateY(90deg) translateZ(40px)" }} />
                    <div className={boxFace} style={{ transform: "rotateY(-90deg) translateZ(40px)" }} />
                    <div className={boxFace} style={{ transform: "rotateX(90deg) translateZ(40px)" }}><div className={tapeStyle} style={{ transform: "rotate(90deg)" }}/></div>
                    <div className={boxFace} style={{ transform: "rotateX(-90deg) translateZ(40px)" }}><div className={tapeStyle} style={{ transform: "rotate(90deg)" }}/></div>
                  </div>
                </motion.div>

                {/* Explosion golden spark particles */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {Array.from({ length: 30 }).map((_, i) => {
                    const angle = (i * 12) * (Math.PI / 180);
                    const distance = 90 + (i % 3) * 20;
                    const xTarget = Math.cos(angle) * distance;
                    const yTarget = Math.sin(angle) * distance;

                    return (
                      <motion.div
                        key={i}
                        initial={{ x: 0, y: -30, opacity: 1, scale: 1 }}
                        animate={{ 
                          x: xTarget, 
                          y: yTarget - 30, 
                          opacity: [1, 0.8, 0],
                          scale: [1, 1.8, 0]
                        }}
                        transition={{ duration: 1.1, ease: "easeOut", delay: 0.3 }}
                        className="absolute w-1.5 h-1.5 bg-gradient-to-r from-yellow-300 to-amber-500 rounded-full shadow-[0_0_6px_#f59e0b]"
                      />
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* ============================================================== */}
            {/* STAGE 6: Reveal & Luxury Closing Message OR Welcome Screen */}
            {/* ============================================================== */}
            {progress === 100 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center justify-center text-center px-6"
              >
                {/* Golden crest or circular target ring */}
                <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-[#d4af37]/40"
                  />
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute w-20 h-20 rounded-full border border-emerald-500/30"
                  />
                  <img src="/NexoraLogo.png" alt="Nexora Logo" className="w-12 h-12 relative z-10 filter drop-shadow-[0_0_8px_rgba(234,179,8,0.4)] object-contain" />
                </div>

                <h1 className="font-display font-black text-4xl sm:text-5xl tracking-[0.25em] bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-500 bg-clip-text text-transparent uppercase select-none drop-shadow-[0_0_20px_rgba(234,179,8,0.25)] mb-4 ml-[0.25em]">
                  WELCOME
                </h1>
                <p className="text-xs uppercase tracking-[0.4em] text-[#d4af37]/80 font-bold mb-4">
                  To Nexora Boutique
                </p>
                <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent mb-6" />
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-semibold leading-relaxed max-w-xs">
                  Your collection of curated fashion, premium electronics, & luxury essentials is ready.
                </p>
              </motion.div>
            ) : (
              phase === 6 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center justify-center"
                >
                  <img src="/NexoraLogo.png" alt="Nexora Logo" className="h-16 w-16 mb-4 filter drop-shadow-[0_0_8px_rgba(234,179,8,0.35)] object-contain" />
                  <div className="relative overflow-hidden mb-3">
                    <h1 className="font-display font-black text-5xl tracking-[0.4em] bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-500 bg-clip-text text-transparent uppercase select-none drop-shadow-[0_0_25px_rgba(234,179,8,0.35)] ml-[0.4em]">
                      NEXORA
                    </h1>
                  </div>
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-xs uppercase tracking-[0.3em] text-[#d4af37]/80 font-extrabold font-sans"
                  >
                    Experience Premium Shopping
                  </motion.span>
                </motion.div>
              )
            )}

            {/* Progress Status Text & Progress Bar Indicator */}
            {progress < 100 && (
              <motion.div 
                className="absolute bottom-0 flex flex-col items-center w-full"
                style={{ transform: "translateY(40px)" }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-3 block transition-colors duration-300">
                  {getStatusText()}
                </span>
                
                <div className="flex flex-col items-center gap-3">
                  <div className="h-[2px] w-48 bg-white/5 overflow-hidden rounded-full relative">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-yellow-400 to-[#d4af37] rounded-full shadow-[0_0_10px_rgba(234,179,8,0.6)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "linear", duration: 0.1 }}
                    />
                  </div>
                  <span className="text-[#d4af37] font-mono font-bold text-xs tracking-[0.2em] opacity-80">
                    {progress.toString().padStart(3, '0')}%
                  </span>
                </div>
              </motion.div>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
