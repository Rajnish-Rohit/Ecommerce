import { Link, useNavigate } from "react-router-dom";
import { AuthShell, Field } from "./Login";
import { User, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { selectIsAuthenticated, selectAuthLoading } from "@/redux/slice/authSlice";
import { registerUser } from "@/redux/thunk/authThunk";
import type { AppDispatch } from "@/store";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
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
    if (!name || !email || !password) {
      toast.error("Please fill in all input fields.");
      return;
    }
    if (!agreed) {
      toast.error("Please agree to the Terms of Service.");
      return;
    }
    try {
      const result = await dispatch(registerUser({ name, email }));
      if (registerUser.fulfilled.match(result)) {
        toast.success("Account created! Welcome to NEXORA Circle.");
        navigate("/profile");
      } else {
        toast.error(result.payload as string || "Registration failed.");
      }
    } catch (err) {
      toast.error("Registration failed.");
    }
  };

  return (
    <AuthShell title="Join the Circle." subtitle="Create a Nexora account for early access to drops.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field
          icon={<User className="h-4 w-4" />}
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label className="flex items-start gap-2 text-xs text-white/60 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 rounded bg-white/10 border-white/20"
          />
          <span>I agree to the Terms and acknowledge the Privacy Policy.</span>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-gradient-accent text-white py-3.5 font-semibold flex items-center justify-center gap-2 hover:shadow-glow hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating Account...
            </>
          ) : (
            <>
              Create Account <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-white/60">
        Already a member?{" "}
        <Link to="/login" className="text-accent font-semibold hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
}
