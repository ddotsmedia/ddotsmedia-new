import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const Awards: CollectionConfig = {
  slug: "awards",
  admin: {
    useAsTitle: "title",
    group: "Marketing",
    defaultColumns: ["title", "issuer", "year", "featured", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "title", type: "text", required: true, admin: { description: "Award or certification name" } },
    { name: "issuer", type: "text", admin: { description: "Organisation that gave the award" } },
    { name: "year", type: "number", admin: { description: "Year received" } },
    { name: "description", type: "textarea" },
    { name: "image", type: "upload", relationTo: "media", admin: { description: "Badge or certificate image" } },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { description: "Show on About/Home page" } },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
