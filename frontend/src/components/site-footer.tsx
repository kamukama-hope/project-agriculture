export function SiteFooter() {
  return (
    <footer className="border-t mt-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-10 text-sm flex flex-col md:flex-row justify-between gap-4">
        <p className="font-display text-lg">AgroLink</p>
        <p className="opacity-70">© {new Date().getFullYear()} AgroLink. Cultivating shared prosperity.</p>
      </div>
    </footer>
  );
}
