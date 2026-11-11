import type { GlobalConfig } from "payload";

export const StatsNumbers: GlobalConfig = {
  slug: "stats-numbers",
  label: "Stats & Numbers",
  admin: {
    group: "Settings",
    description: "Key figures shown in the hero / about section (e.g. 500+ projects).",
  },
  fields: [
    {
      name: "stats",
      type: "array",
      admin: { description: "Add or reorder headline statistics." },
      fields: [
        { name: "value", type: "text", required: true, admin: { description: 'e.g. "500+"' } },
        { name: "label", type: "text", required: true, admin: { description: 'e.g. "Projects Delivered"' } },
        { name: "icon", type: "text", admin: { description: "Optional Lucide icon name" } },
      ],
    },
  ],
};
