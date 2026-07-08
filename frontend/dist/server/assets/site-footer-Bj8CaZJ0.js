import { jsx, jsxs } from "react/jsx-runtime";
function SiteFooter() {
  return /* @__PURE__ */ jsx("footer", { className: "border-t mt-24 bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-10 text-sm flex flex-col md:flex-row justify-between gap-4", children: [
    /* @__PURE__ */ jsx("p", { className: "font-display text-lg", children: "AgroLink" }),
    /* @__PURE__ */ jsxs("p", { className: "opacity-70", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " AgroLink. Cultivating shared prosperity."
    ] })
  ] }) });
}
export {
  SiteFooter as S
};
