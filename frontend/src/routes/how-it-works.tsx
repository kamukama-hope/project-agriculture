import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorks,
  head: () => ({
    meta: [
      { title: "How AgroLink works" },
      { name: "description", content: "Step-by-step look at how investors fund, farmers grow, and AgroLink distributes returns." },
    ],
  }),
});

function HowItWorks() {
  const steps = [
    { n: "01", t: "Investors commit capital", d: "Choose an amount and duration. We review and activate the investment." },
    { n: "02", t: "We supply farmers", d: "Tools, seeds, and inputs are allocated to vetted farmers — every item tracked." },
    { n: "03", t: "Farmers grow & harvest", d: "Each harvest is logged in the system with quantity and crop." },
    { n: "04", t: "We sell the harvest", d: "AgroLink finds buyers and converts harvest into revenue." },
    { n: "05", t: "Everyone gets paid", d: "Farmers receive a share of harvest sales. Investors receive their ROI." },
  ];
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="container mx-auto px-4 py-20 max-w-3xl">
        <h1 className="font-display text-5xl text-primary">How it works</h1>
        <p className="text-muted-foreground mt-4 text-lg">A transparent five-step cycle.</p>
        <div className="mt-12 space-y-6">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-6 border-l-2 border-accent pl-6 py-2">
              <div className="font-display text-3xl text-leaf">{s.n}</div>
              <div>
                <h2 className="font-display text-2xl text-primary">{s.t}</h2>
                <p className="text-muted-foreground mt-1">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
