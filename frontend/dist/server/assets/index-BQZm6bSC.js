import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { ArrowRight, TrendingUp, Truck, Sprout, Users } from "lucide-react";
import { B as Button } from "./button-DjOZMqFS.js";
import { S as SiteHeader } from "./site-header-f_VF4XLk.js";
import { S as SiteFooter } from "./site-footer-Bj8CaZJ0.js";
import "react";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "./router-BgcVjNUR.js";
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
import "sonner";
const hero = "/assets/hero-farm-De6a3Yxw.jpg";
function Index() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsx("img", { src: hero, alt: "Lush farmland at golden hour", className: "h-full w-full object-cover" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative container mx-auto px-4 py-28 md:py-40 text-primary-foreground", children: [
        /* @__PURE__ */ jsx("p", { className: "font-sans text-sm uppercase tracking-[0.25em] text-accent", children: "AgroLink" }),
        /* @__PURE__ */ jsx("h1", { className: "font-display text-5xl md:text-7xl mt-4 max-w-3xl leading-tight", children: "Where capital meets cultivation." }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-xl text-lg text-primary-foreground/85", children: "Investors fund. Farmers grow. We supply the tools, sell the harvest, and share the returns — transparently." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", className: "bg-accent text-accent-foreground hover:bg-accent/90", children: /* @__PURE__ */ jsxs(Link, { to: "/auth", search: {
            mode: "signup"
          }, children: [
            "Start investing ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
          ] }) }),
          /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", variant: "outline", className: "bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10", children: /* @__PURE__ */ jsx(Link, { to: "/auth", search: {
            mode: "signup"
          }, children: "Apply as a farmer" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "container mx-auto px-4 py-24", id: "how", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl text-primary text-center", children: "A simple, three-sided model" }),
      /* @__PURE__ */ jsx("p", { className: "text-center text-muted-foreground mt-3 max-w-2xl mx-auto", children: "We sit between investors and farmers — handling supply, harvest sales, and payouts so everyone wins." }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-6 mt-16", children: [{
        icon: TrendingUp,
        title: "Investors fund",
        body: "Capital is committed to the program with a clear ROI schedule and duration."
      }, {
        icon: Truck,
        title: "We supply farmers",
        body: "Seeds, fertilizer, equipment — delivered and tracked per farmer."
      }, {
        icon: Sprout,
        title: "Harvests are sold",
        body: "We market and sell harvests, then distribute farmer earnings and investor ROI."
      }].map((c) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-8 hover:shadow-lg transition", children: [
        /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-lg bg-accent/40 flex items-center justify-center text-moss", children: /* @__PURE__ */ jsx(c.icon, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl mt-5 text-primary", children: c.title }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: c.body })
      ] }, c.title)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-muted/40 border-y", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-24", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl text-primary", children: "Built for three users" }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-6 mt-12", children: [{
        role: "Farmers",
        body: "Track allocated supplies, log harvests, and watch your earnings grow with each sale.",
        color: "bg-leaf/10 text-leaf"
      }, {
        role: "Investors",
        body: "Commit funds, monitor active investments, and receive ROI from real harvest revenue.",
        color: "bg-moss/10 text-moss"
      }, {
        role: "Admin",
        body: "Operate the program: manage farmers, allocate supplies, record harvests, distribute payouts.",
        color: "bg-primary/10 text-primary"
      }].map((r) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-card border p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: `inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs uppercase tracking-wider ${r.color}`, children: [
          /* @__PURE__ */ jsx(Users, { className: "h-3.5 w-3.5" }),
          " ",
          r.role
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-foreground/80 leading-relaxed", children: r.body })
      ] }, r.role)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "container mx-auto px-4 py-24 text-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl text-primary", children: "Ready to grow with us?" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground", children: "Create an account in under a minute." }),
      /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", className: "mt-8", children: /* @__PURE__ */ jsxs(Link, { to: "/auth", search: {
        mode: "signup"
      }, children: [
        "Get started ",
        /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  Index as component
};
