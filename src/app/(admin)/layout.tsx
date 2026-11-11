import { RootLayout } from "@payloadcms/next/layouts";
import React from "react";
import { importMap } from "./importMap";
import configPromise from "@payload-config";
import { serverFunction } from "./actions";
import "@payloadcms/next/css";

export default async function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout
      config={configPromise}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  );
}
