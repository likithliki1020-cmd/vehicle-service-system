import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { requireAuth, requireRole } from "./_helpers";

export const myBookings = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireAuth(ctx);
    const bookings = await ctx.db
      .query("bookings")
      .withIndex("by_customer", (q) => q.eq("customerId", user._id))
      .order("desc")
      .collect();

    return await Promise.all(
      bookings.map(async (b) => ({
        ...b,
        vehicle: await ctx.db.get(b.vehicleId),
        serviceType: await ctx.db.get(b.serviceTypeId),
      }))
    );
  },
});

export const allBookings = query({
  args: { status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    await requireRole(ctx, ["manager", "admin"]);
    const bookings = args.status
      ? await ctx.db
          .query("bookings")
          .withIndex("by_status", (q) =>
            q.eq("status", args.status as any)
          )
          .collect()
      : await ctx.db.query("bookings").order("desc").collect();

    return await Promise.all(
      bookings.map(async (b) => ({
        ...b,
        vehicle: await ctx.db.get(b.vehicleId),
        serviceType: await ctx.db.get(b.serviceTypeId),
        customer: await ctx.db.get(b.customerId),
      }))
    );
  },
});

export const getAvailableSlots = query({
  args: { date: v.number() },
  handler: async (ctx, args) => {
    const allSlots = [
      "08:00","09:00","10:00","11:00","12:00",
      "13:00","14:00","15:00","16:00","17:00",
    ];

    const dayStart = new Date(args.date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(args.date);
    dayEnd.setHours(23, 59, 59, 999);

    const booked = await ctx.db
      .query("bookings")
      .withIndex("by_date", (q) =>
        q.gte("scheduledDate", dayStart.getTime()).lte("scheduledDate", dayEnd.getTime())
      )
      .filter((q) =>
        q.or(
          q.eq(q.field("status"), "pending"),
          q.eq(q.field("status"), "confirmed"),
          q.eq(q.field("status"), "in_progress")
        )
      )
      .collect();

    const bookedSlots = new Set(booked.map((b) => b.timeSlot));
    return allSlots.map((slot) => ({
      slot,
      available: !bookedSlots.has(slot),
    }));
  },
});

export const create = mutation({
  args: {
    vehicleId: v.id("vehicles"),
    serviceTypeId: v.id("serviceTypes"),
    scheduledDate: v.number(),
    timeSlot: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    const now = Date.now();
    return await ctx.db.insert("bookings", {
      ...args,
      customerId: user._id,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const updateStatus = mutation({
  args: {
    bookingId: v.id("bookings"),
    status: v.union(
      v.literal("confirmed"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
  },
  handler: async (ctx, args) => {
    await requireRole(ctx, ["mechanic", "manager", "admin"]);
    await ctx.db.patch(args.bookingId, {
      status: args.status,
      updatedAt: Date.now(),
    });
  },
});

export const assignMechanic = mutation({
  args: {
    bookingId: v.id("bookings"),
    mechanicId: v.id("users"),
  },
  handler: async (ctx, args) => {
    await requireRole(ctx, ["manager", "admin"]);
    await ctx.db.patch(args.bookingId, {
      assignedMechanicId: args.mechanicId,
      status: "confirmed",
      updatedAt: Date.now(),
    });
  },
});

export const cancel = mutation({
  args: { bookingId: v.id("bookings") },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) throw new Error("Not found");
    if (
      booking.customerId !== user._id &&
      !["manager", "admin"].includes(user.role)
    ) throw new Error("Forbidden");
    await ctx.db.patch(args.bookingId, {
      status: "cancelled",
      updatedAt: Date.now(),
    });
  },
});