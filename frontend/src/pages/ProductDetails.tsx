import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, Minus, Plus, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/slice/cartSlice";
import { toast } from "sonner";

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id) ?? products[0];
  const dispatch = useDispatch();

  const gallery = [product.image, product.altImage ?? product.image, product.image, product.altImage ?? product.image];
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeVariant, setActiveVariant] = useState("Midnight");
  const [isWishlist, setIsWishlist] = useState(false);

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  // Reset page layout when product id changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setActive(0);
    setQty(1);
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, qty }));
    toast.success(`${qty}x ${product.name} (${activeVariant}) added to your bag.`, {
      description: "Delivered in signature Nexora packaging.",
      duration: 3000,
    });
  };

  const handleWishlist = () => {
    setIsWishlist(!isWishlist);
    if (!isWishlist) {
      toast.success("Added to your wishlist.", { duration: 2000 });
    } else {
      toast.info("Removed from your wishlist.", { duration: 2000 });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-5 pb-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/shop" className="hover:text-foreground">Shop</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-10 pb-10 grid lg:grid-cols-[0.5fr_0.6fr] gap-10 lg:gap-20">
        <div>
          <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-secondary group">
            <img src={gallery[active]} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-125" />
            {product.badge && (
              <div className="absolute top-5 left-5 rounded-full bg-gradient-accent px-3 py-1 text-xs font-medium text-white z-10">{product.badge}</div>
            )}
          </div>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition ${
                  active === i ? "border-primary shadow-glow" : "border-transparent"
                }`}
              >
                <img src={g} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 h-fit">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">{product.brand}</p>
          <h1 className="mt-2 font-display font-black text-4xl md:text-5xl leading-tight text-foreground">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-accent text-accent" : "text-muted-foreground/30"}`} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">{product.rating} · {product.reviews} reviews</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display font-bold text-4xl text-foreground">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          <p className="mt-6 text-muted-foreground leading-relaxed">
            An icon reimagined. Precision-engineered, hand-finished, and delivered in signature Nexora packaging.
            Every {product.name.toLowerCase()} carries a lifetime certificate of authenticity.
          </p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3 font-semibold">Variant</p>
            <div className="flex gap-3">
              {["Midnight", "Champagne", "Rosé"].map((v) => (
                <button
                  key={v}
                  onClick={() => setActiveVariant(v)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                    activeVariant === v
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground hover:border-foreground"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-11 w-11 grid place-items-center hover:bg-secondary text-foreground rounded-l-full">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-semibold text-foreground">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="h-11 w-11 grid place-items-center hover:bg-secondary text-foreground rounded-r-full">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 rounded-full bg-gradient-primary text-white py-3.5 font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all"
            >
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className="h-12 w-12 grid place-items-center rounded-full border border-border text-foreground hover:bg-secondary transition"
            >
              <Heart className={`h-4 w-4 ${isWishlist ? "fill-accent text-accent" : "text-foreground"}`} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { icon: ShieldCheck, label: "Certified" },
              { icon: Truck, label: "Free shipping" },
              { icon: RefreshCw, label: "60-day returns" },
            ].map((t) => (
              <div key={t.label} className="rounded-2xl border border-border/60 bg-white p-4 text-center">
                <t.icon className="h-5 w-5 mx-auto text-primary" />
                <p className="mt-1.5 text-xs font-medium text-foreground">{t.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 card-luxe p-6">
            <h3 className="font-display font-semibold mb-3 text-foreground">Specifications</h3>
            <dl className="grid grid-cols-2 gap-y-2 text-sm">
              {[
                ["Movement", "Automatic"],
                ["Case", "Sapphire crystal"],
                ["Material", "Grade 5 titanium"],
                ["Water resist.", "100m"],
                ["Warranty", "24 months"],
                ["Origin", "Switzerland"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border/60 py-1.5">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="font-display font-black text-3xl md:text-4xl mb-8 text-foreground">You Might Also Love</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <Footer />
    </div>
  );
}
