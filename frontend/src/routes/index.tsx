import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sprout, TrendingUp, Truck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import hero from "@/assets/hero-farm.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "AgroLink — Connecting investors with farmers" },
      { name: "description", content: "Investors fund agriculture, AgroLink supplies tools to farmers and sells the harvest. Investors earn ROI, farmers earn from each harvest." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="Lush farmland at golden hour" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90" />
        </div>
        <div className="relative container mx-auto px-4 py-28 md:py-40 text-primary-foreground">
          <p className="font-sans text-sm uppercase tracking-[0.25em] text-accent">AgroLink</p>
          <h1 className="font-display text-5xl md:text-7xl mt-4 max-w-3xl leading-tight">
            Where capital meets cultivation.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
            Supporting Uganda's agriculture. Investors fund. Farmers grow. We supply the tools, sell the harvest, and share the returns — transparently.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/auth" search={{ mode: "signup" }}>
                Start investing <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/auth" search={{ mode: "signup" }}>Apply as a farmer</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 py-24" id="how">
        <h2 className="font-display text-4xl text-primary text-center">A simple, three-sided model</h2>
        <p className="text-center text-muted-foreground mt-3 max-w-2xl mx-auto">
          We sit between investors and farmers — handling supply, harvest sales, and payouts so everyone wins.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: TrendingUp, title: "Investors fund", body: "Capital is committed to the program with a clear ROI schedule and duration." },
            { icon: Truck, title: "We supply farmers", body: "Seeds, fertilizer, equipment — delivered and tracked per farmer." },
            { icon: Sprout, title: "Harvests are sold", body: "We market and sell harvests, then distribute farmer earnings and investor ROI." },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border bg-card p-8 hover:shadow-lg transition">
              <div className="h-12 w-12 rounded-lg bg-accent/40 flex items-center justify-center text-moss">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl mt-5 text-primary">{c.title}</h3>
              <p className="text-muted-foreground mt-2">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three roles */}
      <section className="bg-muted/40 border-y">
        <div className="container mx-auto px-4 py-24">
          <h2 className="font-display text-4xl text-primary">Built for three users</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { role: "Farmers", body: "Track allocated supplies, log harvests, and watch your earnings grow with each sale.", color: "bg-leaf/10 text-leaf" },
              { role: "Investors", body: "Commit funds, monitor active investments, and receive ROI from real harvest revenue.", color: "bg-moss/10 text-moss" },
              { role: "Admin", body: "Operate the program: manage farmers, allocate supplies, record harvests, distribute payouts.", color: "bg-primary/10 text-primary" },
            ].map((r) => (
              <div key={r.role} className="rounded-xl bg-card border p-8">
                <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs uppercase tracking-wider ${r.color}`}>
                  <Users className="h-3.5 w-3.5" /> {r.role}
                </div>
                <p className="mt-4 text-foreground/80 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-4xl text-primary">Ready to grow with us?</h2>
        <p className="mt-3 text-muted-foreground">Create an account in under a minute.</p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/auth" search={{ mode: "signup" }}>Get started <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </section>

      <SiteFooter />
    </div>
  );
}
