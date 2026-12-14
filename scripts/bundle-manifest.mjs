import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

const manifest = {
  bundleVersion: pkg.version,
  upstream: {
    package: "@jmfederico/pi-web",
    version: pkg.dependencies["@jmfederico/pi-web"],
    tag: pkg.piPlatform.upstreamTag,
    commit: pkg.piPlatform.upstreamCommit,
  },
  configs: {
    desktop: "config/defaults.desktop.json",
    pmCloud: "config/defaults.pm-cloud.json",
  },
};

console.log(JSON.stringify(manifest, null, 2));
