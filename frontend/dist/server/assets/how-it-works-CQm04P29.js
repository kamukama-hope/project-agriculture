import { jsxs, jsx } from "react/jsx-runtime";
import { S as SiteHeader } from "./site-header-f_VF4XLk.js";
import { S as SiteFooter } from "./site-footer-Bj8CaZJ0.js";
import "@tanstack/react-router";
import "lucide-react";
import "./button-DjOZMqFS.js";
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
function HowItWorks() {
  const steps = [{
    n: "01",
    t: "Investors commit capital",
    d: "Choose an amount and duration. We review and activate the investment."
  }, {
    n: "02",
    t: "We supply farmers",
    d: "Tools, seeds, and inputs are allocated to vetted farmers — every item tracked."
  }, {
    n: "03",
    t: "Farmers grow & harvest",
    d: "Each harvest is logged in the system with quantity and crop."
  }, {
    n: "04",
    t: "We sell the harvest",
    d: "AgroLink finds buyers and converts harvest into revenue."
  }, {
    n: "05",
    t: "Everyone gets paid",
    d: "Farmers receive a share of harvest sales. Investors receive their ROI."
  }];
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxs("main", { className: "container mx-auto px-4 py-20 max-w-3xl", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-5xl text-primary", children: "How it works" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-4 text-lg", children: "A transparent five-step cycle." }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 space-y-6", children: steps.map((s) => /* @__PURE__ */ jsxs("div", { className: "flex gap-6 border-l-2 border-accent pl-6 py-2", children: [
        /* @__PURE__ */ jsx("div", { className: "font-display text-3xl text-leaf", children: s.n }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl text-primary", children: s.t }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-1", children: s.d })
        ] })
      ] }, s.n)) })
    ] }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  HowItWorks as component
};
