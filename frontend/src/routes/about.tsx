import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About AgroLink" },
      { name: "description", content: "AgroLink connects investors and farmers through a managed, transparent program." },
    ],
  }),
});

function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="container mx-auto px-4 py-20 max-w-3xl">
        <h1 className="font-display text-5xl text-primary">About AgroLink</h1>
        <div className="mt-8 space-y-6 text-foreground/80 text-lg leading-relaxed">
          <p>AgroLink is a managed agricultural investment program connecting Uganda's investors with Uganda's farmers. We close the gap between people with capital and people with land and skill.</p>
          <p>Investors entrust us with funds in Uganda Shillings. We turn those funds into seeds, fertilizer, and tools, and we deliver them directly to Ugandan farmers. When the harvest is in, we handle the sale — and we share the proceeds.</p>
          <p>Every step is recorded in your dashboard. No middlemen, no opaque fees, no surprises. Just transparent farming investment in Uganda.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
