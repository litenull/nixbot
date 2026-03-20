import { resolve } from "path";
import { runInSandbox } from "./sandbox.js";
import { config } from "./config.js";

const TEST_TIMEOUT_MS = 10000;

const sandboxBin = process.env.NIXBOT_SANDBOX_BIN
  ? resolve(process.env.NIXBOT_SANDBOX_BIN)
  : config.sandboxBin;

async function main() {
  console.log("=== Sandbox Test ===\n");
  console.log(`Sandbox bin: ${sandboxBin}\n`);

  console.log("Test 1: Simple echo");
  const r1 = await runInSandbox(
    sandboxBin,
    "main",
    "echo 'Hello from sandbox'",
    TEST_TIMEOUT_MS,
  );
  console.log(`stdout: "${r1.stdout.trim()}"\n`);

  console.log("Test 2: Check tools");
  const r2 = await runInSandbox(
    sandboxBin,
    "main",
    "which chromium || echo 'no chromium'",
    TEST_TIMEOUT_MS,
  );
  console.log(`Result: ${r2.stdout.trim()}\n`);

  console.log("Test 3: Network (curl)");
  const r3 = await runInSandbox(
    sandboxBin,
    "main",
    "curl -s -o /dev/null -w '%{http_code}' https://example.com || echo 'failed'",
    TEST_TIMEOUT_MS,
  );
  console.log(`HTTP code: ${r3.stdout.trim()}\n`);

  console.log("=== Tests complete ===");
}

main().catch(console.error);
