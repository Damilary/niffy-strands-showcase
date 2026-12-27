import { spawnSync } from "node:child_process";
import { join } from "node:path";

function normalizeWindowsDriveLetter(pathname) {
  if (process.platform !== "win32") {
    return pathname;
  }

  return pathname.replace(/^([a-z]):/, (_, drive) => `${drive.toUpperCase()}:`);
}

const normalizedCwd = normalizeWindowsDriveLetter(process.cwd());
process.chdir(normalizedCwd);

const vitestEntrypoint = join(
  normalizedCwd,
  "node_modules",
  "vitest",
  "vitest.mjs",
);
const result = spawnSync(process.execPath, [vitestEntrypoint, "run"], {
  cwd: normalizedCwd,
  stdio: "inherit",
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
