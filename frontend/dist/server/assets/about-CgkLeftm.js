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
function About() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxs("main", { className: "container mx-auto px-4 py-20 max-w-3xl", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-5xl text-primary", children: "About AgroLink" }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 space-y-6 text-foreground/80 text-lg leading-relaxed", children: [
        /* @__PURE__ */ jsx("p", { children: "AgroLink is a managed agricultural investment program. We close the gap between people with capital and people with land and skill." }),
        /* @__PURE__ */ jsx("p", { children: "Investors entrust us with funds. We turn those funds into seeds, fertilizer, and tools, and we deliver them directly to farmers. When the harvest is in, we handle the sale — and we share the proceeds." }),
        /* @__PURE__ */ jsx("p", { children: "Every step is recorded in your dashboard. No middlemen, no opaque fees, no surprises." })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  About as component
};
