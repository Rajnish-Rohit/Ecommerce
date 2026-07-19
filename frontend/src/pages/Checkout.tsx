import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useSelector } from "react-redux";
import {
  clearCart,
  selectCartItems,
  selectCartSubtotal,
  selectCartTax,
  selectCartTotal,
} from "@/redux/slice/cartSlice";
import { useAppDispatch } from "@/redux/hooks";
import { placeOrderThunk } from "@/redux/thunk/orderThunk";
import { Check, CreditCard, Truck, MapPin, ClipboardCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const steps = [
  { key: "shipping", label: "Shipping", icon: Truck },
  { key: "address", label: "Address", icon: MapPin },
  { key: "payment", label: "Payment", icon: CreditCard },
  { key: "review", label: "Review", icon: ClipboardCheck },
];

export function Checkout() {
  const [step, setStep] = useState(0);
  const dispatch = useAppDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const navigate = useNavigate();

  // Redirect to shop if cart is empty and we aren't displaying a success state
  useEffect(() => {
    if (items.length === 0 && step !== 4) {
      navigate("/shop");
    }
  }, [items, navigate, step]);

  const [addressData, setAddressData] = useState({
    firstName: "Alex",
    lastName: "Doe",
    address: "21 Bond Street",
    city: "London",
    postalCode: "W1S 4QA",
    country: "United Kingdom",
    phone: "+44 20 7946 0021",
  });

  const [shippingMethod, setShippingMethod] = useState("Concierge Delivery");

  const [paymentData, setPaymentData] = useState({
    cardNumber: "•••• •••• •••• 4242",
    cardholder: "Alex Doe",
    expiry: "12 / 28",
    cvc: "•••",
    zip: "W1S 4QA",
  });

  const handlePlaceOrder = async () => {
    try {
      const shippingAddress = {
        address: addressData.address,
        city: addressData.city,
        postalCode: addressData.postalCode,
        country: addressData.country
      };

      const resultAction = await dispatch(placeOrderThunk({
        shippingAddress,
        items
      }));

      if (placeOrderThunk.fulfilled.match(resultAction)) {
        toast.success("Order Placed Successfully!", {
          description: `Thank you for shopping at NEXORA. Confirmation sent to your email.`,
          duration: 5000,
        });
        dispatch(clearCart());
        setStep(4); // Success step
      } else {
        throw new Error(resultAction.payload as string || "Failed to place order");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to place order. Please try again.");
    }
  };

  const handleInputChange = (field: string, val: string, type: "address" | "payment") => {
    if (type === "address") {
      setAddressData((prev) => ({ ...prev, [field]: val }));
    } else {
      setPaymentData((prev) => ({ ...prev, [field]: val }));
    }
  };

  if (step === 4) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-32 text-center max-w-md mx-auto">
          <div className="h-20 w-20 rounded-full bg-primary/10 text-primary grid place-items-center mb-8 animate-bounce">
            <Check className="h-10 w-10" />
          </div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-3 font-semibold">Thank You</p>
          <h1 className="font-display font-black text-4xl mb-4 text-foreground">Order Confirmed.</h1>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Your order has been recorded and is being prepared by our ateliers. An email confirmation has been sent with tracking details.
          </p>
          <Link
            to="/shop"
            className="w-full rounded-full bg-gradient-primary text-white py-3.5 font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-10 mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-accent mb-3 font-semibold">Secure Checkout</p>
        <h1 className="font-display font-black text-4xl md:text-5xl text-foreground">Complete Your Order</h1>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-24 grid lg:grid-cols-[1fr_380px] gap-10">
        <div>
          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-10">
            {steps.map((s, i) => (
              <div key={s.key} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div className={`h-11 w-11 rounded-full grid place-items-center transition-all ${
                    i <= step ? "bg-gradient-primary text-white shadow-glow" : "bg-secondary text-muted-foreground"
                  }`}>
                    {i < step ? <Check className="h-5 w-5" /> : <s.icon className="h-4 w-4" />}
                  </div>
                  <span className={`mt-2 text-xs font-semibold ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
                </div>
                {i < steps.length - 1 && <div className={`h-px flex-1 -mt-6 mx-2 ${i < step ? "bg-primary" : "bg-border"}`} />}
              </div>
            ))}
          </div>

          <div className="card-luxe p-6 md:p-8">
            {step === 0 && (
              <ShippingStep
                shippingMethod={shippingMethod}
                setShippingMethod={setShippingMethod}
              />
            )}
            {step === 1 && (
              <AddressStep
                addressData={addressData}
                onChange={(f, v) => handleInputChange(f, v, "address")}
              />
            )}
            {step === 2 && (
              <PaymentStep
                paymentData={paymentData}
                onChange={(f, v) => handleInputChange(f, v, "payment")}
              />
            )}
            {step === 3 && (
              <ReviewStep
                items={items}
                shippingMethod={shippingMethod}
                addressData={addressData}
                paymentData={paymentData}
              />
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {step < steps.length - 1 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="rounded-full bg-gradient-primary text-white px-6 py-3 text-sm font-semibold inline-flex items-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="rounded-full bg-gradient-accent text-white px-6 py-3 text-sm font-semibold inline-flex items-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  Place Order <Check className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 h-fit">
          <div className="card-luxe p-6">
            <h3 className="font-display font-semibold mb-4 text-foreground">Order Items</h3>
            <div className="space-y-3 max-h-72 overflow-auto pr-1">
              {items.map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <img src={p.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {p.qty}</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">${(p.price * p.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-border/60 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="text-foreground">Complimentary</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Estimated Tax</span><span className="text-foreground">${tax.toLocaleString()}</span></div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-border/60">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">${total.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <Link to="/cart" className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> Back to bag
          </Link>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function Input({ label, ...props }: InputProps) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        {...props}
        className="mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground transition"
      />
    </label>
  );
}

type ShippingStepProps = {
  shippingMethod: string;
  setShippingMethod: (val: string) => void;
};

function ShippingStep({ shippingMethod, setShippingMethod }: ShippingStepProps) {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-1 text-foreground">Shipping Method</h2>
      <p className="text-sm text-muted-foreground mb-6">Complimentary on all orders over $500.</p>
      <div className="space-y-3">
        {[
          { name: "Concierge Delivery", desc: "1–2 business days · signature required", price: "Complimentary" },
          { name: "Standard Express", desc: "3–5 business days", price: "$18" },
          { name: "White-Glove Setup", desc: "Personal presentation & set-up", price: "$95" },
        ].map((o) => (
          <label
            key={o.name}
            className={`flex items-center gap-4 rounded-2xl border bg-white p-4 cursor-pointer hover:border-primary transition ${
              shippingMethod === o.name ? "border-primary ring-2 ring-primary/10" : "border-border"
            }`}
          >
            <input
              type="radio"
              name="ship"
              checked={shippingMethod === o.name}
              onChange={() => setShippingMethod(o.name)}
              className="accent-[var(--primary)] h-4 w-4"
            />
            <div className="flex-1">
              <p className="font-semibold text-foreground">{o.name}</p>
              <p className="text-xs text-muted-foreground">{o.desc}</p>
            </div>
            <span className="font-semibold text-sm text-foreground">{o.price}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

type AddressStepProps = {
  addressData: any;
  onChange: (field: string, val: string) => void;
};

function AddressStep({ addressData, onChange }: AddressStepProps) {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6 text-foreground">Shipping Address</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="First Name" value={addressData.firstName} onChange={(e) => onChange("firstName", e.target.value)} />
        <Input label="Last Name" value={addressData.lastName} onChange={(e) => onChange("lastName", e.target.value)} />
        <div className="sm:col-span-2">
          <Input label="Address" value={addressData.address} onChange={(e) => onChange("address", e.target.value)} />
        </div>
        <Input label="City" value={addressData.city} onChange={(e) => onChange("city", e.target.value)} />
        <Input label="Postal Code" value={addressData.postalCode} onChange={(e) => onChange("postalCode", e.target.value)} />
        <Input label="Country" value={addressData.country} onChange={(e) => onChange("country", e.target.value)} />
        <Input label="Phone" value={addressData.phone} onChange={(e) => onChange("phone", e.target.value)} />
      </div>
    </div>
  );
}

type PaymentStepProps = {
  paymentData: any;
  onChange: (field: string, val: string) => void;
};

function PaymentStep({ paymentData, onChange }: PaymentStepProps) {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6 text-foreground">Payment</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Input label="Card Number" placeholder="•••• •••• •••• ••••" value={paymentData.cardNumber} onChange={(e) => onChange("cardNumber", e.target.value)} />
        </div>
        <Input label="Cardholder" value={paymentData.cardholder} onChange={(e) => onChange("cardholder", e.target.value)} />
        <Input label="Expiry" placeholder="MM / YY" value={paymentData.expiry} onChange={(e) => onChange("expiry", e.target.value)} />
        <Input label="CVC" placeholder="•••" value={paymentData.cvc} onChange={(e) => onChange("cvc", e.target.value)} />
        <Input label="ZIP" value={paymentData.zip} onChange={(e) => onChange("zip", e.target.value)} />
      </div>
    </div>
  );
}

type ReviewStepProps = {
  items: any[];
  shippingMethod: string;
  addressData: any;
  paymentData: any;
};

function ReviewStep({ shippingMethod, addressData, paymentData }: ReviewStepProps) {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6 text-foreground">Review & Confirm</h2>
      <div className="space-y-4 text-sm text-foreground">
        <div className="rounded-2xl bg-secondary p-4">
          <span className="font-semibold text-foreground">Shipping Method:</span> {shippingMethod}
        </div>
        <div className="rounded-2xl bg-secondary p-4">
          <span className="font-semibold text-foreground">Shipping Address:</span> {addressData.firstName} {addressData.lastName} · {addressData.address}, {addressData.city} {addressData.postalCode} · {addressData.country}
        </div>
        <div className="rounded-2xl bg-secondary p-4">
          <span className="font-semibold text-foreground">Payment:</span> Card ending in {paymentData.cardNumber.slice(-4)} (Holder: {paymentData.cardholder})
        </div>
        <p className="text-xs text-muted-foreground">By placing your order you agree to Nexora's Terms of Sale.</p>
      </div>
    </div>
  );
}
