import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const BlogCategories: CollectionConfig = {
  slug: "blog-categories",
  admin: {
    useAsTitle: "name",
    group: "Content",
    defaultColumns: ["name", "slug", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "description", type: "textarea" },
    { name: "color", type: "text", admin: { description: "Hex color for display (e.g. #17A094)" } },
  ],
};
