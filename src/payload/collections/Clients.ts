import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const Clients: CollectionConfig = {
  slug: "clients",
  admin: {
    useAsTitle: "name",
    group: "People",
    defaultColumns: ["name", "industry", "featured", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "website", type: "text", admin: { description: "Client website URL" } },
    { name: "industry", type: "text" },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Show on homepage client strip" },
    },
    { name: "testimonial", type: "textarea", admin: { description: "Optional quote from this client" } },
    { name: "order", type: "number", defaultValue: 0, admin: { description: "Display order (lower = first)" } },
  ],
};
