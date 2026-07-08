import { createMiddleware } from "@tanstack/react-start";

export const attachAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("agrolink_token") : null;
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },
);
