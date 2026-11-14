import type { CollectionConfig } from "payload";
import { adminOrSelf, isAdminField } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    tokenExpiration: 7200, // 2 hours
    verify: false,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000, // 15 minutes
    useAPIKey: true, // enables "Authorization: users API-Key <key>" for scripted uploads
  },
  admin: {
    useAsTitle: "name",
    group: "Admin",
    defaultColumns: ["name", "email", "role", "status"],
  },
  access: {
    read: ({ req }) => !!req.user,
    create: ({ req }) => req.user?.role === "admin",
    update: adminOrSelf,
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "name", type: "text", required: true, label: "Full Name" },
    {
      name: "role",
      type: "select",
      required: true,
      // Only admins may grant or change roles (prevents self-promotion to admin).
      access: { create: isAdminField, update: isAdminField },
      defaultValue: "content-editor",
      options: [
        { label: "Administrator", value: "admin" },
        { label: "Content Editor", value: "content-editor" },
        { label: "Lead Manager", value: "lead-manager" },
      ],
    },
    {
      name: "status",
      type: "select",
      defaultValue: "active",
      options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
      ],
    },
  ],
  timestamps: true,
};
