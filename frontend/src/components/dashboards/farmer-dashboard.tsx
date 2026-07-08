import { useEffect, useState } from "react";
import { getFarmerDataFn } from "@/lib/server-functions";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Truck, Wallet } from "lucide-react";

interface Supply { id: string; item: string; quantity: number; unit: string | null; value: number; delivered_at: string | null; }
interface Harvest { id: string; crop: string; quantity: number; unit: string | null; sale_amount: number; harvested_at: string; }
interface Payout { id: string; amount: number; paid_at: string; notes: string | null; }

export function FarmerDashboard() {
  const { user } = useAuth();
  const [supplies, setSupplies] = useState<Supply[]>([]);
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const res = await getFarmerDataFn();
        setSupplies(res.supplies as any);
        setHarvests(res.harvests as any);
        setPayouts(res.payouts as any);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [user]);


  const totalEarnings = payouts.reduce((sum, p) => sum + Number(p.amount), 0);
  const totalHarvestRevenue = harvests.reduce((s, h) => s + Number(h.sale_amount), 0);
  const totalSupplyValue = supplies.reduce((s, x) => s + Number(x.value), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary">Welcome back, farmer</h1>
        <p className="text-muted-foreground">Your supplies, harvests, and earnings.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <StatCard icon={Truck} label="Supplies received (value)" value={`UGX ${totalSupplyValue.toLocaleString()}`} />
        <StatCard icon={Sprout} label="Harvest revenue" value={`UGX ${totalHarvestRevenue.toLocaleString()}`} />
        <StatCard icon={Wallet} label="Your earnings" value={`UGX ${totalEarnings.toLocaleString()}`} />
      </div>

      <SectionTable
        title="Allocated supplies"
        empty="No supplies allocated yet."
        rows={supplies}
        columns={[
          { h: "Item", get: (r) => r.item },
          { h: "Quantity", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
          { h: "Value", get: (r) => `UGX ${Number(r.value).toLocaleString()}` },
          { h: "Delivered", get: (r) => r.delivered_at ? new Date(r.delivered_at).toLocaleDateString() : "Pending" },
        ]}
      />

      <SectionTable
        title="Harvests"
        empty="No harvests recorded yet."
        rows={harvests}
        columns={[
          { h: "Crop", get: (r) => r.crop },
          { h: "Quantity", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
          { h: "Sale", get: (r) => `UGX ${Number(r.sale_amount).toLocaleString()}` },
          { h: "Date", get: (r) => new Date(r.harvested_at).toLocaleDateString() },
        ]}
      />

      <SectionTable
        title="Payouts"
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

function StatCard({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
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

export function SectionTable<T extends { id: string }>({ title, rows, columns, empty }: {
  title: string;
  rows: T[];
  empty: string;
  columns: { h: string; get: (r: T) => React.ReactNode }[];
}) {
  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-xl text-primary">{title}</CardTitle></CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6">{empty}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  {columns.map((c) => <th key={c.h} className="py-2 font-medium">{c.h}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b last:border-0">
                    {columns.map((c) => <td key={c.h} className="py-3">{c.get(r)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
