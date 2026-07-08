import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { Sprout } from "lucide-react";
import { B as Button } from "./button-DjOZMqFS.js";
import { u as useAuth } from "./router-BgcVjNUR.js";
function SiteHeader() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsx("header", { className: "border-b bg-background/80 backdrop-blur sticky top-0 z-40", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto flex h-16 items-center justify-between px-4", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 font-display text-xl text-primary", children: [
      /* @__PURE__ */ jsx(Sprout, { className: "h-6 w-6 text-moss" }),
      "AgroLink"
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "hidden md:flex items-center gap-8 text-sm", children: [
      /* @__PURE__ */ jsx(Link, { to: "/", className: "text-foreground/70 hover:text-primary", children: "Home" }),
      /* @__PURE__ */ jsx(Link, { to: "/how-it-works", className: "text-foreground/70 hover:text-primary", children: "How it works" }),
      /* @__PURE__ */ jsx(Link, { to: "/about", className: "text-foreground/70 hover:text-primary", children: "About" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2", children: user ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: () => navigate({ to: "/dashboard" }), children: role ? `${role.charAt(0).toUpperCase()}${role.slice(1)} dashboard` : "Dashboard" }),
      /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => signOut(), children: "Sign out" })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: () => navigate({ to: "/auth", search: { mode: "login" } }), children: "Sign in" }),
      /* @__PURE__ */ jsx(Button, { onClick: () => navigate({ to: "/auth", search: { mode: "signup" } }), children: "Get started" })
    ] }) })
  ] }) });
}
export {
  SiteHeader as S
};
