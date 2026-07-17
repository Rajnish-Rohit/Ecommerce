import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Minus, Plus, X, Tag, ArrowRight, ShieldCheck } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  updateQty,
  removeFromCart,
  selectCartItems,
  selectCartSubtotal,
  selectCartShipping,
  selectCartTax,
  selectCartTotal,
} from "@/redux/slice/cartSlice";
import { toast } from "sonner";
import { useState } from "react";

export function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const shipping = useSelector(selectCartShipping);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "NEXORA10") {
      setPromoApplied(true);
      const discount = Math.round(subtotal * 0.1);
      setDiscountAmount(discount);
      toast.success("Promo code NEXORA10 applied: 10% off your subtotal!");
    } else {
      toast.error("Invalid promo code. Try 'NEXORA10' for 10% off.");
    }
  };

  const finalTotal = total - discountAmount;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-10 mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-accent mb-3 font-semibold">Your Selection</p>
        <h1 className="font-display font-black text-5xl text-foreground">Shopping Bag</h1>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="space-y-4">
          {items.length === 0 && (
            <div className="card-luxe p-12 text-center">
              <p className="text-muted-foreground">Your bag is empty.</p>
              <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                Continue shopping <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
          {items.map((item) => (
            <div key={item.id} className="card-luxe p-4 md:p-5 grid grid-cols-[100px_1fr] md:grid-cols-[120px_1fr_auto] gap-4 md:gap-6 items-center">
              <img src={item.image} alt={item.name} className="aspect-square w-full rounded-2xl object-cover" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{item.brand}</p>
                <h3 className="font-display font-semibold text-lg truncate text-foreground">{item.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">Midnight · Standard</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center rounded-full border border-border">
                    <button onClick={() => dispatch(updateQty({ id: item.id, delta: -1 }))} className="h-9 w-9 grid place-items-center hover:bg-secondary text-foreground rounded-l-full">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-semibold text-sm text-foreground">{item.qty}</span>
                    <button onClick={() => dispatch(updateQty({ id: item.id, delta: 1 }))} className="h-9 w-9 grid place-items-center hover:bg-secondary text-foreground rounded-r-full">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button onClick={() => { dispatch(removeFromCart(item.id)); toast.info(`${item.name} removed.`); }} className="text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1">
                    <X className="h-3 w-3" /> Remove
                  </button>
                </div>
              </div>
              <div className="col-span-2 md:col-span-1 text-right">
                <p className="font-display font-bold text-xl text-foreground">${(item.price * item.qty).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 h-fit">
          <div className="card-luxe p-6 md:p-7">
            <h3 className="font-display font-semibold text-xl text-foreground">Order Summary</h3>
            <dl className="mt-5 space-y-3 text-sm">
              <Row label="Subtotal" value={`$${subtotal.toLocaleString()}`} />
              <Row label="Shipping" value={shipping === 0 ? "Complimentary" : `$${shipping}`} />
              <Row label="Estimated tax" value={`$${tax}`} />
              {promoApplied && <Row label="Promo Discount (10%)" value={`-$${discountAmount.toLocaleString()}`} />}
              <div className="border-t border-border/60 pt-4 flex justify-between items-baseline">
                <dt className="font-display font-semibold text-lg text-foreground">Total</dt>
                <dd className="font-display font-bold text-2xl text-foreground">${finalTotal.toLocaleString()}</dd>
              </div>
            </dl>

            <div className="mt-5 flex gap-2">
              <div className="flex-1 flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <input
                  placeholder="Promo code (NEXORA10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-foreground"
                />
              </div>
              <button
                onClick={handleApplyPromo}
                className="rounded-full bg-foreground text-background px-4 text-sm font-semibold hover:bg-primary hover:text-white transition"
              >
                Apply
              </button>
            </div>

            <Link
              to={items.length === 0 ? "/shop" : "/checkout"}
              className={`mt-5 w-full rounded-full bg-gradient-primary text-white py-3.5 font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all ${
                items.length === 0 ? "pointer-events-none opacity-50" : ""
              }`}
            >
              Checkout <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground justify-center">
              <ShieldCheck className="h-3.5 w-3.5" /> Encrypted & authenticated checkout
            </p>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-foreground">{value}</dd>
    </div>
  );
}
