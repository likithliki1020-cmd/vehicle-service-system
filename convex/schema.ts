import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const schema = defineSchema({
  ...authTables,

  users: defineTable({
    // Auth fields
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    image: v.optional(v.string()),
    isAnonymous: v.optional(v.boolean()),
    // Our custom fields
    phone: v.optional(v.string()),
    role: v.optional(v.union(
      v.literal("customer"),
      v.literal("mechanic"),
      v.literal("manager"),
      v.literal("admin")
    )),
    avatarUrl: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
    createdAt: v.optional(v.number()),
  })
    .index("by_email", ["email"])
    .index("by_role", ["role"]),

  vehicles: defineTable({
    ownerId: v.id("users"),
    make: v.string(),
    model: v.string(),
    year: v.number(),
    licensePlate: v.string(),
    vin: v.optional(v.string()),
    color: v.optional(v.string()),
    mileage: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_owner", ["ownerId"])
    .index("by_plate", ["licensePlate"]),

  serviceTypes: defineTable({
    name: v.string(),
    description: v.string(),
    estimatedDuration: v.number(),
    basePrice: v.number(),
    category: v.string(),
    isActive: v.boolean(),
  }).index("by_category", ["category"]),

  bookings: defineTable({
    customerId: v.id("users"),
    vehicleId: v.id("vehicles"),
    serviceTypeId: v.id("serviceTypes"),
    scheduledDate: v.number(),
    timeSlot: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    notes: v.optional(v.string()),
    assignedMechanicId: v.optional(v.id("users")),
    totalCost: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_customer", ["customerId"])
    .index("by_mechanic", ["assignedMechanicId"])
    .index("by_status", ["status"])
    .index("by_date", ["scheduledDate"]),

  serviceJobs: defineTable({
    bookingId: v.id("bookings"),
    mechanicId: v.id("users"),
    diagnosis: v.optional(v.string()),
    partsReplaced: v.optional(v.array(v.string())),
    laborNotes: v.optional(v.string()),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
    status: v.union(
      v.literal("assigned"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    createdAt: v.number(),
  })
    .index("by_booking", ["bookingId"])
    .index("by_mechanic", ["mechanicId"]),

  notifications: defineTable({
    userId: v.id("users"),
    title: v.string(),
    message: v.string(),
    type: v.union(
      v.literal("booking"),
      v.literal("service_update"),
      v.literal("reminder"),
      v.literal("system")
    ),
    isRead: v.boolean(),
    relatedId: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_unread", ["userId", "isRead"]),
});

export default schema;