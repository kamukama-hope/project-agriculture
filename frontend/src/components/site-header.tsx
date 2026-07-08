import { Link, useNavigate } from "@tanstack/react-router";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export function SiteHeader() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-xl text-primary">
          <Sprout className="h-6 w-6 text-moss" />
          AgroLink
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/" className="text-foreground/70 hover:text-primary">Home</Link>
          <Link to="/how-it-works" className="text-foreground/70 hover:text-primary">How it works</Link>
          <Link to="/about" className="text-foreground/70 hover:text-primary">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button variant="ghost" onClick={() => navigate({ to: "/dashboard" })}>
                {role ? `${role.charAt(0).toUpperCase()}${role.slice(1)} dashboard` : "Dashboard"}
              </Button>
              <Button variant="outline" onClick={() => signOut()}>Sign out</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate({ to: "/auth", search: { mode: "login" } })}>Sign in</Button>
              <Button onClick={() => navigate({ to: "/auth", search: { mode: "signup" } })}>Get started</Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
