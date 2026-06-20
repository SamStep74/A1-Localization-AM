#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = [
  "--test",
  "--test-concurrency=4",
  "--test-timeout=60000",
  "test/vat-return.test.js",
  "test/vat-return-rate-sanity.test.js",
  "test/vat-return-reconciliation.test.js",
  "test/vat-return-validate.test.js",
];

function testEnv(env) {
  return {
    CI: "1",
    PATH: env.PATH || "",
    TMPDIR: env.TMPDIR || "",
    TMP: env.TMP || "",
    TEMP: env.TEMP || "",
    SystemRoot: env.SystemRoot || "",
    ComSpec: env.ComSpec || "",
    PATHEXT: env.PATHEXT || "",
  };
}

const result = spawnSync(process.execPath, args, {
  cwd: repoRoot,
  encoding: "utf8",
  env: testEnv(process.env),
  shell: false,
});

const failed = result.error || result.status !== 0;
console.log(`failing_checks=${failed ? 1 : 0}`);

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);

if (result.error) {
  console.error(result.error.message);
}
process.exitCode = failed ? 1 : 0;
