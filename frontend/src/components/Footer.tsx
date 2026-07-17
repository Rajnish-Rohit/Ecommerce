import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
      <polygon points="9.7 15 15.3 12 9.7 9 9.7 15"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 bg-[#0b1024] text-white overflow-hidden">
      <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] mb-16">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                <span className="font-display font-black text-white text-lg">N</span>
              </div>
              <span className="font-display font-black text-2xl">NEXORA</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              A curated marketplace for the world's most iconic design. Handpicked pieces, delivered in signature Nexora packaging.
            </p>
            <div className="mt-6 flex gap-3">
              {[InstagramIcon, TwitterIcon, FacebookIcon, YoutubeIcon].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 grid place-items-center rounded-full glass-dark hover:bg-white/10 transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Discover", links: ["New Arrivals", "Best Sellers", "Timepieces", "Couture", "Fragrance"] },
            { title: "Support", links: ["Contact", "Shipping", "Returns", "Size Guide", "FAQ"] },
            { title: "Company", links: ["About", "Ateliers", "Careers", "Press", "Sustainability"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold mb-4 text-white">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link to="/shop" className="text-sm text-white/60 hover:text-white transition">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-3xl glass-dark p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-bold">Join the Nexora Circle</h3>
            <p className="text-white/60 text-sm mt-2">First access to drops, private events, and editorial stories.</p>
          </div>
          <form className="flex w-full md:w-auto gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              placeholder="your@email.com"
              className="flex-1 md:w-72 rounded-full px-5 py-3 bg-white/10 border border-white/15 text-sm placeholder:text-white/40 outline-none focus:ring-2 focus:ring-accent/60"
            />
            <button className="rounded-full bg-gradient-accent px-5 py-3 text-sm font-semibold flex items-center gap-2 hover:shadow-glow transition-all">
              Subscribe <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} NEXORA Maison. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
