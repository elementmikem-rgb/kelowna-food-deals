// Child process for browser-guard.test.ts: two local pages fetched through the real browser path,
// with Playwright's own Dec 14 assertion triggered while the first one is loading. A separate process
// because the failure is an uncaught exception, which vitest would trap before the code under test.
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { installBrowserCrashGuard } from "./browser-guard";
import { fetchAndExtractTextViaBrowser } from "./fetch";

installBrowserCrashGuard();

let breakNextLoad = false;
const realParse = JSON.parse;
JSON.parse = ((text: string, reviver?: Parameters<typeof realParse>[1]) => {
  const value = realParse(text, reviver);
  if (breakNextLoad && value?.method === "Page.frameStartedLoading") {
    breakNextLoad = false;
    // A reply id Playwright never asked for: _CRSession._onMessage asserts inside setImmediate.
    return { ...value, id: 999_999_999 };
  }
  return value;
}) as typeof JSON.parse;

const server = createServer((req, res) => {
  if (req.url === "/robots.txt") return void res.writeHead(404).end();
  res.writeHead(200, { "content-type": "text/html" }).end(`<body><p>Happy hour at ${req.url}</p></body>`);
});

server.listen(0, "127.0.0.1", async () => {
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  breakNextLoad = true;
  for (const path of ["/broken", "/fine"]) {
    console.log(`RESULT ${path} ${JSON.stringify(await fetchAndExtractTextViaBrowser(base + path))}`);
  }
  process.exit(0);
});
