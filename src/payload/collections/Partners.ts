import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const Partners: CollectionConfig = {
  slug: "partners",
  admin: {
    useAsTitle: "name",
    group: "Marketing",
    defaultColumns: ["name", "type", "featured", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "website", type: "text" },
    {
      name: "type",
      type: "select",
      options: [
        { label: "Technology Partner", value: "technology" },
        { label: "Agency Partner", value: "agency" },
        { label: "Reseller", value: "reseller" },
        { label: "Strategic Partner", value: "strategic" },
      ],
      defaultValue: "technology",
    },
    { name: "description", type: "textarea" },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
