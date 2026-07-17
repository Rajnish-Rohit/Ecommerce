import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products } from "@/lib/products";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCurrentUser,
  selectIsAuthenticated,
  logout,
  updateProfile,
} from "@/redux/slice/authSlice";
import { Package, Heart, MapPin, Settings, LogOut, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const tabs = [
  { key: "orders", label: "Orders", icon: Package },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "addresses", label: "Addresses", icon: MapPin },
  { key: "settings", label: "Settings", icon: Settings },
];

export function Profile() {
  const [tab, setTab] = useState("orders");
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();

  // Redirect to login if user logs out
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const handleSignOut = () => {
    dispatch(logout());
    toast.success("Signed out successfully.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-10 bg-hero text-white relative overflow-hidden">
        <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative flex items-center gap-5">
          <div className="h-20 w-20 rounded-3xl bg-gradient-primary grid place-items-center shadow-glow">
            <span className="font-display font-black text-3xl text-white">{user.name[0]}</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-1 font-semibold">{user.memberTier}</p>
            <h1 className="font-display font-black text-4xl md:text-5xl text-white">{user.name}</h1>
            <p className="mt-1 text-white/60 text-sm">{user.email} · Member since {user.memberSince}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-[260px_1fr] gap-8">
        <aside className="card-luxe p-4 h-fit">
          <ul className="space-y-1">
            {tabs.map((t) => (
              <li key={t.key}>
                <button
                  onClick={() => setTab(t.key)}
                  className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    tab === t.key ? "bg-gradient-primary text-white shadow-glow" : "hover:bg-secondary text-foreground"
                  }`}
                >
                  <t.icon className="h-4 w-4" /> {t.label}
                </button>
              </li>
            ))}
            <li className="pt-2 mt-2 border-t border-border/60">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/5"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </li>
          </ul>
        </aside>

        <div>
          {tab === "orders" && <Orders />}
          {tab === "wishlist" && <Wishlist />}
          {tab === "addresses" && <Addresses />}
          {tab === "settings" && <SettingsPanel user={user} onUpdate={(fields) => dispatch(updateProfile(fields))} />}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Orders() {
  const list = [
    { id: "NX-482910", date: "12 Nov 2025", total: 2490, status: "Delivered", item: products[0] },
    { id: "NX-481223", date: "02 Nov 2025", total: 649, status: "In transit", item: products[1] },
    { id: "NX-478112", date: "18 Oct 2025", total: 1290, status: "Delivered", item: products[2] },
  ];
  return (
    <div className="space-y-4">
      <h2 className="font-display font-bold text-2xl mb-2 text-foreground">Recent Orders</h2>
      {list.map((o) => (
        <div key={o.id} className="card-luxe p-5 grid grid-cols-[80px_1fr_auto] gap-5 items-center">
          <img src={o.item.image} className="aspect-square rounded-2xl object-cover" alt="" />
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Order {o.id}</p>
            <p className="font-display font-semibold text-lg text-foreground">{o.item.name}</p>
            <p className="text-xs text-muted-foreground">{o.date}</p>
          </div>
          <div className="text-right">
            <p className="font-display font-bold text-xl text-foreground">${o.total.toLocaleString()}</p>
            <span className={`inline-block mt-1 rounded-full px-3 py-0.5 text-xs font-semibold ${
              o.status === "Delivered" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
            }`}>{o.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Wishlist() {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6 text-foreground">Your Wishlist</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.slice(0, 3).map((p) => (
          <div key={p.id} className="card-luxe overflow-hidden">
            <img src={p.image} alt="" className="aspect-square w-full object-cover" />
            <div className="p-4">
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{p.brand}</p>
              <h3 className="font-display font-semibold text-foreground">{p.name}</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="font-display font-bold text-foreground">${p.price.toLocaleString()}</span>
                <div className="flex items-center gap-1 text-xs text-foreground"><Star className="h-3.5 w-3.5 fill-accent text-accent" /> {p.rating}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Addresses() {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6 text-foreground">Saved Addresses</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { label: "Home", addr: "21 Bond Street, London W1S 4QA · United Kingdom" },
          { label: "Atelier", addr: "45 Rue Saint-Honoré, 75001 Paris · France" },
        ].map((a) => (
          <div key={a.label} className="card-luxe p-6">
            <div className="flex items-center justify-between">
              <p className="font-display font-semibold text-foreground">{a.label}</p>
              <span className="text-xs rounded-full bg-primary/10 text-primary px-2 py-0.5 font-semibold">Default</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.addr}</p>
            <div className="mt-4 flex gap-3 text-xs font-semibold text-foreground">
              <button className="hover:text-primary">Edit</button>
              <button className="hover:text-destructive">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type SettingsPanelProps = {
  user: any;
  onUpdate: (fields: any) => void;
};

function SettingsPanel({ user, onUpdate }: SettingsPanelProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [language, setLanguage] = useState(user.language);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ name, email, phone, language });
    toast.success("Profile updated successfully!");
  };

  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6 text-foreground">Account Settings</h2>
      <form onSubmit={handleSubmit} className="card-luxe p-6 md:p-8 grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Full Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground transition"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground transition"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground transition"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Language</span>
          <input
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground transition"
          />
        </label>
        <div className="sm:col-span-2 flex justify-end">
          <button type="submit" className="rounded-full bg-gradient-primary text-white px-6 py-3 text-sm font-semibold hover:shadow-glow transition">
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}
