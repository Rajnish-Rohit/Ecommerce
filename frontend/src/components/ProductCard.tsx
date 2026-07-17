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
    <div className="group relative rounded-[2rem] border border-slate-100 bg-white p-4 flex flex-col justify-between hover:shadow-soft hover:-translate-y-1 transition-all duration-300 h-full">
      {/* Top Badges & Actions */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10 pointer-events-none">
        {product.badge ? (
          <div className="rounded-full bg-red-500 px-3 py-1 text-[10px] font-extrabold text-white uppercase tracking-wider pointer-events-auto">
            {product.badge}
          </div>
        ) : (
          <div />
        )}

        <div className="flex flex-col gap-1.5 pointer-events-auto">
          <button
            onClick={handleWishlist}
            className="h-8.5 w-8.5 grid place-items-center rounded-full bg-white border border-slate-100 shadow-sm hover:scale-105 transition"
          >
            <Heart className={`h-4 w-4 transition-colors ${isWishlist ? "fill-red-500 text-red-500" : "text-slate-400"}`} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="h-8.5 w-8.5 grid place-items-center rounded-full bg-white border border-slate-100 shadow-sm hover:scale-105 transition"
          >
            <Eye className="h-4 w-4 text-slate-400" />
          </Link>
        </div>
      </div>

      {/* Main Image */}
      <Link to={`/product/${product.id}`} className="block relative aspect-square bg-slate-50/70 rounded-2xl overflow-hidden p-6 mb-4">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
        />
        {product.altImage && (
          <img
            src={product.altImage}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-700 group-hover:opacity-100 p-6 scale-105"
          />
        )}
      </Link>

      {/* Card Info */}
      <div className="px-1 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{product.brand}</p>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="mt-1 font-semibold text-slate-800 text-sm leading-snug line-clamp-2 hover:text-[#005D3B] transition-colors min-h-[40px]">
              {product.name}
            </h3>
          </Link>

          {/* Rating stars */}
          <div className="flex items-center gap-1 mt-1 text-xs text-amber-500">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200"}`}
                />
              ))}
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">({product.reviews})</span>
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-black text-lg text-[#005D3B]">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">${product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="h-10 w-10 bg-[#005D3B] hover:bg-[#004d30] text-white rounded-full grid place-items-center transition-all duration-300 shadow-md hover:scale-105"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
