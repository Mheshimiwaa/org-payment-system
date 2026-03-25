import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    userId: v.string(),
    role: v.string(),
  })
    .index("by_user_id", ["userId"])
    .index("by_email", ["email"]),

  memberships: defineTable({
    userId: v.string(),
    planName: v.string(),
    amountPaid: v.number(),
    startDate: v.number(),
    expiryDate: v.number(),
    status: v.union(
      v.literal("active"),
      v.literal("expired"),
      v.literal("pending")
    ),
    paymentRef: v.optional(v.string()),
  })
    .index("by_user_id", ["userId"])
    .index("by_status", ["status"]),

  events: defineTable({
    title: v.string(),
    description: v.string(),
    date: v.number(),
    venue: v.string(),
    ticketPrice: v.number(),
    totalTickets: v.number(),
    ticketsSold: v.number(),
    imageUrl: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("cancelled")),
  }),

  tickets: defineTable({
    userId: v.string(),
    eventId: v.id("events"),
    qrCode: v.optional(v.string()),
    status: v.union(
      v.literal("valid"),
      v.literal("used"),
      v.literal("cancelled")
    ),
    paymentRef: v.optional(v.string()),
    purchasedAt: v.number(),
  })
    .index("by_user_id", ["userId"])
    .index("by_event_id", ["eventId"]),

  products: defineTable({
    name: v.string(),
    description: v.string(),
    price: v.number(),
    stockQuantity: v.number(),
    imageUrl: v.optional(v.string()),
    category: v.string(),
    status: v.union(v.literal("available"), v.literal("unavailable")),
  }),

  orders: defineTable({
    userId: v.string(),
    totalAmount: v.number(),
    status: v.union(
      v.literal("pending"),
      v.literal("paid"),
      v.literal("shipped"),
      v.literal("delivered")
    ),
    items: v.array(
      v.object({
        productId: v.id("products"),
        quantity: v.number(),
        unitPrice: v.number(),
      })
    ),
  }).index("by_user_id", ["userId"]),

  donations: defineTable({
    userId: v.string(),
    amount: v.number(),
    message: v.optional(v.string()),
    paymentRef: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_user_id", ["userId"]),
});