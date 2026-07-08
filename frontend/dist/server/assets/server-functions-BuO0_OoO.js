import { T as TSS_SERVER_FUNCTION, c as createServerFn } from "./server-CU2srfxN.js";
import { z } from "zod";
import { PrismaClient } from "@prisma/client";
import { h as hashPassword, s as signToken, c as comparePassword, r as requireAuth } from "./auth-middleware-CcblXtBm.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
import "bcrypt";
import "jsonwebtoken";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const globalForPrisma = globalThis;
const db = globalForPrisma.prisma || new PrismaClient();
async function getUserRole(userId) {
  const roles = await db.userRole.findMany({
    where: {
      user_id: userId
    }
  });
  const roleNames = roles.map((r) => r.role);
  if (roleNames.includes("admin")) return "admin";
  if (roleNames.includes("investor")) return "investor";
  if (roleNames.includes("farmer")) return "farmer";
  return null;
}
const signupFn_createServerFn_handler = createServerRpc({
  id: "b17c23ca853f4ce094f4a5b34d484feae24ba5dc01c37d5fc3475ce2ccb355d0",
  name: "signupFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => signupFn.__executeServer(opts));
const signupFn = createServerFn({
  method: "POST"
}).validator(z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(1),
  role: z.enum(["farmer", "investor"])
})).handler(signupFn_createServerFn_handler, async ({
  data
}) => {
  const {
    email,
    password,
    fullName,
    role
  } = data;
  const existing = await db.user.findUnique({
    where: {
      email
    }
  });
  if (existing) {
    throw new Error("A user with this email already exists.");
  }
  const hashedPassword = await hashPassword(password);
  const userCount = await db.user.count();
  const isFirstUser = userCount === 0;
  const finalRole = isFirstUser ? "admin" : role;
  const user = await db.$transaction(async (tx) => {
    const newUser = await tx.user.create({
      data: {
        email,
        password_hash: hashedPassword
      }
    });
    await tx.profile.create({
      data: {
        id: newUser.id,
        full_name: fullName
      }
    });
    await tx.userRole.create({
      data: {
        user_id: newUser.id,
        role: finalRole
      }
    });
    return newUser;
  });
  const token = signToken({
    userId: user.id,
    email: user.email,
    role: finalRole
  });
  return {
    token,
    user: {
      id: user.id,
      email: user.email
    },
    role: finalRole
  };
});
const loginFn_createServerFn_handler = createServerRpc({
  id: "2ed1a5f4ba86a9c685b08c7445acd5a4400234c848e71a9eab95a685900e7a11",
  name: "loginFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => loginFn.__executeServer(opts));
const loginFn = createServerFn({
  method: "POST"
}).validator(z.object({
  email: z.string().email(),
  password: z.string()
})).handler(loginFn_createServerFn_handler, async ({
  data
}) => {
  const {
    email,
    password
  } = data;
  const user = await db.user.findUnique({
    where: {
      email
    }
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
  const token = signToken({
    userId: user.id,
    email: user.email,
    role
  });
  return {
    token,
    user: {
      id: user.id,
      email: user.email
    },
    role
  };
});
const getMeFn_createServerFn_handler = createServerRpc({
  id: "981cb87117460f48374de46ade7607e8a72d83a3d28643ff35afd93e6a023b16",
  name: "getMeFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => getMeFn.__executeServer(opts));
const getMeFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(getMeFn_createServerFn_handler, async ({
  context
}) => {
  const {
    userId,
    email,
    role
  } = context;
  return {
    user: {
      id: userId,
      email
    },
    role
  };
});
const getFarmerDataFn_createServerFn_handler = createServerRpc({
  id: "5d22619e44b412e702e0062d06f5b994f4e2fa3921fde9418ef2b358c64b2d73",
  name: "getFarmerDataFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => getFarmerDataFn.__executeServer(opts));
const getFarmerDataFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(getFarmerDataFn_createServerFn_handler, async ({
  context
}) => {
  const {
    userId
  } = context;
  const [supplies, harvests, payouts] = await Promise.all([db.supply.findMany({
    where: {
      farmer_id: userId
    },
    orderBy: {
      created_at: "desc"
    }
  }), db.harvest.findMany({
    where: {
      farmer_id: userId
    },
    orderBy: {
      harvested_at: "desc"
    }
  }), db.payout.findMany({
    where: {
      recipient_id: userId
    },
    orderBy: {
      paid_at: "desc"
    }
  })]);
  return {
    supplies: supplies.map((s) => ({
      ...s,
      quantity: Number(s.quantity),
      value: Number(s.value),
      delivered_at: s.delivered_at?.toISOString() || null,
      created_at: s.created_at.toISOString()
    })),
    harvests: harvests.map((h) => ({
      ...h,
      quantity: Number(h.quantity),
      sale_amount: Number(h.sale_amount),
      harvested_at: h.harvested_at.toISOString(),
      created_at: h.created_at.toISOString()
    })),
    payouts: payouts.map((p) => ({
      ...p,
      amount: Number(p.amount),
      paid_at: p.paid_at.toISOString(),
      created_at: p.created_at.toISOString()
    }))
  };
});
const getInvestorDataFn_createServerFn_handler = createServerRpc({
  id: "c94f3837b9631e5b336ab566cc64154453b241ae3cb3e17790cf7e3c0fcd4de0",
  name: "getInvestorDataFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => getInvestorDataFn.__executeServer(opts));
const getInvestorDataFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(getInvestorDataFn_createServerFn_handler, async ({
  context
}) => {
  const {
    userId
  } = context;
  const [investments, payouts] = await Promise.all([db.investment.findMany({
    where: {
      investor_id: userId
    },
    orderBy: {
      created_at: "desc"
    }
  }), db.payout.findMany({
    where: {
      recipient_id: userId
    },
    orderBy: {
      paid_at: "desc"
    }
  })]);
  return {
    investments: investments.map((i) => ({
      ...i,
      amount: Number(i.amount),
      roi_percentage: Number(i.roi_percentage),
      created_at: i.created_at.toISOString(),
      updated_at: i.updated_at.toISOString()
    })),
    payouts: payouts.map((p) => ({
      ...p,
      amount: Number(p.amount),
      paid_at: p.paid_at.toISOString(),
      created_at: p.created_at.toISOString()
    }))
  };
});
const createInvestmentFn_createServerFn_handler = createServerRpc({
  id: "c104894e5aefefa989e12338f2e6ddc8b2e6cf6463a8640b0f64f8d4aaf5cdb3",
  name: "createInvestmentFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => createInvestmentFn.__executeServer(opts));
const createInvestmentFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  amount: z.number().positive(),
  duration_months: z.number().int().positive(),
  notes: z.string().nullable()
})).handler(createInvestmentFn_createServerFn_handler, async ({
  data,
  context
}) => {
  const {
    userId
  } = context;
  const {
    amount,
    duration_months,
    notes
  } = data;
  await db.investment.create({
    data: {
      investor_id: userId,
      amount,
      duration_months,
      notes
    }
  });
  return {
    success: true
  };
});
async function ensureAdmin(role) {
  if (role !== "admin") {
    throw new Error("Forbidden: Admin privileges required.");
  }
}
const getAdminDataFn_createServerFn_handler = createServerRpc({
  id: "429ae29a08a2ddaf59ac07e062f5932c6a9634615ed99441632a573a1ef7effe",
  name: "getAdminDataFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => getAdminDataFn.__executeServer(opts));
const getAdminDataFn = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(getAdminDataFn_createServerFn_handler, async ({
  context
}) => {
  await ensureAdmin(context.role);
  const [profiles, roles, investments, supplies, harvests, payouts] = await Promise.all([db.profile.findMany(), db.userRole.findMany(), db.investment.findMany({
    orderBy: {
      created_at: "desc"
    }
  }), db.supply.findMany({
    orderBy: {
      created_at: "desc"
    }
  }), db.harvest.findMany({
    orderBy: {
      harvested_at: "desc"
    }
  }), db.payout.findMany({
    orderBy: {
      paid_at: "desc"
    }
  })]);
  return {
    profiles: profiles.map((p) => ({
      id: p.id,
      full_name: p.full_name,
      phone: p.phone
    })),
    roles: roles.map((r) => ({
      user_id: r.user_id,
      role: r.role
    })),
    investments: investments.map((i) => ({
      ...i,
      amount: Number(i.amount),
      roi_percentage: Number(i.roi_percentage),
      created_at: i.created_at.toISOString(),
      updated_at: i.updated_at.toISOString()
    })),
    supplies: supplies.map((s) => ({
      ...s,
      quantity: Number(s.quantity),
      value: Number(s.value),
      delivered_at: s.delivered_at?.toISOString() || null,
      created_at: s.created_at.toISOString()
    })),
    harvests: harvests.map((h) => ({
      ...h,
      quantity: Number(h.quantity),
      sale_amount: Number(h.sale_amount),
      harvested_at: h.harvested_at.toISOString(),
      created_at: h.created_at.toISOString()
    })),
    payouts: payouts.map((p) => ({
      ...p,
      amount: Number(p.amount),
      paid_at: p.paid_at.toISOString(),
      created_at: p.created_at.toISOString()
    }))
  };
});
const updateInvestmentStatusFn_createServerFn_handler = createServerRpc({
  id: "0889c974a678327986090450497d7671a2d162c4026e791959f7afb86ccd66aa",
  name: "updateInvestmentStatusFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => updateInvestmentStatusFn.__executeServer(opts));
const updateInvestmentStatusFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  id: z.string(),
  status: z.string()
})).handler(updateInvestmentStatusFn_createServerFn_handler, async ({
  data,
  context
}) => {
  await ensureAdmin(context.role);
  const {
    id,
    status
  } = data;
  await db.investment.update({
    where: {
      id
    },
    data: {
      status
    }
  });
  return {
    success: true
  };
});
const createSupplyFn_createServerFn_handler = createServerRpc({
  id: "da6abc68db617d294a04a47c106880acd7eb2f92a115d7ac3691fbdbebfac456",
  name: "createSupplyFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => createSupplyFn.__executeServer(opts));
const createSupplyFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  farmer_id: z.string(),
  item: z.string(),
  quantity: z.number().positive(),
  unit: z.string().nullable(),
  value: z.number().nonnegative()
})).handler(createSupplyFn_createServerFn_handler, async ({
  data,
  context
}) => {
  await ensureAdmin(context.role);
  const {
    farmer_id,
    item,
    quantity,
    unit,
    value
  } = data;
  await db.supply.create({
    data: {
      farmer_id,
      item,
      quantity,
      unit,
      value,
      delivered_at: /* @__PURE__ */ new Date()
    }
  });
  return {
    success: true
  };
});
const createHarvestFn_createServerFn_handler = createServerRpc({
  id: "067ca41127f92f3c6f5280aac11eb05309db863c523aa778a1306feb35e01097",
  name: "createHarvestFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => createHarvestFn.__executeServer(opts));
const createHarvestFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  farmer_id: z.string(),
  crop: z.string(),
  quantity: z.number().positive(),
  unit: z.string().nullable(),
  sale_amount: z.number().nonnegative()
})).handler(createHarvestFn_createServerFn_handler, async ({
  data,
  context
}) => {
  await ensureAdmin(context.role);
  const {
    farmer_id,
    crop,
    quantity,
    unit,
    sale_amount
  } = data;
  await db.harvest.create({
    data: {
      farmer_id,
      crop,
      quantity,
      unit,
      sale_amount,
      harvested_at: /* @__PURE__ */ new Date()
    }
  });
  return {
    success: true
  };
});
const createPayoutFn_createServerFn_handler = createServerRpc({
  id: "645ecea513919e4f019d836c0cf88ec6c7cde215972836fbc8b38a16c12e363d",
  name: "createPayoutFn",
  filename: "src/lib/server-functions.ts"
}, (opts) => createPayoutFn.__executeServer(opts));
const createPayoutFn = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator(z.object({
  recipient_id: z.string(),
  recipient_type: z.enum(["farmer", "investor"]),
  amount: z.number().positive(),
  notes: z.string().nullable()
})).handler(createPayoutFn_createServerFn_handler, async ({
  data,
  context
}) => {
  await ensureAdmin(context.role);
  const {
    recipient_id,
    recipient_type,
    amount,
    notes
  } = data;
  await db.payout.create({
    data: {
      recipient_id,
      recipient_type,
      amount,
      notes,
      paid_at: /* @__PURE__ */ new Date()
    }
  });
  return {
    success: true
  };
});
export {
  createHarvestFn_createServerFn_handler,
  createInvestmentFn_createServerFn_handler,
  createPayoutFn_createServerFn_handler,
  createSupplyFn_createServerFn_handler,
  getAdminDataFn_createServerFn_handler,
  getFarmerDataFn_createServerFn_handler,
  getInvestorDataFn_createServerFn_handler,
  getMeFn_createServerFn_handler,
  loginFn_createServerFn_handler,
  signupFn_createServerFn_handler,
  updateInvestmentStatusFn_createServerFn_handler
};
