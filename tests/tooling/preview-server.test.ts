/**
 * tests/tooling/preview-server.test.ts
 * Exercises the built docs preview server over HTTP.
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { once } from "node:events";
import { createServer } from "node:net";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const script = path.join(root, "scripts/serve-docs-preview.mjs");

async function unusedPort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address === "object");
  const { port } = address;
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
  return port;
}

// @terra-test-id styling.scripts.serve-docs-preview.handle-request.http
// @terra-test-id styling.scripts.serve-docs-preview.log-started.http
// @terra-test-id styling.scripts.serve-docs-preview.resolve-file.http
// @terra-test-id styling.scripts.serve-docs-preview.output-override.http
test("preview server streams built files, handles HEAD and invalid paths, and rejects traversal", async () => {
  const output = await mkdtemp(path.join(os.tmpdir(), "styling-preview-"));
  await mkdir(output, { recursive: true });
  await writeFile(
    path.join(output, "index.html"),
    "<html><body>fixture page</body></html>",
  );
  await writeFile(
    path.join(output, "404.html"),
    "<html><body>404 fixture</body></html>",
  );
  const port = await unusedPort();
  const child = spawn(process.execPath, [script, String(port)], {
    cwd: root,
    env: { ...process.env, DOCS_OUT: output },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stdout = "";
  let stderr = "";
  child.stdout.setEncoding("utf8").on("data", (chunk) => (stdout += chunk));
  child.stderr.setEncoding("utf8").on("data", (chunk) => (stderr += chunk));
  const base = `http://127.0.0.1:${port}`;
  try {
    let response: Response | undefined;
    for (let attempt = 0; attempt < 40; attempt++) {
      try {
        response = await fetch(`${base}/`);
        break;
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    }
    assert(response, stderr || "preview server did not become reachable");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/u);
    assert.match(await response.text(), /<html/u);
    assert.match(stdout, /Styling Docs preview running/u);

    const head = await fetch(`${base}/`, { method: "HEAD" });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), "");

    const malformed = await fetch(`${base}/%E0%A4%A`);
    assert.equal(malformed.status, 400);
    assert.equal(await malformed.text(), "Bad request");

    const traversal = await fetch(`${base}/%2e%2e/package.json`);
    assert.equal(traversal.status, 404);
    assert.match(await traversal.text(), /404/u);
  } finally {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill("SIGTERM");
      if (child.exitCode === null && child.signalCode === null)
        await once(child, "exit");
    }
    await rm(output, { recursive: true, force: true });
  }
});
