import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { AuthLayout } from "./AuthLayout";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useStore } from "../../lib/store";

export function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await login(email, password);
      if (!res.ok) {
        setError(res.error ?? "Unable to sign in.");
        return;
      }
      toast.success("Welcome back!");
      navigate("/dashboard");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to manage your boarding house."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-kostyuk-primary hover:underline">
            Register
          </Link>
          {" · "}
          <Link to="/" className="text-kostyuk-primary hover:underline">
            Back to Dashboard
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 rounded-xl bg-white/70"
            disabled={busy}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="h-11 rounded-xl bg-white/70"
            disabled={busy}
          />
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button type="submit" className="h-11 w-full rounded-xl" disabled={busy}>
          {busy ? "Signing in…" : "Login"}
        </Button>
      </form>
    </AuthLayout>
  );
}
