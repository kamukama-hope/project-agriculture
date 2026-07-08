import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { useState, useEffect } from "react";
import { u as useAuth, g as getFarmerDataFn, a as getInvestorDataFn, c as createInvestmentFn, b as updateInvestmentStatusFn, d as getAdminDataFn, e as createSupplyFn, f as createHarvestFn, h as createPayoutFn } from "./router-BgcVjNUR.js";
import { c as cn, B as Button } from "./button-DjOZMqFS.js";
import { Truck, Sprout, Wallet, TrendingUp, ChevronDown, Check, ChevronUp, Users } from "lucide-react";
import { L as Label, I as Input } from "./label-BJaHSwYl.js";
import { toast } from "sonner";
import * as SelectPrimitive from "@radix-ui/react-select";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { S as SiteHeader } from "./site-header-f_VF4XLk.js";
import "@tanstack/react-query";
import "./server-CU2srfxN.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
import "zod";
import "./auth-middleware-CcblXtBm.js";
import "bcrypt";
import "jsonwebtoken";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-label";
const Card = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cn("rounded-xl border bg-card text-card-foreground shadow", className),
      ...props
    }
  )
);
Card.displayName = "Card";
const CardHeader = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
);
CardHeader.displayName = "CardHeader";
const CardTitle = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cn("font-semibold leading-none tracking-tight", className),
      ...props
    }
  )
);
CardTitle.displayName = "CardTitle";
const CardDescription = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("text-sm text-muted-foreground", className), ...props })
);
CardDescription.displayName = "CardDescription";
const CardContent = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("p-6 pt-0", className), ...props })
);
CardContent.displayName = "CardContent";
const CardFooter = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
);
CardFooter.displayName = "CardFooter";
function FarmerDashboard() {
  const { user } = useAuth();
  const [supplies, setSupplies] = useState([]);
  const [harvests, setHarvests] = useState([]);
  const [payouts, setPayouts] = useState([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const res = await getFarmerDataFn();
        setSupplies(res.supplies);
        setHarvests(res.harvests);
        setPayouts(res.payouts);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [user]);
  const totalEarnings = payouts.reduce((sum, p) => sum + Number(p.amount), 0);
  const totalHarvestRevenue = harvests.reduce((s, h) => s + Number(h.sale_amount), 0);
  const totalSupplyValue = supplies.reduce((s, x) => s + Number(x.value), 0);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl text-primary", children: "Welcome back, farmer" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Your supplies, harvests, and earnings." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsx(StatCard, { icon: Truck, label: "Supplies received (value)", value: `$${totalSupplyValue.toFixed(2)}` }),
      /* @__PURE__ */ jsx(StatCard, { icon: Sprout, label: "Harvest revenue", value: `$${totalHarvestRevenue.toFixed(2)}` }),
      /* @__PURE__ */ jsx(StatCard, { icon: Wallet, label: "Your earnings", value: `$${totalEarnings.toFixed(2)}` })
    ] }),
    /* @__PURE__ */ jsx(
      SectionTable,
      {
        title: "Allocated supplies",
        empty: "No supplies allocated yet.",
        rows: supplies,
        columns: [
          { h: "Item", get: (r) => r.item },
          { h: "Quantity", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
          { h: "Value", get: (r) => `$${Number(r.value).toFixed(2)}` },
          { h: "Delivered", get: (r) => r.delivered_at ? new Date(r.delivered_at).toLocaleDateString() : "Pending" }
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      SectionTable,
      {
        title: "Harvests",
        empty: "No harvests recorded yet.",
        rows: harvests,
        columns: [
          { h: "Crop", get: (r) => r.crop },
          { h: "Quantity", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
          { h: "Sale", get: (r) => `$${Number(r.sale_amount).toFixed(2)}` },
          { h: "Date", get: (r) => new Date(r.harvested_at).toLocaleDateString() }
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      SectionTable,
      {
        title: "Payouts",
        empty: "No payouts yet.",
        rows: payouts,
        columns: [
          { h: "Amount", get: (r) => `$${Number(r.amount).toFixed(2)}` },
          { h: "Date", get: (r) => new Date(r.paid_at).toLocaleDateString() },
          { h: "Notes", get: (r) => r.notes ?? "—" }
        ]
      }
    )
  ] });
}
function StatCard({ icon: Icon, label, value }) {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-2", children: [
      /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium text-muted-foreground", children: label }),
      /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-moss" })
    ] }),
    /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "font-display text-3xl text-primary", children: value }) })
  ] });
}
function SectionTable({ title, rows, columns, empty }) {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: title }) }),
    /* @__PURE__ */ jsx(CardContent, { children: rows.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground py-6", children: empty }) : /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { className: "border-b text-left text-muted-foreground", children: columns.map((c) => /* @__PURE__ */ jsx("th", { className: "py-2 font-medium", children: c.h }, c.h)) }) }),
      /* @__PURE__ */ jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsx("tr", { className: "border-b last:border-0", children: columns.map((c) => /* @__PURE__ */ jsx("td", { className: "py-3", children: c.get(r) }, c.h)) }, r.id)) })
    ] }) }) })
  ] });
}
const Textarea = React.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
function InvestorDashboard() {
  const { user } = useAuth();
  const [investments, setInvestments] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("12");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  async function load() {
    if (!user) return;
    try {
      const res = await getInvestorDataFn();
      setInvestments(res.investments);
      setPayouts(res.payouts);
    } catch (err) {
      console.error(err);
    }
  }
  useEffect(() => {
    load();
  }, [user]);
  async function submit(e) {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await createInvestmentFn({
        amount: parseFloat(amount),
        duration_months: parseInt(duration),
        notes: notes || null
      });
      toast.success("Investment submitted — pending review.");
      setAmount("");
      setNotes("");
      setDuration("12");
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }
  const committed = investments.reduce((s, i) => s + Number(i.amount), 0);
  const active = investments.filter((i) => i.status === "active").reduce((s, i) => s + Number(i.amount), 0);
  const earned = payouts.reduce((s, p) => s + Number(p.amount), 0);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl text-primary", children: "Investor dashboard" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Track your commitments and returns." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsx(Stat$1, { icon: TrendingUp, label: "Total committed", value: `$${committed.toFixed(2)}` }),
      /* @__PURE__ */ jsx(Stat$1, { icon: Sprout, label: "Currently active", value: `$${active.toFixed(2)}` }),
      /* @__PURE__ */ jsx(Stat$1, { icon: Wallet, label: "ROI received", value: `$${earned.toFixed(2)}` })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: "New investment" }) }),
      /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "grid md:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "amt", children: "Amount (USD)" }),
          /* @__PURE__ */ jsx(Input, { id: "amt", type: "number", min: "1", step: "0.01", value: amount, onChange: (e) => setAmount(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "dur", children: "Duration (months)" }),
          /* @__PURE__ */ jsx(Input, { id: "dur", type: "number", min: "1", value: duration, onChange: (e) => setDuration(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-3", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "notes", children: "Notes (optional)" }),
          /* @__PURE__ */ jsx(Textarea, { id: "notes", value: notes, onChange: (e) => setNotes(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", disabled: submitting, className: "md:col-span-3 md:w-fit", children: submitting ? "Submitting…" : "Submit investment" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(
      SectionTable,
      {
        title: "Your investments",
        empty: "No investments yet.",
        rows: investments,
        columns: [
          { h: "Amount", get: (r) => `$${Number(r.amount).toFixed(2)}` },
          { h: "ROI %", get: (r) => `${r.roi_percentage}%` },
          { h: "Duration", get: (r) => `${r.duration_months}m` },
          { h: "Status", get: (r) => /* @__PURE__ */ jsx("span", { className: "capitalize", children: r.status }) },
          { h: "Submitted", get: (r) => new Date(r.created_at).toLocaleDateString() }
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      SectionTable,
      {
        title: "Payouts received",
        empty: "No payouts yet.",
        rows: payouts,
        columns: [
          { h: "Amount", get: (r) => `$${Number(r.amount).toFixed(2)}` },
          { h: "Date", get: (r) => new Date(r.paid_at).toLocaleDateString() },
          { h: "Notes", get: (r) => r.notes ?? "—" }
        ]
      }
    )
  ] });
}
function Stat$1({ icon: Icon, label, value }) {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-2", children: [
      /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium text-muted-foreground", children: label }),
      /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-moss" })
    ] }),
    /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "font-display text-3xl text-primary", children: value }) })
  ] });
}
const Select = SelectPrimitive.Root;
const SelectValue = SelectPrimitive.Value;
const SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(
  SelectPrimitive.Trigger,
  {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
const SelectScrollUpButton = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  SelectPrimitive.ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsx(ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
const SelectScrollDownButton = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  SelectPrimitive.ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
const SelectContent = React.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs(
  SelectPrimitive.Content,
  {
    ref,
    className: cn(
      "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsx(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsx(
        SelectPrimitive.Viewport,
        {
          className: cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsx(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = SelectPrimitive.Content.displayName;
const SelectLabel = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  SelectPrimitive.Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;
const SelectItem = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(
  SelectPrimitive.Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsx(SelectPrimitive.ItemText, { children })
    ]
  }
));
SelectItem.displayName = SelectPrimitive.Item.displayName;
const SelectSeparator = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  SelectPrimitive.Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
const Tabs = TabsPrimitive.Root;
const TabsList = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  TabsPrimitive.List,
  {
    ref,
    className: cn(
      "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      className
    ),
    ...props
  }
));
TabsList.displayName = TabsPrimitive.List.displayName;
const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  TabsPrimitive.Trigger,
  {
    ref,
    className: cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
      className
    ),
    ...props
  }
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;
const TabsContent = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  TabsPrimitive.Content,
  {
    ref,
    className: cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    ),
    ...props
  }
));
TabsContent.displayName = TabsPrimitive.Content.displayName;
function AdminDashboard() {
  const [profiles, setProfiles] = useState([]);
  const [roles, setRoles] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [supplies, setSupplies] = useState([]);
  const [harvests, setHarvests] = useState([]);
  const [payouts, setPayouts] = useState([]);
  async function loadAll() {
    try {
      const res = await getAdminDataFn();
      setProfiles(res.profiles);
      setRoles(res.roles);
      setInvestments(res.investments);
      setSupplies(res.supplies);
      setHarvests(res.harvests);
      setPayouts(res.payouts);
    } catch (err) {
      console.error(err);
    }
  }
  useEffect(() => {
    loadAll();
  }, []);
  const farmerIds = roles.filter((r) => r.role === "farmer").map((r) => r.user_id);
  const investorIds = roles.filter((r) => r.role === "investor").map((r) => r.user_id);
  const farmers = profiles.filter((p) => farmerIds.includes(p.id));
  const investors = profiles.filter((p) => investorIds.includes(p.id));
  const userName = (id) => profiles.find((p) => p.id === id)?.full_name || id.slice(0, 8);
  const totalInvested = investments.reduce((s, i) => s + Number(i.amount), 0);
  const totalRevenue = harvests.reduce((s, h) => s + Number(h.sale_amount), 0);
  const totalPaid = payouts.reduce((s, p) => s + Number(p.amount), 0);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl text-primary", children: "Admin operations" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Manage farmers, investors, supplies, harvests, and payouts." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsx(Stat, { icon: Users, label: "Farmers", value: String(farmers.length) }),
      /* @__PURE__ */ jsx(Stat, { icon: TrendingUp, label: "Capital invested", value: `$${totalInvested.toFixed(0)}` }),
      /* @__PURE__ */ jsx(Stat, { icon: Sprout, label: "Harvest revenue", value: `$${totalRevenue.toFixed(0)}` }),
      /* @__PURE__ */ jsx(Stat, { icon: Wallet, label: "Total paid out", value: `$${totalPaid.toFixed(0)}` })
    ] }),
    /* @__PURE__ */ jsxs(Tabs, { defaultValue: "investments", children: [
      /* @__PURE__ */ jsxs(TabsList, { className: "grid grid-cols-2 md:grid-cols-5 w-full", children: [
        /* @__PURE__ */ jsx(TabsTrigger, { value: "investments", children: "Investments" }),
        /* @__PURE__ */ jsx(TabsTrigger, { value: "supplies", children: "Supplies" }),
        /* @__PURE__ */ jsx(TabsTrigger, { value: "harvests", children: "Harvests" }),
        /* @__PURE__ */ jsx(TabsTrigger, { value: "payouts", children: "Payouts" }),
        /* @__PURE__ */ jsx(TabsTrigger, { value: "users", children: "Users" })
      ] }),
      /* @__PURE__ */ jsx(TabsContent, { value: "investments", className: "space-y-4", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: "Update investment status" }) }),
        /* @__PURE__ */ jsxs(CardContent, { className: "space-y-2", children: [
          investments.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "No investments yet." }),
          investments.map((inv) => /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3 border rounded-lg p-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-[200px]", children: [
              /* @__PURE__ */ jsx("div", { className: "font-medium", children: userName(inv.investor_id) }),
              /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
                "$",
                Number(inv.amount).toFixed(2),
                " · ",
                inv.duration_months,
                "m"
              ] })
            ] }),
            /* @__PURE__ */ jsxs(Select, { defaultValue: inv.status, onValueChange: async (v) => {
              try {
                await updateInvestmentStatusFn({ id: inv.id, status: v });
                toast.success("Updated");
                loadAll();
              } catch (err) {
                toast.error(err.message);
              }
            }, children: [
              /* @__PURE__ */ jsx(SelectTrigger, { className: "w-40", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsx(SelectContent, { children: ["pending", "active", "completed", "cancelled"].map((s) => /* @__PURE__ */ jsx(SelectItem, { value: s, children: s }, s)) })
            ] })
          ] }, inv.id))
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs(TabsContent, { value: "supplies", className: "space-y-4", children: [
        /* @__PURE__ */ jsx(SupplyForm, { farmers, onCreated: loadAll }),
        /* @__PURE__ */ jsx(
          SectionTable,
          {
            title: "All supplies",
            empty: "No supplies recorded.",
            rows: supplies,
            columns: [
              { h: "Farmer", get: (r) => userName(r.farmer_id) },
              { h: "Item", get: (r) => r.item },
              { h: "Qty", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
              { h: "Value", get: (r) => `$${Number(r.value).toFixed(2)}` },
              { h: "Delivered", get: (r) => r.delivered_at ? new Date(r.delivered_at).toLocaleDateString() : "—" }
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(TabsContent, { value: "harvests", className: "space-y-4", children: [
        /* @__PURE__ */ jsx(HarvestForm, { farmers, onCreated: loadAll }),
        /* @__PURE__ */ jsx(
          SectionTable,
          {
            title: "All harvests",
            empty: "No harvests recorded.",
            rows: harvests,
            columns: [
              { h: "Farmer", get: (r) => userName(r.farmer_id) },
              { h: "Crop", get: (r) => r.crop },
              { h: "Qty", get: (r) => `${r.quantity} ${r.unit ?? ""}` },
              { h: "Sale", get: (r) => `$${Number(r.sale_amount).toFixed(2)}` },
              { h: "Date", get: (r) => new Date(r.harvested_at).toLocaleDateString() }
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(TabsContent, { value: "payouts", className: "space-y-4", children: [
        /* @__PURE__ */ jsx(PayoutForm, { farmers, investors, onCreated: loadAll }),
        /* @__PURE__ */ jsx(
          SectionTable,
          {
            title: "All payouts",
            empty: "No payouts yet.",
            rows: payouts,
            columns: [
              { h: "Recipient", get: (r) => userName(r.recipient_id) },
              { h: "Type", get: (r) => /* @__PURE__ */ jsx("span", { className: "capitalize", children: r.recipient_type }) },
              { h: "Amount", get: (r) => `$${Number(r.amount).toFixed(2)}` },
              { h: "Date", get: (r) => new Date(r.paid_at).toLocaleDateString() }
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx(TabsContent, { value: "users", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: "All users" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-3", children: profiles.map((p) => {
          const userRoles = roles.filter((r) => r.user_id === p.id).map((r) => r.role).join(", ") || "none";
          return /* @__PURE__ */ jsxs("div", { className: "border rounded-lg p-3", children: [
            /* @__PURE__ */ jsx("div", { className: "font-medium", children: p.full_name || "Unnamed" }),
            /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground capitalize", children: [
              "Role: ",
              userRoles
            ] })
          ] }, p.id);
        }) }) })
      ] }) })
    ] })
  ] });
}
function Stat({ icon: Icon, label, value }) {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-2", children: [
      /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium text-muted-foreground", children: label }),
      /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-moss" })
    ] }),
    /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "font-display text-2xl text-primary", children: value }) })
  ] });
}
function SupplyForm({ farmers, onCreated }) {
  const [farmer, setFarmer] = useState("");
  const [item, setItem] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("");
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await createSupplyFn({
        farmer_id: farmer,
        item,
        quantity: parseFloat(qty),
        unit: unit || null,
        value: parseFloat(value || "0")
      });
      toast.success("Supply allocated");
      setItem("");
      setQty("");
      setUnit("");
      setValue("");
      setFarmer("");
      onCreated();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: "Allocate supply" }) }),
    /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "grid md:grid-cols-5 gap-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsx(Label, { children: "Farmer" }),
        /* @__PURE__ */ jsxs(Select, { value: farmer, onValueChange: setFarmer, required: true, children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select farmer" }) }),
          /* @__PURE__ */ jsx(SelectContent, { children: farmers.map((f) => /* @__PURE__ */ jsx(SelectItem, { value: f.id, children: f.full_name || f.id.slice(0, 8) }, f.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Item" }),
        /* @__PURE__ */ jsx(Input, { value: item, onChange: (e) => setItem(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Qty" }),
        /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value: qty, onChange: (e) => setQty(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Unit" }),
        /* @__PURE__ */ jsx(Input, { value: unit, onChange: (e) => setUnit(e.target.value), placeholder: "kg, bags…" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Value ($)" }),
        /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value, onChange: (e) => setValue(e.target.value) })
      ] }),
      /* @__PURE__ */ jsx(Button, { type: "submit", disabled: busy || !farmer, className: "md:col-span-5 md:w-fit", children: busy ? "Saving…" : "Allocate" })
    ] }) })
  ] });
}
function HarvestForm({ farmers, onCreated }) {
  const [farmer, setFarmer] = useState("");
  const [crop, setCrop] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("");
  const [sale, setSale] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await createHarvestFn({
        farmer_id: farmer,
        crop,
        quantity: parseFloat(qty),
        unit: unit || null,
        sale_amount: parseFloat(sale || "0")
      });
      toast.success("Harvest recorded");
      setCrop("");
      setQty("");
      setUnit("");
      setSale("");
      setFarmer("");
      onCreated();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: "Record harvest" }) }),
    /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "grid md:grid-cols-5 gap-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsx(Label, { children: "Farmer" }),
        /* @__PURE__ */ jsxs(Select, { value: farmer, onValueChange: setFarmer, required: true, children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select farmer" }) }),
          /* @__PURE__ */ jsx(SelectContent, { children: farmers.map((f) => /* @__PURE__ */ jsx(SelectItem, { value: f.id, children: f.full_name || f.id.slice(0, 8) }, f.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Crop" }),
        /* @__PURE__ */ jsx(Input, { value: crop, onChange: (e) => setCrop(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Qty" }),
        /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value: qty, onChange: (e) => setQty(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Unit" }),
        /* @__PURE__ */ jsx(Input, { value: unit, onChange: (e) => setUnit(e.target.value), placeholder: "kg, tons…" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Sale ($)" }),
        /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value: sale, onChange: (e) => setSale(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsx(Button, { type: "submit", disabled: busy || !farmer, className: "md:col-span-5 md:w-fit", children: busy ? "Saving…" : "Record" })
    ] }) })
  ] });
}
function PayoutForm({ farmers, investors, onCreated }) {
  const [type, setType] = useState("farmer");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const list = type === "farmer" ? farmers : investors;
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await createPayoutFn({
        recipient_id: recipient,
        recipient_type: type,
        amount: parseFloat(amount),
        notes: notes || null
      });
      toast.success("Payout recorded");
      setAmount("");
      setNotes("");
      setRecipient("");
      onCreated();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "font-display text-xl text-primary", children: "Issue payout" }) }),
    /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "grid md:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Type" }),
        /* @__PURE__ */ jsxs(Select, { value: type, onValueChange: (v) => {
          setType(v);
          setRecipient("");
        }, children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsx(SelectItem, { value: "farmer", children: "Farmer" }),
            /* @__PURE__ */ jsx(SelectItem, { value: "investor", children: "Investor" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Recipient" }),
        /* @__PURE__ */ jsxs(Select, { value: recipient, onValueChange: setRecipient, required: true, children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select" }) }),
          /* @__PURE__ */ jsx(SelectContent, { children: list.map((f) => /* @__PURE__ */ jsx(SelectItem, { value: f.id, children: f.full_name || f.id.slice(0, 8) }, f.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Amount ($)" }),
        /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value: amount, onChange: (e) => setAmount(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Label, { children: "Notes" }),
        /* @__PURE__ */ jsx(Input, { value: notes, onChange: (e) => setNotes(e.target.value) })
      ] }),
      /* @__PURE__ */ jsx(Button, { type: "submit", disabled: busy || !recipient, className: "md:col-span-4 md:w-fit", children: busy ? "Saving…" : "Issue payout" })
    ] }) })
  ] });
}
function Dashboard() {
  const {
    user,
    role,
    loading
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && !user) navigate({
      to: "/auth",
      search: {
        mode: "login"
      }
    });
  }, [user, loading, navigate]);
  if (loading || !user) {
    return /* @__PURE__ */ jsx("div", { className: "min-h-screen grid place-items-center text-muted-foreground", children: "Loading…" });
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-muted/30", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxs("main", { className: "container mx-auto px-4 py-10", children: [
      role === "admin" && /* @__PURE__ */ jsx(AdminDashboard, {}),
      role === "investor" && /* @__PURE__ */ jsx(InvestorDashboard, {}),
      role === "farmer" && /* @__PURE__ */ jsx(FarmerDashboard, {}),
      !role && /* @__PURE__ */ jsxs("div", { className: "text-center py-20", children: [
        /* @__PURE__ */ jsx("h1", { className: "font-display text-2xl text-primary", children: "No role assigned yet" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "Contact an administrator." })
      ] })
    ] })
  ] });
}
export {
  Dashboard as component
};
