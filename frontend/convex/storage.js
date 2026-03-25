import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Generate a URL to upload an image to Convex Storage
export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

// Save the image storage ID after upload
export const saveImage = mutation({
  args: {
    storageId: v.id("_storage"),
    table: v.string(),
    recordId: v.string(),
  },
  handler: async (ctx, args) => {
    const url = await ctx.storage.getUrl(args.storageId);
    return url;
  },
});

// Get image URL from storage ID
export const getImageUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});