import { useEffect, useState, type FormEvent } from "react";
import { getInvestorDataFn, createInvestmentFn } from "@/lib/server-functions";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TrendingUp, Wallet, Sprout } from "lucide-react";
import { toast } from "sonner";
import { SectionTable } from "./farmer-dashboard";

interface Investment { id: string; amount: number; roi_percentage: number; duration_months: number; status: string; created_at: string; notes: string | null; }
interface Payout { id: string; amount: number; paid_at: string; notes: string | null; }

export function InvestorDashboard() {
  const { user } = useAuth();
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("12");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    if (!user) return;
    try {
      const res = await getInvestorDataFn();
      setInvestments(res.investments as any);
      setPayouts(res.payouts as any);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { load(); }, [user]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await createInvestmentFn({
        amount: parseFloat(amount),
        duration_months: parseInt(duration),
        notes: notes || null,
      });
      toast.success("Investment submitted — pending review.");
      setAmount(""); setNotes(""); setDuration("12");
      load();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }


  const committed = investments.reduce((s, i) => s + Number(i.amount), 0);
  const active = investments.filter((i) => i.status === "active").reduce((s, i) => s + Number(i.amount), 0);
  const earned = payouts.reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary">Investor dashboard</h1>
        <p className="text-muted-foreground">Track your commitments and returns.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Stat icon={TrendingUp} label="Total committed" value={`UGX ${committed.toLocaleString()}`} />
        <Stat icon={Sprout} label="Currently active" value={`UGX ${active.toLocaleString()}`} />
        <Stat icon={Wallet} label="ROI received" value={`UGX ${earned.toLocaleString()}`} />
      </div>

      <Card>
        <CardHeader><CardTitle className="font-display text-xl text-primary">New investment</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="amt">Amount (UGX)</Label>
              <Input id="amt" type="number" min="1000" step="1000" value={amount} onChange={(e) => setAmount(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="dur">Duration (months)</Label>
              <Input id="dur" type="number" min="1" value={duration} onChange={(e) => setDuration(e.target.value)} required />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <Button type="submit" disabled={submitting} className="md:col-span-3 md:w-fit">
              {submitting ? "Submitting…" : "Submit investment"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <SectionTable
        title="Your investments"
        empty="No investments yet."
        rows={investments}
        columns={[
          { h: "Amount", get: (r) => `UGX ${Number(r.amount).toLocaleString()}` },
          { h: "ROI %", get: (r) => `${r.roi_percentage}%` },
          { h: "Duration", get: (r) => `${r.duration_months}m` },
          { h: "Status", get: (r) => <span className="capitalize">{r.status}</span> },
          { h: "Submitted", get: (r) => new Date(r.created_at).toLocaleDateString() },
        ]}
      />

      <SectionTable
        title="Payouts received"
        empty="No payouts yet."
        rows={payouts}
        columns={[
          { h: "Amount", get: (r) => `UGX ${Number(r.amount).toLocaleString()}` },
          { h: "Date", get: (r) => new Date(r.paid_at).toLocaleDateString() },
          { h: "Notes", get: (r) => r.notes ?? "—" },
        ]}
      />
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className="h-5 w-5 text-moss" />
      </CardHeader>
      <CardContent><div className="font-display text-3xl text-primary">{value}</div></CardContent>
    </Card>
  );
}
