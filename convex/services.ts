import { v } from "convex/values";
import { query, mutation, internalMutation } from "./_generated/server";
import { requireRole } from "./_helpers";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("serviceTypes")
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    estimatedDuration: v.number(),
    basePrice: v.number(),
    category: v.string(),
  },
  handler: async (ctx, args) => {
    await requireRole(ctx, ["admin", "manager"]);
    return await ctx.db.insert("serviceTypes", { ...args, isActive: true });
  },
});

export const update = mutation({
  args: {
    serviceTypeId: v.id("serviceTypes"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    estimatedDuration: v.optional(v.number()),
    basePrice: v.optional(v.number()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    await requireRole(ctx, ["admin", "manager"]);
    const { serviceTypeId, ...fields } = args;
    await ctx.db.patch(serviceTypeId, fields);
  },
});

// Seed default service types — call once from Convex dashboard
export const seed = internalMutation({
  args: {},
  handler: async (ctx) => {
    const services = [
      { name: "General Service", description: "Full vehicle inspection and general maintenance", estimatedDuration: 120, basePrice: 1999, category: "General Service" },
      { name: "Oil Change", description: "Engine oil and filter replacement", estimatedDuration: 30, basePrice: 499, category: "Oil & Fluids" },
      { name: "Brake Service", description: "Brake pad inspection and replacement", estimatedDuration: 60, basePrice: 1499, category: "Brakes" },
      { name: "Tyre Rotation", description: "Tyre rotation and pressure check", estimatedDuration: 45, basePrice: 399, category: "Tyres & Wheels" },
      { name: "AC Service", description: "Air conditioning inspection and gas refill", estimatedDuration: 90, basePrice: 1299, category: "AC & Cooling" },
      { name: "Battery Check", description: "Battery health check and replacement if needed", estimatedDuration: 30, basePrice: 299, category: "Electrical" },
      { name: "Engine Diagnostics", description: "Full engine diagnostic scan", estimatedDuration: 60, basePrice: 799, category: "Engine" },
      { name: "Full Detailing", description: "Complete interior and exterior cleaning", estimatedDuration: 180, basePrice: 2499, category: "Body & Paint" },
    ];
    for (const s of services) {
      await ctx.db.insert("serviceTypes", { ...s, isActive: true });
    }
  },
});