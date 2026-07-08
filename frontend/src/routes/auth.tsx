import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { z } from "zod";
import { signupFn, loginFn } from "@/lib/server-functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sprout } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";

const searchSchema = z.object({
  mode: z.enum(["login", "signup"]).catch("login"),
});

export const Route = createFileRoute("/auth")({
  validateSearch: searchSchema,
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Sign in — AgroLink" },
      { name: "description", content: "Sign in or create your AgroLink account as a farmer or investor." },
    ],
  }),
});

function AuthPage() {
  const { mode } = Route.useSearch();
  const navigate = useNavigate();
  const { user, loading, login } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"farmer" | "investor">("farmer");

  useEffect(() => {
    if (!loading && user) {
      navigate({ to: "/dashboard" });
    }
  }, [loading, user, navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "signup") {
        const res = await signupFn({
          email,
          password,
          fullName,
          role,
        });
        login(res.token, res.user, res.role as any);
        toast.success("Account created successfully!");
        navigate({ to: "/dashboard" });
      } else {
        const res = await loginFn({
          email,
          password,
        });
        login(res.token, res.user, res.role as any);
        toast.success("Welcome back.");
        navigate({ to: "/dashboard" });
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }


  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 bg-primary text-primary-foreground">
        <Link to="/" className="flex items-center gap-2 font-display text-xl">
          <Sprout className="h-6 w-6 text-accent" /> AgroLink
        </Link>
        <div>
          <h2 className="font-display text-4xl leading-tight">"Real farms. Real harvests. Real returns."</h2>
          <p className="opacity-70 mt-4">Join a transparent program connecting investors and farmers.</p>
        </div>
        <p className="text-xs opacity-60">© AgroLink {new Date().getFullYear()}</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl text-primary">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-muted-foreground mt-2">
            {mode === "signup" ? "Choose your role to get started." : "Sign in to your dashboard."}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {mode === "signup" && (
              <>
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                </div>
                <div>
                  <Label>I am a…</Label>
                  <RadioGroup value={role} onValueChange={(v) => setRole(v as "farmer" | "investor")} className="grid grid-cols-2 gap-3 mt-2">
                    {(["farmer", "investor"] as const).map((r) => (
                      <label key={r} htmlFor={r} className={`border rounded-lg p-4 cursor-pointer transition ${role === r ? "border-primary bg-accent/30" : "hover:border-primary/40"}`}>
                        <RadioGroupItem value={r} id={r} className="sr-only" />
                        <div className="font-medium capitalize">{r}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {r === "farmer" ? "Receive supplies, log harvests" : "Invest capital, earn ROI"}
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              </>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground mt-6 text-center">
            {mode === "signup" ? "Already have an account?" : "New to AgroLink?"}{" "}
            <Link
              to="/auth"
              search={{ mode: mode === "signup" ? "login" : "signup" }}
              className="text-primary font-medium hover:underline"
            >
              {mode === "signup" ? "Sign in" : "Create one"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
