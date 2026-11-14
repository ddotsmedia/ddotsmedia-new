import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const Industries: CollectionConfig = {
  slug: "industries",
  admin: {
    useAsTitle: "name",
    group: "Business",
    defaultColumns: ["name", "slug", "featured", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "icon", type: "text", admin: { description: "Emoji or icon name (e.g. 🏥 or hospital)" } },
    { name: "description", type: "textarea" },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
