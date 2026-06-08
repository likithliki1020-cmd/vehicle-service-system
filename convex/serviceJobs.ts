import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { requireAuth, requireRole } from "./_helpers";
import { getAuthUserId } from "@convex-dev/auth/server";

export const myJobs = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireAuth(ctx);
    const jobs = await ctx.db
      .query("serviceJobs")
      .withIndex("by_mechanic", (q) => q.eq("mechanicId", user._id))
      .order("desc")
      .collect();

    return await Promise.all(
      jobs.map(async (j) => {
        const booking = await ctx.db.get(j.bookingId);
        const vehicle = booking ? await ctx.db.get(booking.vehicleId) : null;
        const serviceType = booking ? await ctx.db.get(booking.serviceTypeId) : null;
        const customer = booking ? await ctx.db.get(booking.customerId) : null;
        return { ...j, booking, vehicle, serviceType, customer };
      })
    );
  },
});

export const myCompletedJobs = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireAuth(ctx);
    const jobs = await ctx.db
      .query("serviceJobs")
      .withIndex("by_mechanic", (q) => q.eq("mechanicId", user._id))
      .order("desc")
      .collect();

    const completed = jobs.filter((j) => j.status === "completed");

    return await Promise.all(
      completed.map(async (j) => {
        const booking = await ctx.db.get(j.bookingId);
        const vehicle = booking ? await ctx.db.get(booking.vehicleId) : null;
        const serviceType = booking ? await ctx.db.get(booking.serviceTypeId) : null;
        const customer = booking ? await ctx.db.get(booking.customerId) : null;
        return { ...j, booking, vehicle, serviceType, customer };
      })
    );
  },
});

export const allJobsHistory = query({
  args: {},
  handler: async (ctx) => {
    await requireRole(ctx, ["manager", "admin"]);
    const jobs = await ctx.db
      .query("serviceJobs")
      .order("desc")
      .collect();

    return await Promise.all(
      jobs.map(async (j) => {
        const booking = await ctx.db.get(j.bookingId);
        const vehicle = booking ? await ctx.db.get(booking.vehicleId) : null;
        const serviceType = booking ? await ctx.db.get(booking.serviceTypeId) : null;
        const customer = booking ? await ctx.db.get(booking.customerId) : null;
        const mechanic = await ctx.db.get(j.mechanicId);
        return { ...j, booking, vehicle, serviceType, customer, mechanic };
      })
    );
  },
});

export const getByBooking = query({
  args: { bookingId: v.id("bookings") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("serviceJobs")
      .withIndex("by_booking", (q) => q.eq("bookingId", args.bookingId))
      .unique();
  },
});

export const create = mutation({
  args: {
    bookingId: v.id("bookings"),
    mechanicId: v.id("users"),
  },
  handler: async (ctx, args) => {
    await requireRole(ctx, ["manager", "admin"]);
    return await ctx.db.insert("serviceJobs", {
      ...args,
      status: "assigned",
      createdAt: Date.now(),
    });
  },
});

export const updateJob = mutation({
  args: {
    jobId: v.id("serviceJobs"),
    diagnosis: v.optional(v.string()),
    partsReplaced: v.optional(v.array(v.string())),
    laborNotes: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("assigned"),
        v.literal("in_progress"),
        v.literal("completed")
      )
    ),
  },
  handler: async (ctx, args) => {
    const user = await requireAuth(ctx);
    const { jobId, status, ...fields } = args;
    const job = await ctx.db.get(jobId);
    if (!job || job.mechanicId !== user._id) throw new Error("Forbidden");

    const patch: any = { ...fields };
    if (status) {
      patch.status = status;
      if (status === "in_progress") {
        patch.startedAt = Date.now();
        // Update booking to in_progress
        await ctx.db.patch(job.bookingId, {
          status: "in_progress",
          updatedAt: Date.now(),
        });
      }
      if (status === "completed") {
        patch.completedAt = Date.now();
        // Update booking to completed
        await ctx.db.patch(job.bookingId, {
          status: "completed",
          updatedAt: Date.now(),
        });
      }
    }
    await ctx.db.patch(jobId, patch);
  },
});