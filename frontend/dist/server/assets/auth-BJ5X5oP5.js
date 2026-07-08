import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import * as React from "react";
import { useState } from "react";
import { R as Route, u as useAuth, s as signupFn, l as loginFn } from "./router-BgcVjNUR.js";
import { c as cn, B as Button } from "./button-DjOZMqFS.js";
import { L as Label, I as Input } from "./label-BJaHSwYl.js";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle, Sprout } from "lucide-react";
import { toast } from "sonner";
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
const RadioGroup = React.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ jsx(RadioGroupPrimitive.Root, { className: cn("grid gap-2", className), ...props, ref });
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;
const RadioGroupItem = React.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ jsx(
    RadioGroupPrimitive.Item,
    {
      ref,
      className: cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx(RadioGroupPrimitive.Indicator, { className: "flex items-center justify-center", children: /* @__PURE__ */ jsx(Circle, { className: "h-3.5 w-3.5 fill-primary" }) })
    }
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;
function AuthPage() {
  const {
    mode
  } = Route.useSearch();
  const navigate = useNavigate();
  const {
    user,
    loading,
    login
  } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("farmer");
  if (!loading && user) {
    navigate({
      to: "/dashboard"
    });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "signup") {
        const res = await signupFn({
          email,
          password,
          fullName,
          role
        });
        login(res.token, res.user, res.role);
        toast.success("Account created successfully!");
        navigate({
          to: "/dashboard"
        });
      } else {
        const res = await loginFn({
          email,
          password
        });
        login(res.token, res.user, res.role);
        toast.success("Welcome back.");
        navigate({
          to: "/dashboard"
        });
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen grid md:grid-cols-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "hidden md:flex flex-col justify-between p-12 bg-primary text-primary-foreground", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 font-display text-xl", children: [
        /* @__PURE__ */ jsx(Sprout, { className: "h-6 w-6 text-accent" }),
        " AgroLink"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl leading-tight", children: '"Real farms. Real harvests. Real returns."' }),
        /* @__PURE__ */ jsx("p", { className: "opacity-70 mt-4", children: "Join a transparent program connecting investors and farmers." })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-xs opacity-60", children: [
        "© AgroLink ",
        (/* @__PURE__ */ new Date()).getFullYear()
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center p-6", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl text-primary", children: mode === "signup" ? "Create your account" : "Welcome back" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: mode === "signup" ? "Choose your role to get started." : "Sign in to your dashboard." }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mt-8 space-y-4", children: [
        mode === "signup" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Full name" }),
            /* @__PURE__ */ jsx(Input, { id: "name", value: fullName, onChange: (e) => setFullName(e.target.value), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { children: "I am a…" }),
            /* @__PURE__ */ jsx(RadioGroup, { value: role, onValueChange: (v) => setRole(v), className: "grid grid-cols-2 gap-3 mt-2", children: ["farmer", "investor"].map((r) => /* @__PURE__ */ jsxs("label", { htmlFor: r, className: `border rounded-lg p-4 cursor-pointer transition ${role === r ? "border-primary bg-accent/30" : "hover:border-primary/40"}`, children: [
              /* @__PURE__ */ jsx(RadioGroupItem, { value: r, id: r, className: "sr-only" }),
              /* @__PURE__ */ jsx("div", { className: "font-medium capitalize", children: r }),
              /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground mt-1", children: r === "farmer" ? "Receive supplies, log harvests" : "Invest capital, earn ROI" })
            ] }, r)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "email", children: "Email" }),
          /* @__PURE__ */ jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ jsx(Input, { id: "password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true, minLength: 6 })
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", disabled: submitting, children: submitting ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in" })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground mt-6 text-center", children: [
        mode === "signup" ? "Already have an account?" : "New to AgroLink?",
        " ",
        /* @__PURE__ */ jsx(Link, { to: "/auth", search: {
          mode: mode === "signup" ? "login" : "signup"
        }, className: "text-primary font-medium hover:underline", children: mode === "signup" ? "Sign in" : "Create one" })
      ] })
    ] }) })
  ] });
}
export {
  AuthPage as component
};
