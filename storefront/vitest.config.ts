import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const projectRoot = fileURLToPath(new URL("./", import.meta.url)).replace(/^([a-z]):/, (_, drive: string) => `${drive.toUpperCase()}:`);

export default defineConfig({
  root: projectRoot,
});
