import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { db } from "./db";
import { hashPassword, comparePassword, signToken } from "./auth-server";
import { requireAuth } from "./auth-middleware";

// Helper to get highest priority role for a user
async function getUserRole(userId: string): Promise<"farmer" | "investor" | "admin" | null> {
  const roles = await db.userRole.findMany({
    where: { user_id: userId },
  });
  const roleNames = roles.map((r) => r.role);
  if (roleNames.includes("admin")) return "admin";
  if (roleNames.includes("investor")) return "investor";
  if (roleNames.includes("farmer")) return "farmer";
  return null;
}

// ----------------------------------------------------
// Authentication Server Functions
// ----------------------------------------------------

export const signupFn = createServerFn({ method: "POST" })
  .validator(
    z.object({
      email: z.string().email(),
      password: z.string().min(6),
      fullName: z.string().min(1),
      role: z.enum(["farmer", "investor"]),
    })
  )
  .handler(async ({ data }) => {
    const { email, password, fullName, role } = data;

    // Check if user already exists
    const existing = await db.user.findUnique({
      where: { email },
    });
    if (existing) {
      throw new Error("A user with this email already exists.");
    }

    const hashedPassword = await hashPassword(password);

    // If this is the very first user in the system, make them an admin
    const userCount = await db.user.count();
    const isFirstUser = userCount === 0;
    const finalRole = isFirstUser ? "admin" : role;

    const user = await db.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email,
          password_hash: hashedPassword,
        },
      });

      await tx.profile.create({
        data: {
          id: newUser.id,
          full_name: fullName,
        },
      });

      await tx.userRole.create({
        data: {
          user_id: newUser.id,
          role: finalRole as any,
        },
      });

      return newUser;
    });

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: finalRole,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
      role: finalRole,
    };
  });

export const loginFn = createServerFn({ method: "POST" })
  .validator(
    z.object({
      email: z.string().email(),
      password: z.string(),
    })
  )
  .handler(async ({ data }) => {
    const { email, password } = data;

    const user = await db.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new Error("Invalid email or password.");
    }

    const valid = await comparePassword(password, user.password_hash);
    if (!valid) {
      throw new Error("Invalid email or password.");
    }

    const role = await getUserRole(user.id);
    if (!role) {
      throw new Error("User has no role assigned. Please contact an administrator.");
    }

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
      role,
    };
  });

export const getMeFn = createServerFn({ method: "GET" })
  .middleware([requireAuth])
  .handler(async ({ context }) => {
    const { userId, email, role } = context;
    return {
      user: {
        id: userId,
        email,
      },
      role,
    };
  });

// ----------------------------------------------------
// Farmer Dashboard Server Functions
// ----------------------------------------------------

export const getFarmerDataFn = createServerFn({ method: "GET" })
  .middleware([requireAuth])
  .handler(async ({ context }) => {
    const { userId } = context;

    const [supplies, harvests, payouts] = await Promise.all([
      db.supply.findMany({
        where: { farmer_id: userId },
        orderBy: { created_at: "desc" },
      }),
      db.harvest.findMany({
        where: { farmer_id: userId },
        orderBy: { harvested_at: "desc" },
      }),
      db.payout.findMany({
        where: { recipient_id: userId },
        orderBy: { paid_at: "desc" },
      }),
    ]);

    // Format Decimal objects as numbers for frontend
    return {
      supplies: supplies.map((s) => ({
        ...s,
        quantity: Number(s.quantity),
        value: Number(s.value),
        delivered_at: s.delivered_at?.toISOString() || null,
        created_at: s.created_at.toISOString(),
      })),
      harvests: harvests.map((h) => ({
        ...h,
        quantity: Number(h.quantity),
        sale_amount: Number(h.sale_amount),
        harvested_at: h.harvested_at.toISOString(),
        created_at: h.created_at.toISOString(),
      })),
      payouts: payouts.map((p) => ({
        ...p,
        amount: Number(p.amount),
        paid_at: p.paid_at.toISOString(),
        created_at: p.created_at.toISOString(),
      })),
    };
  });

// ----------------------------------------------------
// Investor Dashboard Server Functions
// ----------------------------------------------------

export const getInvestorDataFn = createServerFn({ method: "GET" })
  .middleware([requireAuth])
  .handler(async ({ context }) => {
    const { userId } = context;

    const [investments, payouts] = await Promise.all([
      db.investment.findMany({
        where: { investor_id: userId },
        orderBy: { created_at: "desc" },
      }),
      db.payout.findMany({
        where: { recipient_id: userId },
        orderBy: { paid_at: "desc" },
      }),
    ]);

    return {
      investments: investments.map((i) => ({
        ...i,
        amount: Number(i.amount),
        roi_percentage: Number(i.roi_percentage),
        created_at: i.created_at.toISOString(),
        updated_at: i.updated_at.toISOString(),
      })),
      payouts: payouts.map((p) => ({
        ...p,
        amount: Number(p.amount),
        paid_at: p.paid_at.toISOString(),
        created_at: p.created_at.toISOString(),
      })),
    };
  });

export const createInvestmentFn = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator(
    z.object({
      amount: z.number().positive(),
      duration_months: z.number().int().positive(),
      notes: z.string().nullable(),
    })
  )
  .handler(async ({ data, context }) => {
    const { userId } = context;
    const { amount, duration_months, notes } = data;

    await db.investment.create({
      data: {
        investor_id: userId,
        amount,
        duration_months,
        notes,
      },
    });

    return { success: true };
  });

// ----------------------------------------------------
// Admin Dashboard Server Functions
// ----------------------------------------------------

async function ensureAdmin(role: string) {
  if (role !== "admin") {
    throw new Error("Forbidden: Admin privileges required.");
  }
}

export const getAdminDataFn = createServerFn({ method: "GET" })
  .middleware([requireAuth])
  .handler(async ({ context }) => {
    await ensureAdmin(context.role);

    const [profiles, roles, investments, supplies, harvests, payouts] = await Promise.all([
      db.profile.findMany(),
      db.userRole.findMany(),
      db.investment.findMany({ orderBy: { created_at: "desc" } }),
      db.supply.findMany({ orderBy: { created_at: "desc" } }),
      db.harvest.findMany({ orderBy: { harvested_at: "desc" } }),
      db.payout.findMany({ orderBy: { paid_at: "desc" } }),
    ]);

    return {
      profiles: profiles.map((p) => ({
        id: p.id,
        full_name: p.full_name,
        phone: p.phone,
      })),
      roles: roles.map((r) => ({
        user_id: r.user_id,
        role: r.role,
      })),
      investments: investments.map((i) => ({
        ...i,
        amount: Number(i.amount),
        roi_percentage: Number(i.roi_percentage),
        created_at: i.created_at.toISOString(),
        updated_at: i.updated_at.toISOString(),
      })),
      supplies: supplies.map((s) => ({
        ...s,
        quantity: Number(s.quantity),
        value: Number(s.value),
        delivered_at: s.delivered_at?.toISOString() || null,
        created_at: s.created_at.toISOString(),
      })),
      harvests: harvests.map((h) => ({
        ...h,
        quantity: Number(h.quantity),
        sale_amount: Number(h.sale_amount),
        harvested_at: h.harvested_at.toISOString(),
        created_at: h.created_at.toISOString(),
      })),
      payouts: payouts.map((p) => ({
        ...p,
        amount: Number(p.amount),
        paid_at: p.paid_at.toISOString(),
        created_at: p.created_at.toISOString(),
      })),
    };
  });

export const updateInvestmentStatusFn = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator(
    z.object({
      id: z.string(),
      status: z.string(),
    })
  )
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.role);
    const { id, status } = data;

    await db.investment.update({
      where: { id },
      data: { status },
    });

    return { success: true };
  });

export const createSupplyFn = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator(
    z.object({
      farmer_id: z.string(),
      item: z.string(),
      quantity: z.number().positive(),
      unit: z.string().nullable(),
      value: z.number().nonnegative(),
    })
  )
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.role);
    const { farmer_id, item, quantity, unit, value } = data;

    await db.supply.create({
      data: {
        farmer_id,
        item,
        quantity,
        unit,
        value,
        delivered_at: new Date(),
      },
    });

    return { success: true };
  });

export const createHarvestFn = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator(
    z.object({
      farmer_id: z.string(),
      crop: z.string(),
      quantity: z.number().positive(),
      unit: z.string().nullable(),
      sale_amount: z.number().nonnegative(),
    })
  )
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.role);
    const { farmer_id, crop, quantity, unit, sale_amount } = data;

    await db.harvest.create({
      data: {
        farmer_id,
        crop,
        quantity,
        unit,
        sale_amount,
        harvested_at: new Date(),
      },
    });

    return { success: true };
  });

export const createPayoutFn = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator(
    z.object({
      recipient_id: z.string(),
      recipient_type: z.enum(["farmer", "investor"]),
      amount: z.number().positive(),
      notes: z.string().nullable(),
    })
  )
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.role);
    const { recipient_id, recipient_type, amount, notes } = data;

    await db.payout.create({
      data: {
        recipient_id,
        recipient_type,
        amount,
        notes,
        paid_at: new Date(),
      },
    });

    return { success: true };
  });
