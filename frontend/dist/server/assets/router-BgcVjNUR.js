import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext } from "react";
import { T as TSS_SERVER_FUNCTION, g as getServerFnById, c as createServerFn } from "./server-CU2srfxN.js";
import { z } from "zod";
import { r as requireAuth } from "./auth-middleware-CcblXtBm.js";
import { Toaster as Toaster$1 } from "sonner";
const appCss = "/assets/styles-DzUzayQN.css";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const signupFn = createServerFn({
  method: "POST"
}).validator(z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(1),
  role: z.enum(["farmer", "investor"])
})).handler(createSsrRpc("b17c23ca853f4ce094f4a5b34d484feae24ba5dc01c37d5fc3475ce2ccb355d0"));
const loginFn = createServerFn({
  method: "POST"
}).validator(z.object({
  email: z.string().email(),
  password: z.string()
})).handler(createSsrRpc("2ed1a5f4ba86a9c685b08c7445acd5a4400234c848e71a9eab95a685900e7a11"));
const getMeFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(createSsrRpc("981cb87117460f48374de46ade7607e8a72d83a3d28643ff35afd93e6a023b16"));
const getFarmerDataFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(createSsrRpc("5d22619e44b412e702e0062d06f5b994f4e2fa3921fde9418ef2b358c64b2d73"));
const getInvestorDataFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(createSsrRpc("c94f3837b9631e5b336ab566cc64154453b241ae3cb3e17790cf7e3c0fcd4de0"));
const createInvestmentFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  amount: z.number().positive(),
  duration_months: z.number().int().positive(),
  notes: z.string().nullable()
})).handler(createSsrRpc("c104894e5aefefa989e12338f2e6ddc8b2e6cf6463a8640b0f64f8d4aaf5cdb3"));
const getAdminDataFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(createSsrRpc("429ae29a08a2ddaf59ac07e062f5932c6a9634615ed99441632a573a1ef7effe"));
const updateInvestmentStatusFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  id: z.string(),
  status: z.string()
})).handler(createSsrRpc("0889c974a678327986090450497d7671a2d162c4026e791959f7afb86ccd66aa"));
const createSupplyFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  farmer_id: z.string(),
  item: z.string(),
  quantity: z.number().positive(),
  unit: z.string().nullable(),
  value: z.number().nonnegative()
})).handler(createSsrRpc("da6abc68db617d294a04a47c106880acd7eb2f92a115d7ac3691fbdbebfac456"));
const createHarvestFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  farmer_id: z.string(),
  crop: z.string(),
  quantity: z.number().positive(),
  unit: z.string().nullable(),
  sale_amount: z.number().nonnegative()
})).handler(createSsrRpc("067ca41127f92f3c6f5280aac11eb05309db863c523aa778a1306feb35e01097"));
const createPayoutFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  recipient_id: z.string(),
  recipient_type: z.enum(["farmer", "investor"]),
  amount: z.number().positive(),
  notes: z.string().nullable()
})).handler(createSsrRpc("645ecea513919e4f019d836c0cf88ec6c7cde215972836fbc8b38a16c12e363d"));
const Ctx = createContext({
  user: null,
  role: null,
  loading: true,
  login: () => {
  },
  signOut: async () => {
  }
});
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  async function loadMe() {
    const token = typeof window !== "undefined" ? localStorage.getItem("agrolink_token") : null;
    if (!token) {
      setUser(null);
      setRole(null);
      setLoading(false);
      return;
    }
    try {
      const res = await getMeFn();
      setUser(res.user);
      setRole(res.role);
    } catch (err) {
      console.error("Failed to load user profile:", err);
      if (typeof window !== "undefined") {
        localStorage.removeItem("agrolink_token");
      }
      setUser(null);
      setRole(null);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadMe();
  }, []);
  const login = (token, newUser, newRole) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("agrolink_token", token);
    }
    setUser(newUser);
    setRole(newRole);
  };
  const signOut = async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("agrolink_token");
    }
    setUser(null);
    setRole(null);
  };
  return /* @__PURE__ */ jsx(
    Ctx.Provider,
    {
      value: {
        user,
        role,
        loading,
        login,
        signOut
      },
      children
    }
  );
}
const useAuth = () => useContext(Ctx);
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$5 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AgroLink — Investors and farmers, growing together" },
      { name: "description", content: "AgroLink connects investors and farmers through a managed program: investors fund, we supply farmers, and harvest sales pay everyone back." },
      { name: "author", content: "AgroLink" },
      { property: "og:title", content: "AgroLink — Investors and farmers, growing together" },
      { property: "og:description", content: "Fund farms, supply tools, sell harvests, share returns." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$5.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxs(AuthProvider, { children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, {})
  ] }) });
}
const $$splitComponentImporter$4 = () => import("./how-it-works-CQm04P29.js");
const Route$4 = createFileRoute("/how-it-works")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  head: () => ({
    meta: [{
      title: "How AgroLink works"
    }, {
      name: "description",
      content: "Step-by-step look at how investors fund, farmers grow, and AgroLink distributes returns."
    }]
  })
});
const $$splitComponentImporter$3 = () => import("./dashboard-DOTHALIS.js");
const Route$3 = createFileRoute("/dashboard")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./auth-BJ5X5oP5.js");
const searchSchema = z.object({
  mode: z.enum(["login", "signup"]).catch("login")
});
const Route$2 = createFileRoute("/auth")({
  validateSearch: searchSchema,
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  head: () => ({
    meta: [{
      title: "Sign in — AgroLink"
    }, {
      name: "description",
      content: "Sign in or create your AgroLink account as a farmer or investor."
    }]
  })
});
const $$splitComponentImporter$1 = () => import("./about-CgkLeftm.js");
const Route$1 = createFileRoute("/about")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  head: () => ({
    meta: [{
      title: "About AgroLink"
    }, {
      name: "description",
      content: "AgroLink connects investors and farmers through a managed, transparent program."
    }]
  })
});
const $$splitComponentImporter = () => import("./index-BQZm6bSC.js");
const Route = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  head: () => ({
    meta: [{
      title: "AgroLink — Connecting investors with farmers"
    }, {
      name: "description",
      content: "Investors fund agriculture, AgroLink supplies tools to farmers and sells the harvest. Investors earn ROI, farmers earn from each harvest."
    }]
  })
});
const HowItWorksRoute = Route$4.update({
  id: "/how-it-works",
  path: "/how-it-works",
  getParentRoute: () => Route$5
});
const DashboardRoute = Route$3.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => Route$5
});
const AuthRoute = Route$2.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$5
});
const AboutRoute = Route$1.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$5
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$5
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AuthRoute,
  DashboardRoute,
  HowItWorksRoute
};
const routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$2 as R,
  getInvestorDataFn as a,
  updateInvestmentStatusFn as b,
  createInvestmentFn as c,
  getAdminDataFn as d,
  createSupplyFn as e,
  createHarvestFn as f,
  getFarmerDataFn as g,
  createPayoutFn as h,
  loginFn as l,
  router as r,
  signupFn as s,
  useAuth as u
};
