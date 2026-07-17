import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { selectIsAuthenticated, selectAuthLoading } from "@/redux/slice/authSlice";
import { loginUser } from "@/redux/thunk/authThunk";
import type { AppDispatch } from "@/store";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export function Login() {
  const [email, setEmail] = useState("alex@nexora.com");
  const [password, setPassword] = useState("password");
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector(selectAuthLoading);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/profile");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter email address.");
      return;
    }
    try {
      const result = await dispatch(loginUser({ email }));
      if (loginUser.fulfilled.match(result)) {
        toast.success("Welcome to NEXORA Circle.");
        navigate("/profile");
      } else {
        toast.error(result.payload as string || "Authentication failed.");
      }
    } catch (err) {
      toast.error("Authentication failed.");
    }
  };

  return (
    <AuthShell title="Welcome Back." subtitle="Sign in to access your Nexora Circle.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field
          icon={<Mail className="h-4 w-4" />}
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          icon={<Lock className="h-4 w-4" />}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex items-center justify-between text-xs text-white/60">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded bg-white/10 border-white/20" /> Remember me
          </label>
          <a href="#" className="hover:text-white" onClick={(e) => e.preventDefault()}>Forgot password?</a>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-gradient-primary text-white py-3.5 font-semibold flex items-center justify-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Verifying...
            </>
          ) : (
            <>
              Sign In <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
      <div className="relative my-6 text-center">
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
        <span className="relative bg-[#0F172A] px-3 text-xs uppercase tracking-widest text-white/40">or</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="rounded-full glass-dark py-3 text-sm hover:bg-white/10 transition text-white">Google</button>
        <button className="rounded-full glass-dark py-3 text-sm hover:bg-white/10 transition text-white">Apple</button>
      </div>
      <p className="mt-6 text-center text-sm text-white/60">
        New to Nexora?{" "}
        <Link to="/register" className="text-accent font-semibold hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-hero relative overflow-hidden grid place-items-center px-4 py-16">
      <div className="absolute top-1/4 -left-24 h-96 w-96 rounded-full bg-primary/40 blur-3xl animate-blob" />
      <div className="absolute bottom-0 -right-24 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-glow/30 blur-3xl animate-blob" style={{ animationDelay: "-3s" }} />

      <div className="relative w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
            <span className="font-display font-black text-white text-lg">N</span>
          </div>
          <span className="font-display font-black text-white text-2xl">NEXORA</span>
        </Link>
        <div className="glass-dark rounded-[2rem] p-8 md:p-10 shadow-luxe">
          <h1 className="font-display font-black text-3xl text-white">{title}</h1>
          <p className="mt-2 text-white/60 text-sm">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Field({ icon, ...props }: { icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 px-4 py-3.5 focus-within:border-accent/60 focus-within:bg-white/10 transition">
      <span className="text-white/50">{icon}</span>
      <input
        {...props}
        className="flex-1 bg-transparent outline-none text-white placeholder:text-white/40 text-sm"
      />
    </div>
  );
}
