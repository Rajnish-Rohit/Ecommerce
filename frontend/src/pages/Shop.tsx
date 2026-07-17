import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products, brands, categories } from "@/lib/products";
import { SlidersHorizontal, Star, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Shop() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [price, setPrice] = useState(10000);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const toggleCategory = (catName: string) => {
    // Map visual category names to actual product category strings
    const catMap: Record<string, string> = {
      "Timepieces": "Watches",
      "Couture": "Bags", // Roma Tote is category "Bags"
      "Audio": "Audio",
      "Fragrance": "Fragrance",
      "Eyewear": "Eyewear",
      "Leather": "Accessories", // Wallet is Accessories
    };
    const targetCat = catMap[catName] || catName;

    setSelectedCategories((prev) =>
      prev.includes(targetCat) ? prev.filter((c) => c !== targetCat) : [...prev, targetCat]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
    );
  };

  const handleReset = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPrice(10000);
    setSelectedRatings([]);
    setSortBy("featured");
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
          // Special fallback checks for Bags / Accessories mapping
          if (p.category === "Bags" && selectedCategories.includes("Bags")) return true;
          if (p.category === "Accessories" && selectedCategories.includes("Accessories")) return true;
          return false;
        }
        return true;
      })
      .filter((p) => {
        if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
        return true;
      })
      .filter((p) => p.price <= price)
      .filter((p) => {
        if (selectedRatings.length > 0) {
          const floorRating = Math.floor(p.rating);
          const hasMatch = selectedRatings.some((r) => floorRating >= r);
          if (!hasMatch) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0; // featured (default array ordering)
      });
  }, [selectedCategories, selectedBrands, price, selectedRatings, sortBy]);

  const sortLabel = {
    featured: "Featured",
    "price-asc": "Price: Low to High",
    "price-desc": "Price: High to Low",
    rating: "Rating",
  }[sortBy];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-5 pb-5 bg-hero text-white relative overflow-hidden">
        <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">The Collection</p>
          <h1 className="font-display font-medium text-3xl md:text-4xl text-white">Shop NEXORA</h1>
          <p className="mt-4 text-white/60">A curated edit of {products.length}+ pieces, updated weekly by our creative directors.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="lg:sticky lg:top-28 h-fit card-luxe p-6">
          <div className="flex items-center justify-between mb-5 pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-foreground" />
              <h3 className="font-display font-semibold text-foreground">Filters</h3>
            </div>
            {(selectedCategories.length > 0 || selectedBrands.length > 0 || price < 10000 || selectedRatings.length > 0) && (
              <button onClick={handleReset} className="text-xs text-accent font-semibold hover:underline">
                Clear all
              </button>
            )}
          </div>

          <FilterGroup title="Category">
            <div className="space-y-2">
              {categories.map((c) => {
                const catMap: Record<string, string> = {
                  "Timepieces": "Watches",
                  "Couture": "Bags",
                  "Audio": "Audio",
                  "Fragrance": "Fragrance",
                  "Eyewear": "Eyewear",
                  "Leather": "Accessories",
                };
                const mappedName = catMap[c.name] || c.name;
                const isChecked = selectedCategories.includes(mappedName);

                return (
                  <label key={c.name} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary text-foreground transition">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleCategory(c.name)}
                      className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                    />
                    <span>{c.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{c.count}</span>
                  </label>
                );
              })}
            </div>
          </FilterGroup>

          <FilterGroup title="Brand">
            <div className="space-y-2">
              {brands.map((b) => {
                const isChecked = selectedBrands.includes(b);
                return (
                  <label key={b} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary text-foreground transition">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleBrand(b)}
                      className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                    />
                    <span>{b}</span>
                  </label>
                );
              })}
            </div>
          </FilterGroup>

          <FilterGroup title="Price">
            <div>
              <input
                type="range"
                min={0}
                max={10000}
                step={100}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-[var(--primary)] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>$0</span>
                <span className="font-semibold text-foreground">${price.toLocaleString()}</span>
                <span>$10k+</span>
              </div>
            </div>
          </FilterGroup>

          <FilterGroup title="Rating">
            {[5, 4, 3].map((r) => {
              const isChecked = selectedRatings.includes(r);
              return (
                <label key={r} className="flex items-center gap-2 text-sm cursor-pointer mb-2 hover:text-primary text-foreground transition">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleRating(r)}
                    className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                  />
                  <span className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < r ? "fill-accent text-accent" : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="text-muted-foreground">& up</span>
                </label>
              );
            })}
          </FilterGroup>
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> pieces
            </p>
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium hover:shadow-soft text-foreground transition"
              >
                Sort: {sortLabel} <ChevronDown className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {showSortDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-border/80 shadow-luxe p-2 z-20"
                  >
                    {[
                      { value: "featured", label: "Featured" },
                      { value: "price-asc", label: "Price: Low to High" },
                      { value: "price-desc", label: "Price: High to Low" },
                      { value: "rating", label: "Rating" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setSortBy(opt.value as any);
                          setShowSortDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-colors ${
                          sortBy === opt.value
                            ? "bg-secondary font-semibold text-primary"
                            : "hover:bg-secondary/60 text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="card-luxe p-16 text-center">
              <p className="text-muted-foreground text-lg">No pieces found matching your filter selection.</p>
              <button
                onClick={handleReset}
                className="mt-4 rounded-full bg-gradient-primary text-white px-6 py-2.5 font-semibold text-sm hover:shadow-glow transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6"
            >
              <AnimatePresence>
                {filteredProducts.map((p) => (
                  <motion.div
                    layout
                    key={p.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {filteredProducts.length > 0 && (
            <div className="mt-14 flex items-center justify-center gap-2">
              {["1", "2", "3", "…", "8"].map((n, i) => (
                <button
                  key={i}
                  className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                    n === "1"
                      ? "bg-gradient-primary text-white shadow-glow"
                      : "border border-border hover:bg-secondary text-foreground"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-4 border-b border-border/60 last:border-none">
      <h4 className="font-display font-semibold text-sm mb-3 text-foreground">{title}</h4>
      {children}
    </div>
  );
}
