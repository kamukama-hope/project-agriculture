import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { FarmerDashboard } from "@/components/dashboards/farmer-dashboard";
import { InvestorDashboard } from "@/components/dashboards/investor-dashboard";
import { AdminDashboard } from "@/components/dashboards/admin-dashboard";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth", search: { mode: "login" } });
  }, [user, loading, navigate]);

  if (loading || !user) {
    return <div className="min-h-screen grid place-items-center text-muted-foreground">Loading…</div>;
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <main className="container mx-auto px-4 py-10">
        {role === "admin" && <AdminDashboard />}
        {role === "investor" && <InvestorDashboard />}
        {role === "farmer" && <FarmerDashboard />}
        {!role && (
          <div className="text-center py-20">
            <h1 className="font-display text-2xl text-primary">No role assigned yet</h1>
            <p className="text-muted-foreground mt-2">Contact an administrator.</p>
          </div>
        )}
      </main>
    </div>
  );
}
