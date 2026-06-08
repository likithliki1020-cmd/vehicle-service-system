import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { requireAuth } from "./_helpers";

export const myVehicles = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireAuth(ctx);
    return await ctx.db
      .query("vehicles")
      .withIndex("by_owner", (q) => q.eq("ownerId", user._id))
      .collect();
  },
});

export const getById = query({
  args: { vehicleId: v.id("vehicles") },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    const vehicle = await ctx.db.get(args.vehicleId);
    if (!vehicle || vehicle.ownerId !== user._id) throw new Error("Not found");
    return vehicle;
  },
});

export const add = mutation({
  args: {
    make: v.string(),
    model: v.string(),
    year: v.number(),
    licensePlate: v.string(),
    vin: v.optional(v.string()),
    color: v.optional(v.string()),
    mileage: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    return await ctx.db.insert("vehicles", {
      ...args,
      ownerId: user._id,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    vehicleId: v.id("vehicles"),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    year: v.optional(v.number()),
    licensePlate: v.optional(v.string()),
    vin: v.optional(v.string()),
    color: v.optional(v.string()),
    mileage: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    const { vehicleId, ...fields } = args;
    const vehicle = await ctx.db.get(vehicleId);
    if (!vehicle || vehicle.ownerId !== user._id) throw new Error("Forbidden");
    // Remove empty string vin
    if (fields.vin === "") delete (fields as any).vin;
    await ctx.db.patch(vehicleId, fields);
  },
});

export const remove = mutation({
  args: { vehicleId: v.id("vehicles") },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    const vehicle = await ctx.db.get(args.vehicleId);
    if (!vehicle || vehicle.ownerId !== user._id) throw new Error("Forbidden");
    await ctx.db.delete(args.vehicleId);
  },
});