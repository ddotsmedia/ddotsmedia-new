"use server";
import { handleServerFunctions } from "@payloadcms/next/layouts";
import { importMap } from "./importMap";
import configPromise from "@payload-config";
import type { ServerFunctionClientArgs } from "payload";

export async function serverFunction(args: ServerFunctionClientArgs) {
  return handleServerFunctions({
    ...args,
    config: configPromise,
    importMap,
  });
}
