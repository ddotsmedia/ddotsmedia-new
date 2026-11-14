import type { Access, FieldAccess } from "payload";

type Role = "admin" | "content-editor" | "lead-manager";
const role = (req: { user?: unknown }): Role | undefined => (req.user as { role?: Role } | null | undefined)?.role;

export const isAdmin: Access = ({ req }) => role(req) === "admin";
export const isEditor: Access = ({ req }) => role(req) === "admin" || role(req) === "content-editor";
export const isAdminField: FieldAccess = ({ req }) => role(req) === "admin";

/** Admins edit anyone; everyone else only their own account. */
export const adminOrSelf: Access = ({ req }) => {
  if (role(req) === "admin") return true;
  const id = (req.user as { id?: string | number } | null | undefined)?.id;
  return id ? { id: { equals: id } } : false;
};

/** Public-read content managed by editors only (Payload's default write access is "any logged-in user"). */
export const publicContentAccess = {
  read: () => true,
  create: isEditor,
  update: isEditor,
  delete: isAdmin,
};
