/// <reference types="vite/client" />
import { anyApi, type ApiFromModules } from "convex/server";
import { test } from "vitest";

import type * as targetsTestModule from "./targets.test.js";

export const modules = import.meta.glob("./**/*.*s");

export const targetsTest = anyApi["targets.test"] as unknown as ApiFromModules<{
  "targets.test": typeof targetsTestModule;
}>["targets.test"];

test("setup", () => {});
