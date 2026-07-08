import { useEffect, useState, type FormEvent } from "react";
import {
  getAdminDataFn,
  updateInvestmentStatusFn,
  createSupplyFn,
  createHarvestFn,
  createPayoutFn,
} from "@/lib/server-functions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { SectionTable } from "./farmer-dashboard";
import { Users, TrendingUp, Sprout, Wallet } from "lucide-react";

interface Profile { id: string; full_name: string | null; phone: string | null; }
interface Role { user_id: string; role: string; }
interface Investment { id: string; investor_id: string; amount: number; roi_percentage: number; duration_months: number; status: string; created_at: string; }
interface Supply { id: string; farmer_id: string; item: string; quantity: number; unit: string | null; value: number; delivered_at: string | null; }
interface Harvest { id: string; farmer_id: string; crop: string; quantity: number; unit: string | null; sale_amount: number; harvested_at: string; }
interface Payout { id: string; recipient_id: string; recipient_type: string; amount: number; paid_at: string; }

export function AdminDashboard() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [supplies, setSupplies] = useState<Supply[]>([]);
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);

  async function loadAll() {
    try {
      const res = await getAdminDataFn();
      setProfiles(res.profiles as any);
      setRoles(res.roles as any);
      setInvestments(res.investments as any);
      setSupplies(res.supplies as any);
      setHarvests(res.harvests as any);
      setPayouts(res.payouts as any);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { loadAll(); }, []);

  const farmerIds = roles.filter((r) => r.role === "farmer").map((r) => r.user_id);
  const investorIds = roles.filter((r) => r.role === "investor").map((r) => r.user_id);
  const farmers = profiles.filter((p) => farmerIds.includes(p.id));
  const investors = profiles.filter((p) => investorIds.includes(p.id));

  const userName = (id: string) => profiles.find((p) => p.id === id)?.full_name || id.slice(0, 8);

  const totalInvested = investments.reduce((s, i) => s + Number(i.amount), 0);
  const totalRevenue = harvests.reduce((s, h) => s + Number(h.sale_amount), 0);
  const totalPaid = payouts.reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary">Admin operations</h1>
        <p className="text-muted-foreground">Manage farmers, investors, supplies, harvests, and payouts.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat icon={Users} label="Farmers" value={String(farmers.length)} />
        <Stat icon={TrendingUp} label="Capital invested" value={`UGX ${totalInvested.toLocaleString()}`} />
        <Stat icon={Sprout} label="Harvest revenue" value={`UGX ${totalRevenue.toLocaleString()}`} />
        <Stat icon={Wallet} label="Total paid out" value={`UGX ${totalPaid.toLocaleString()}`} />
      </div>

      <Tabs defaultValue="investments">
        <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full">
          <TabsTrigger value="investments">Investments</TabsTrigger>
          <TabsTrigger value="supplies">Supplies</TabsTrigger>
          <TabsTrigger value="harvests">Harvests</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
        </TabsList>

        <TabsContent value="investments" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="font-display text-xl text-primary">Update investment status</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {investments.length === 0 && <p className="text-sm text-muted-foreground">No investments yet.</p>}
              {investments.map((inv) => (
                <div key={inv.id} className="flex flex-wrap items-center gap-3 border rounded-lg p-3">
                  <div className="flex-1 min-w-[200px]">
                    <div className="font-medium">{userName(inv.investor_id)}</div>
                    <div className="text-sm text-muted-foreground">UGX {Number(inv.amount).toLocaleString()} · {inv.duration_months}m</div>
                  </div>
                  <Select defaultValue={inv.status} onValueChange={async (v) => {
                    try {
                      await updateInvestmentStatusFn({ id: inv.id, status: v });
                      toast.success("Updated");
                      loadAll();
                    } catch (err) {
                      toast.error((err as Error).message);
                    }
                  }}>
                    <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["pending", "active", "completed", "cancelled"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="supplies" className="space-y-4">
          <SupplyForm farmers={farmers} onCreated={loadAll} />
          <SectionTable
            title="All supplies"
            empty="No supplies recorded."
            rows={supplies}
            columns={[
              { h: "Farmer", get: (r) => userName(r.farmer_id) },
              { h: "Item", get: (r) => r.item },
              { h: "Qty", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
              { h: "Value", get: (r) => `UGX ${Number(r.value).toLocaleString()}` },
              { h: "Delivered", get: (r) => r.delivered_at ? new Date(r.delivered_at).toLocaleDateString() : "—" },
            ]}
          />
        </TabsContent>

        <TabsContent value="harvests" className="space-y-4">
          <HarvestForm farmers={farmers} onCreated={loadAll} />
          <SectionTable
            title="All harvests"
            empty="No harvests recorded."
            rows={harvests}
            columns={[
              { h: "Farmer", get: (r) => userName(r.farmer_id) },
              { h: "Crop", get: (r) => r.crop },
              { h: "Qty", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
              { h: "Sale", get: (r) => `UGX ${Number(r.sale_amount).toLocaleString()}` },
              { h: "Date", get: (r) => new Date(r.harvested_at).toLocaleDateString() },
            ]}
          />
        </TabsContent>

        <TabsContent value="payouts" className="space-y-4">
          <PayoutForm farmers={farmers} investors={investors} onCreated={loadAll} />
          <SectionTable
            title="All payouts"
            empty="No payouts yet."
            rows={payouts}
            columns={[
              { h: "Recipient", get: (r) => userName(r.recipient_id) },
              { h: "Type", get: (r) => <span className="capitalize">{r.recipient_type}</span> },
              { h: "Amount", get: (r) => `UGX ${Number(r.amount).toLocaleString()}` },
              { h: "Date", get: (r) => new Date(r.paid_at).toLocaleDateString() },
            ]}
          />
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader><CardTitle className="font-display text-xl text-primary">All users</CardTitle></CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {profiles.map((p) => {
                  const userRoles = roles.filter((r) => r.user_id === p.id).map((r) => r.role).join(", ") || "none";
                  return (
                    <div key={p.id} className="border rounded-lg p-3">
                      <div className="font-medium">{p.full_name || "Unnamed"}</div>
                      <div className="text-sm text-muted-foreground capitalize">Role: {userRoles}</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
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
      <CardContent><div className="font-display text-2xl text-primary">{value}</div></CardContent>
    </Card>
  );
}

function SupplyForm({ farmers, onCreated }: { farmers: Profile[]; onCreated: () => void }) {
  const [farmer, setFarmer] = useState("");
  const [item, setItem] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("");
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await createSupplyFn({
        farmer_id: farmer,
        item,
        quantity: parseFloat(qty),
        unit: unit || null,
        value: parseFloat(value || "0"),
      });
      toast.success("Supply allocated");
      setItem(""); setQty(""); setUnit(""); setValue(""); setFarmer("");
      onCreated();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-xl text-primary">Allocate supply</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid md:grid-cols-5 gap-3">
          <div className="md:col-span-2">
            <Label>Farmer</Label>
            <Select value={farmer} onValueChange={setFarmer} required>
              <SelectTrigger><SelectValue placeholder="Select farmer" /></SelectTrigger>
              <SelectContent>{farmers.map((f) => <SelectItem key={f.id} value={f.id}>{f.full_name || f.id.slice(0,8)}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Item</Label><Input value={item} onChange={(e) => setItem(e.target.value)} required /></div>
          <div><Label>Qty</Label><Input type="number" step="0.01" value={qty} onChange={(e) => setQty(e.target.value)} required /></div>
          <div><Label>Unit</Label><Input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="kg, bags…" /></div>
          <div><Label>Value (UGX)</Label><Input type="number" step="1000" value={value} onChange={(e) => setValue(e.target.value)} /></div>
          <Button type="submit" disabled={busy || !farmer} className="md:col-span-5 md:w-fit">{busy ? "Saving…" : "Allocate"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function HarvestForm({ farmers, onCreated }: { farmers: Profile[]; onCreated: () => void }) {
  const [farmer, setFarmer] = useState("");
  const [crop, setCrop] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("");
  const [sale, setSale] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await createHarvestFn({
        farmer_id: farmer,
        crop,
        quantity: parseFloat(qty),
        unit: unit || null,
        sale_amount: parseFloat(sale || "0"),
      });
      toast.success("Harvest recorded");
      setCrop(""); setQty(""); setUnit(""); setSale(""); setFarmer("");
      onCreated();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-xl text-primary">Record harvest</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid md:grid-cols-5 gap-3">
          <div className="md:col-span-2">
            <Label>Farmer</Label>
            <Select value={farmer} onValueChange={setFarmer} required>
              <SelectTrigger><SelectValue placeholder="Select farmer" /></SelectTrigger>
              <SelectContent>{farmers.map((f) => <SelectItem key={f.id} value={f.id}>{f.full_name || f.id.slice(0,8)}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Crop</Label><Input value={crop} onChange={(e) => setCrop(e.target.value)} required /></div>
          <div><Label>Qty</Label><Input type="number" step="0.01" value={qty} onChange={(e) => setQty(e.target.value)} required /></div>
          <div><Label>Unit</Label><Input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="kg, tons…" /></div>
          <div><Label>Sale (UGX)</Label><Input type="number" step="1000" value={sale} onChange={(e) => setSale(e.target.value)} required /></div>
          <Button type="submit" disabled={busy || !farmer} className="md:col-span-5 md:w-fit">{busy ? "Saving…" : "Record"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function PayoutForm({ farmers, investors, onCreated }: { farmers: Profile[]; investors: Profile[]; onCreated: () => void }) {
  const [type, setType] = useState<"farmer" | "investor">("farmer");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  const list = type === "farmer" ? farmers : investors;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await createPayoutFn({
        recipient_id: recipient,
        recipient_type: type,
        amount: parseFloat(amount),
        notes: notes || null,
      });
      toast.success("Payout recorded");
      setAmount(""); setNotes(""); setRecipient("");
      onCreated();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-xl text-primary">Issue payout</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid md:grid-cols-4 gap-3">
          <div>
            <Label>Type</Label>
            <Select value={type} onValueChange={(v) => { setType(v as "farmer" | "investor"); setRecipient(""); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="farmer">Farmer</SelectItem>
                <SelectItem value="investor">Investor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Recipient</Label>
            <Select value={recipient} onValueChange={setRecipient} required>
              <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>{list.map((f) => <SelectItem key={f.id} value={f.id}>{f.full_name || f.id.slice(0,8)}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Amount (UGX)</Label><Input type="number" step="1000" value={amount} onChange={(e) => setAmount(e.target.value)} required /></div>
          <div><Label>Notes</Label><Input value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
          <Button type="submit" disabled={busy || !recipient} className="md:col-span-4 md:w-fit">{busy ? "Saving…" : "Issue payout"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
