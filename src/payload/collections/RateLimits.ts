import type { CollectionConfig } from "payload";

/** Server-only counters for form rate limiting (keyed by route + IP). Not readable via REST. */
export const RateLimits: CollectionConfig = {
  slug: "rate-limits",
  admin: { hidden: true },
  access: { read: () => false, create: () => false, update: () => false, delete: () => false },
  fields: [
    { name: "key", type: "text", required: true, unique: true, index: true },
    { name: "count", type: "number", required: true, defaultValue: 0 },
    { name: "resetAt", type: "date", required: true },
  ],
  timestamps: true,
};
