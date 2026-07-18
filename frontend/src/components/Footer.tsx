import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, ShieldCheck, RefreshCw } from "lucide-react";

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
    <footer className="bg-slate-50 border-t border-slate-200 mt-12">
      {/* Top Banner (Features / Trust) */}
      <div className="mx-auto max-w-7xl px-6 py-10 border-b border-slate-200 flex flex-col sm:flex-row justify-center items-center gap-10 sm:gap-20">
        <div className="flex items-start gap-4">
          <ShieldCheck className="h-10 w-10 text-emerald-600 stroke-[1.5]" />
          <div>
            <h4 className="font-bold text-slate-800"><span className="text-emerald-600">100% ORIGINAL</span> guarantee</h4>
            <p className="text-sm text-slate-500 mt-1">for all products at nexora.com</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <RefreshCw className="h-10 w-10 text-blue-600 stroke-[1.5]" />
          <div>
            <h4 className="font-bold text-slate-800"><span className="text-blue-600">Return within 14days</span></h4>
            <p className="text-sm text-slate-500 mt-1">of receiving your order</p>
          </div>
        </div>
      </div>

      {/* Main Links */}
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">Online Shopping</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link to="/shop" className="hover:text-slate-900 font-medium">Men</Link></li>
              <li><Link to="/shop" className="hover:text-slate-900 font-medium">Women</Link></li>
              <li><Link to="/shop" className="hover:text-slate-900 font-medium">Kids</Link></li>
              <li><Link to="/shop" className="hover:text-slate-900 font-medium">Home & Living</Link></li>
              <li><Link to="/shop" className="hover:text-slate-900 font-medium">Beauty</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">Useful Links</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link to="/contact" className="hover:text-slate-900 font-medium">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-slate-900 font-medium">FAQ</Link></li>
              <li><Link to="/terms" className="hover:text-slate-900 font-medium">T&C</Link></li>
              <li><Link to="/terms" className="hover:text-slate-900 font-medium">Terms Of Use</Link></li>
              <li><Link to="/track" className="hover:text-slate-900 font-medium">Track Orders</Link></li>
              <li><Link to="/shipping" className="hover:text-slate-900 font-medium">Shipping</Link></li>
              <li><Link to="/cancel" className="hover:text-slate-900 font-medium">Cancellation</Link></li>
              <li><Link to="/returns" className="hover:text-slate-900 font-medium">Returns</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">Keep in touch</h4>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><FacebookIcon className="h-6 w-6" /></a>
              <a href="#" className="text-slate-400 hover:text-sky-500 transition-colors"><TwitterIcon className="h-6 w-6" /></a>
              <a href="#" className="text-slate-400 hover:text-pink-600 transition-colors"><InstagramIcon className="h-6 w-6" /></a>
              <a href="#" className="text-slate-400 hover:text-red-600 transition-colors"><YoutubeIcon className="h-6 w-6" /></a>
            </div>
          </div>
          
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
               <img src="/NexoraLogo.png" alt="Nexora" className="h-12 w-12 object-contain" />
               <span className="font-display font-black text-2xl tracking-tight text-slate-900 -ml-1">Nexora</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              India's ultimate destination for premium fashion and lifestyle. Discover carefully curated pieces from top brands globally.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal/Payment Strip */}
      <div className="bg-white border-t border-slate-200 py-6">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-bold text-slate-500">
            © {new Date().getFullYear()} www.nexora.com. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">100% Secure</span>
             <div className="h-8 w-12 bg-slate-100 rounded border border-slate-200 grid place-items-center text-[10px] font-black text-slate-600">VISA</div>
             <div className="h-8 w-12 bg-slate-100 rounded border border-slate-200 grid place-items-center text-[10px] font-black text-slate-600">MC</div>
             <div className="h-8 w-12 bg-slate-100 rounded border border-slate-200 grid place-items-center text-[10px] font-black text-slate-600">RUPAY</div>
             <div className="h-8 w-12 bg-slate-100 rounded border border-slate-200 grid place-items-center text-[10px] font-black text-slate-600">UPI</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
