import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { once } from "node:events";

const listening = async (server) => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
};

const payloads = [];
let storageStatus = 204;
const sink = createServer(async (req, res) => {
  let text = "";
  for await (const chunk of req) text += chunk;
  payloads.push(JSON.parse(text));
  res.writeHead(storageStatus).end();
});
const sinkPort = await listening(sink);
const portProbe = createServer();
const port = await listening(portProbe);
await new Promise((resolve) => portProbe.close(resolve));

const site = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
  windowsHide: true,
  env: {
    ...process.env, NEXT_TELEMETRY_DISABLED: "1", NEXUS_VIP_RESERVATION_URL: "", VERCEL_ENV: "preview",
    DISCORD_WEBHOOK_URL: `http://127.0.0.1:${sinkPort}`, SIGNUP_SHEET_URL: "", SIGNUP_SHEET_TOKEN: "",
  },
  stdio: ["ignore", "pipe", "pipe"],
});
let serverLogs = "";
site.stdout.on("data", (chunk) => { serverLogs += chunk; });
site.stderr.on("data", (chunk) => { serverLogs += chunk; });
const base = `http://127.0.0.1:${port}`;
const fetchPage = (path, options) => fetch(base + path, options);
const post = (data) => fetchPage("/api/notify", {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data),
});

try {
  let home;
  for (let i = 0; i < 48; i++) {
    try { home = await fetchPage("/"); break; } catch { await new Promise((resolve) => setTimeout(resolve, 250)); }
  }
  assert.equal(home?.status, 200, serverLogs);
  const homeHtml = await home.text();
  assert.match(homeHtml, /A physical switch for focus\./);
  assert.match(homeHtml, /nexus-night-desk-render/);
  assert.doesNotMatch(homeHtml, /Prelaunch opens in|Claim VIP/);
  const header = homeHtml.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";
  const footer = homeHtml.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
  for (const path of ["/product", "/reserve", "/campaign", "/hardware", "/software", "/download", "/digital-distraction", "/journal"]) {
    assert.ok(header.includes('href="' + path + '"'), "Missing original header link: " + path);
  }
  for (const path of ["/#how-it-works", "/product#modes", "/hardware", "/software", "/download", "/reserve", "/campaign", "/campaign#tiers", "/press", "/research", "/digital-distraction", "/focus", "/journal", "/about", "/compare"]) {
    assert.ok(footer.includes('href="' + path + '"'), "Missing original footer link: " + path);
  }
  const reserve = await fetchPage("/reserve").then((res) => res.text());
  assert.match(reserve, /Preferred finish/);
  assert.match(reserve, /VIP reservation/);
  assert.match(homeHtml, /nexus-night-desk-render/);
  assert.match(homeHtml, /Reserve your spot/);
  assert.match(reserve, /DAY Silver/);
  assert.doesNotMatch(reserve, /buy\.stripe\.com/);
  const product = await fetchPage("/product");
  assert.equal(product.status, 200);
  const productHtml = await product.text();
  for (const mode of ["Deep Work", "Creative", "Meeting", "Break"]) assert.ok(productHtml.includes(mode));
  const support = await fetchPage("/support");
  assert.equal(support.status, 200);
  assert.match(await support.text(), /Compatibility/);
  for (const path of ["/research", "/focus", "/journal", "/compare", "/press", "/campaign", "/hardware", "/software", "/download", "/digital-distraction", "/about"]) {
    assert.equal((await fetchPage(path)).status, 200, "Detail route is unavailable: " + path);
  }
  for (const [route, expected] of [
    ["/", ["nexus-night-desk-render.webp", "nexus-day-desk-render.webp"]],
    ["/reserve", ["nexus-day-desk-render.webp"]],
    ["/product", ["nexus-day-cad.webp", "nexus-night-cad.webp", "nexus-day-desk-render.webp", "nexus-night-desk-render.webp"]],
    ["/hardware", ["pcb-cad.webp", "glow-deep-mode-macro.webp", "nexus-prototype-dock.mp4"]],
    ["/software", ["windows-modes.webp", "desk-pairing.svg", "local-settings.svg"]],
    ["/campaign", ["nexus-night-desk-render.webp", "pcb-cad.webp", "four-modes.svg"]],
    ["/research", ["cue-flow.svg"]],
    ["/press", ["day-ring-cad.webp", "night-ring-cad.webp", "day-totem-cad.webp", "night-totem-cad.webp"]],
    ["/features", ["windows-modes.webp", "top-down-dock.webp"]],
    ["/focus", ["top-down-dock.webp"]],
    ["/digital-distraction", ["cue-flow.svg"]],
  ]) {
    const response = await fetchPage(route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    for (const asset of expected) assert.ok(html.includes(asset), route + " missing " + asset);
    assert.doesNotMatch(html, /nexus-day-night-desk\.webp/, "Superseded CGI hero found on " + route);
    if (["/", "/reserve", "/product", "/campaign"].includes(route)) assert.doesNotMatch(html, /desk-angle-lit\.webp|unlit-totem-docked\.webp|nexus-prototype-dock\.mp4|ks-live-[^"]+\.gif/, "Prototype media still on " + route);
  }
  for (const filename of ["desk-angle-lit.webp", "pcb-cad.webp", "windows-modes.webp", "cue-flow.svg", "four-modes.svg", "day-totem-cad.webp"]) {
    assert.equal((await fetchPage("/images/proof/" + filename)).status, 200);
  }
  const redirect = await fetchPage("/preorder", { redirect: "manual" });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), "/reserve");
  const sitemap = await fetchPage("/sitemap.xml").then((res) => res.text());
  for (const path of ["/product", "/support", "/reserve"]) assert.ok(sitemap.includes(path));
  assert.doesNotMatch(sitemap, /\/preorder</);
  assert.equal((await post({ email: "not-an-email" })).status, 400);
  assert.equal(payloads.length, 0);
  const signup = { type: "free", email: "local-test@example.invalid", finish: "DAY Silver", source: "/reserve" };
  storageStatus = 500;
  assert.equal((await post(signup)).status, 502);
  storageStatus = 204;
  assert.equal((await post(signup)).status, 200);
  assert.equal(payloads.length, 2);
  assert.ok(payloads[1].embeds[0].fields.some((field) => field.value.includes("DAY Silver")));
  assert.equal((await post(signup)).status, 200);
  assert.equal(payloads.length, 2);
  console.log("Reservation smoke passed: 4 routes, redirect, sitemap, invalid signup, delivery failure, saved finish, and duplicate suppression.");
} finally {
  site.kill();
  sink.closeAllConnections();
  sink.close();
}
