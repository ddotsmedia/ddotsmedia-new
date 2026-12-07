import type { CollectionConfig } from "payload";
import path from "path";

export const Media: CollectionConfig = {
  slug: "media",
  admin: { useAsTitle: "alt" },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => req.user?.role === "admin",
  },
  upload: {
    staticDir: path.resolve(process.cwd(), "public/media"),
    // Explicit raster types only: SVG can carry scripts and would run on this origin.
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "application/pdf", "video/webm", "video/mp4"],
    imageSizes: [
      { name: "thumbnail", width: 400, height: 300, position: "centre", withoutEnlargement: true },
      { name: "card", width: 800, height: 600, position: "centre", withoutEnlargement: true },
      { name: "hero", width: 1920, height: 1080, position: "centre", withoutEnlargement: true },
    ],
    adminThumbnail: "thumbnail",
  },
  fields: [
    { name: "alt", type: "text", required: true, label: "Alt Text (accessibility)" },
    { name: "caption", type: "text" },
  ],
};
