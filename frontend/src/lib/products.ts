import headphones from "@/assets/product-headphones.jpg";
import bag from "@/assets/product-bag.jpg";
import sneaker from "@/assets/product-sneaker.jpg";
import perfume from "@/assets/product-perfume.jpg";
import sunglasses from "@/assets/product-sunglasses.jpg";
import watch2 from "@/assets/product-watch2.jpg";
import wallet from "@/assets/product-wallet.jpg";
import heroWatch from "@/assets/hero-watch.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  altImage?: string;
  badge?: string;
  tag?: "flash" | "new" | "best" | "trending";
};

export const products: Product[] = [
  { id: "aurora-01", name: "Aurora Chrono", brand: "NEXORA Horology", category: "Watches", price: 2490, originalPrice: 3200, rating: 4.9, reviews: 214, image: heroWatch, altImage: watch2, badge: "-22%", tag: "flash" },
  { id: "obsidian-x", name: "Obsidian X Headphones", brand: "Aether Audio", category: "Audio", price: 649, originalPrice: 799, rating: 4.8, reviews: 1120, image: headphones, altImage: wallet, badge: "-19%", tag: "best" },
  { id: "roma-tote", name: "Roma Leather Tote", brand: "Maison Nexora", category: "Bags", price: 1290, rating: 4.7, reviews: 342, image: bag, altImage: sunglasses, tag: "new" },
  { id: "kinetic-01", name: "Kinetic Runner 01", brand: "Nexora Athletic", category: "Footwear", price: 320, originalPrice: 420, rating: 4.6, reviews: 987, image: sneaker, altImage: headphones, badge: "-24%", tag: "trending" },
  { id: "aurum-eau", name: "Aurum Eau de Parfum", brand: "Maison Nexora", category: "Fragrance", price: 220, rating: 4.9, reviews: 522, image: perfume, altImage: bag, tag: "best" },
  { id: "sol-shades", name: "Sol Tortoise Shades", brand: "Nexora Optique", category: "Eyewear", price: 380, rating: 4.7, reviews: 208, image: sunglasses, altImage: bag, tag: "new" },
  { id: "tourbillon", name: "Tourbillon Noir", brand: "NEXORA Horology", category: "Watches", price: 8900, rating: 5.0, reviews: 42, image: watch2, altImage: heroWatch, tag: "trending" },
  { id: "onyx-wallet", name: "Onyx Bifold Wallet", brand: "Maison Nexora", category: "Accessories", price: 240, originalPrice: 320, rating: 4.6, reviews: 611, image: wallet, altImage: headphones, badge: "-25%", tag: "flash" },
];

export const categories = [
  { name: "Timepieces", count: 128, tone: "from-blue-500/20 to-indigo-500/10" },
  { name: "Couture", count: 214, tone: "from-orange-500/20 to-rose-500/10" },
  { name: "Audio", count: 76, tone: "from-slate-800/30 to-slate-500/10" },
  { name: "Fragrance", count: 92, tone: "from-amber-500/20 to-orange-500/10" },
  { name: "Eyewear", count: 54, tone: "from-emerald-500/20 to-teal-500/10" },
  { name: "Leather", count: 138, tone: "from-yellow-700/20 to-orange-500/10" },
];

export const brands = ["Maison Nexora", "Aether Audio", "NEXORA Horology", "Nexora Athletic", "Nexora Optique"];
