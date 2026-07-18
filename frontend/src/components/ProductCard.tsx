import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import type { Product } from "@/lib/products";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/slice/cartSlice";
import { toast } from "sonner";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();
  const [isWishlist, setIsWishlist] = useState(false);

  // Calculate discount percentage
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product, qty: 1 }));
    toast.success(`${product.name} added to your bag.`, {
      duration: 2000,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlist(!isWishlist);
    if (!isWishlist) {
      toast.success("Added to your wishlist.", { duration: 1500 });
    } else {
      toast.info("Removed from your wishlist.", { duration: 1500 });
    }
  };

  return (
    <div className="group relative bg-white border border-transparent hover:border-slate-100 rounded-2xl flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden h-full pb-4">
      
      {/* Top Image Section */}
      <div className="relative aspect-square bg-slate-50 overflow-hidden rounded-t-2xl mb-4">
        {/* Sleek Minimal Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10 pointer-events-none">
          {product.badge ? (
            <div className="bg-slate-900 text-white px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase rounded">
              {product.badge}
            </div>
          ) : discount > 0 ? (
            <div className="bg-white/80 backdrop-blur-sm text-slate-800 px-2 py-1 text-[10px] font-bold tracking-wider rounded border border-slate-200/50">
              {discount}% OFF
            </div>
          ) : null}
        </div>

        {/* Floating Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
          <button
            onClick={handleWishlist}
            className="h-9 w-9 flex items-center justify-center rounded-full bg-white shadow-sm hover:scale-105 hover:shadow transition-all text-slate-400 hover:text-rose-500"
          >
            <Heart className={`h-4.5 w-4.5 transition-colors ${isWishlist ? "fill-rose-500 text-rose-500" : ""}`} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="h-9 w-9 flex items-center justify-center rounded-full bg-white shadow-sm hover:scale-105 hover:shadow transition-all text-slate-400 hover:text-slate-900"
          >
            <Eye className="h-4.5 w-4.5" />
          </Link>
        </div>

        {/* Product Images */}
        <Link to={`/product/${product.id}`} className="w-full h-full block">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105 p-6"
          />
        </Link>
      </div>

      {/* Product Details Section - Clean & Minimal */}
      <div className="px-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-medium mb-1 truncate">{product.brand}</p>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-semibold text-slate-800 text-sm leading-snug line-clamp-2 group-hover:text-slate-600 transition-colors mb-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-auto pt-3">
          {/* Rating (Clean style) */}
          <div className="flex items-center gap-1.5 mb-3 text-slate-500">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-slate-700">{product.rating.toFixed(1)}</span>
            <span className="text-xs">({product.reviews})</span>
          </div>

          {/* Pricing & Add to Cart */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-display font-medium text-lg text-slate-900">
                &#8377;{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through -mt-1">
                  &#8377;{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className="h-10 w-10 bg-slate-900 hover:bg-slate-800 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-md"
              aria-label="Add to cart"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
