// Smoke test: spawn server over stdio, exercise every tool/prompt/resource,
// and answer the elicitation request like a user would.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ElicitRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import assert from "node:assert/strict";

const client = new Client({ name: "hig-test", version: "0.0.0" }, { capabilities: { elicitation: { form: {} } } });
let elicited = null;
client.setRequestHandler(ElicitRequestSchema, async (req) => {
  elicited = req.params;
  return { action: "accept", content: { audience: "novice", platform: "web app", focus: "dialogs", stage: "prototype", include_mac_specific: false } };
});

await client.connect(new StdioClientTransport({ command: process.execPath, args: ["server.mjs"], cwd: new URL(".", import.meta.url).pathname }));

const t = await client.listTools();
console.log("tools:", t.tools.map((x) => x.name).join(", "));

const call = async (name, args) => {
  const r = await client.callTool({ name, arguments: args });
  const s = r.content[0].text;
  console.log(`\n=== ${name} ${JSON.stringify(args).slice(0, 80)}\n${s.slice(0, 700)}${s.length > 700 ? `\n…(${s.length} chars)` : ""}`);
  return s;
};

const topics = await call("hig_list_topics", {});
assert.match(topics, /Total items: \d+/);
const s = await call("hig_search", { query: "default button destructive", limit: 5 });
assert.doesNotMatch(s, /No guideline items/);
await call("hig_get_section", { chapter: "Dialog", section: "Alert" });
const cl = await call("hig_checklist", { area: "menus" });
assert.match(cl, /- \[ \]/);
const rv = await call("hig_review_design", { design: "Web settings page with a modal 'Delete account' dialog whose default (Enter) button is 'OK'. Error text: 'Error 42'." });
assert.ok(elicited, "elicitation was requested");
assert.match(rv, /audience=novice/);
assert.match(rv, /focus=dialogs/);

const p = await client.getPrompt({ name: "hig_alert_message", arguments: { situation: "unsaved changes when closing a document" } });
console.log("\n=== prompt hig_alert_message\n" + p.messages[0].content.text.slice(0, 500));
const res = await client.listResources();
console.log("\nresources:", res.resources.map((r) => r.uri).join(", "));

// Client without elicitation -> defaults path
const c2 = new Client({ name: "hig-test-noelicit", version: "0.0.0" });
await c2.connect(new StdioClientTransport({ command: process.execPath, args: ["server.mjs"], cwd: new URL(".", import.meta.url).pathname }));
const r2 = await c2.callTool({ name: "hig_review_design", arguments: { design: "Toolbar with unlabeled icons" } });
assert.match(r2.content[0].text, /client does not support elicitation/);
console.log("\nno-elicitation fallback OK");

await client.close();
await c2.close();
console.log("\nALL OK");
