#!/usr/bin/env node
// MCP server: distilled Macintosh Human Interface Guidelines (Apple, 1992).
// Tools: hig_list_topics, hig_search, hig_get_section, hig_checklist, hig_review_design (elicitation)
// Resources: hig://digest/<file>, hig://checklist
// Prompts: hig_review, hig_alert_message
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { loadDigests, listChapters, getSection, search, fmt } from "./lib.mjs";

const { docs, items } = loadDigests();
const chapters = listChapters(docs);

const SOURCE_NOTE =
  "Source: Apple Computer, *Macintosh Human Interface Guidelines* (Addison-Wesley, 1992). " +
  "Items are distilled from the book with printed page cites (p. N). [mac-specific] items describe 1992 Macintosh details; " +
  "[general] items are transferable principles.";

// Focus areas -> chapter-title substrings + search seeds used to pull relevant rules.
const AREAS = {
  principles: { label: "Core design principles", chapters: ["Human Interface Principles"], seeds: [] },
  process: { label: "Design process & user testing", chapters: ["Development Process"], seeds: ["prototype observe users audience tasks"] },
  global: { label: "Accessibility, localization, collaboration", chapters: ["General Design Considerations"], seeds: [] },
  menus: { label: "Menus & commands", chapters: ["Menus"], seeds: [] },
  windows: { label: "Windows, scrolling, panes", chapters: ["Windows"], seeds: [] },
  dialogs: { label: "Dialogs & alerts", chapters: ["Dialog Boxes"], seeds: [] },
  controls: { label: "Controls (buttons, checkboxes, fields, lists)", chapters: ["Controls"], seeds: [] },
  icons: { label: "Icons & visual symbols", chapters: ["Icons"], seeds: [] },
  color: { label: "Color", chapters: ["Color"], seeds: [] },
  behaviors: { label: "Selection, editing, drag & drop, feedback", chapters: ["Behaviors"], seeds: [] },
  language: { label: "UI writing, terminology, help", chapters: ["Language"], seeds: [] },
};
const AREA_KEYS = Object.keys(AREAS);

const AUDIENCE_SEEDS = {
  novice: "novice beginning users learn progressive disclosure simple defaults",
  expert: "experienced expert users keyboard equivalents shortcuts power",
  mixed: "novice experienced users progressive disclosure preferences",
  intermediate: "users learn keyboard equivalents preferences",
};

function itemsForArea(areaKey, scope) {
  const a = AREAS[areaKey];
  return items.filter(
    (it) =>
      it.kind === "rule" &&
      (scope === "all" || it.scope === scope) &&
      a.chapters.some((c) => it.chapter.toLowerCase().includes(c.toLowerCase())),
  );
}

// Area -> Appendix C checklist section headings (as printed in the book).
const CHECKLIST_SECTIONS = {
  principles: ["General Considerations", "Graphic Design"],
  process: ["General Considerations", "Documentation"],
  global: ["General Considerations"],
  menus: ["Menus", "Pop-Up Menus", "Palettes and Tear-Off Menus", "Keyboard Equivalents"],
  windows: ["Windows", "Scrolling"],
  dialogs: ["Dialog Boxes", "Alert Boxes"],
  controls: ["Dialog Boxes", "Pop-Up Menus"],
  icons: ["Icons", "Graphic Design"],
  color: ["Color"],
  behaviors: ["Mouse Standards", "Text", "Keyboard Equivalents"],
  language: ["Balloon Help", "Documentation", "Alert Boxes"],
};

function checklistForArea(areaKey, scope) {
  const all = items.filter((it) => it.kind === "checklist" && (scope === "all" || it.scope === scope));
  if (!areaKey || areaKey === "all") return all;
  const secs = CHECKLIST_SECTIONS[areaKey].map((x) => x.toLowerCase());
  return all.filter((it) => secs.includes(it.section.toLowerCase()));
}

const text = (t) => ({ content: [{ type: "text", text: t }] });

const server = new McpServer(
  { name: "hig-1992", version: "1.0.0" },
  { instructions: "Distilled 1992 Apple Macintosh Human Interface Guidelines. Use hig_search for specific questions, hig_review_design for a guided review of a UI (it may ask the user for context), hig_checklist for the book's own evaluation checklist. Always cite page numbers from results; never attribute claims to the book that results do not contain." },
);

server.registerTool(
  "hig_list_topics",
  {
    title: "List HIG topics",
    description: "List chapters and section headings available in the distilled 1992 Macintosh Human Interface Guidelines, plus item counts.",
    inputSchema: {},
    annotations: { readOnlyHint: true },
  },
  async () => {
    const lines = chapters.map((c) => `## ${c.title}\n${c.sections.map((s) => `- ${s}`).join("\n")}`);
    const counts = `Total items: ${items.length} (rules: ${items.filter((i) => i.kind === "rule").length}, checklist: ${items.filter((i) => i.kind === "checklist").length}). Focus areas for hig_review_design: ${AREA_KEYS.join(", ")}.`;
    return text(`${SOURCE_NOTE}\n\n${counts}\n\n${lines.join("\n\n")}`);
  },
);

server.registerTool(
  "hig_search",
  {
    title: "Search HIG guidelines",
    description: "Keyword search over distilled guideline bullets (principles, do/don't rules, process steps, facts, checklist items). Each result carries its book page cite.",
    inputSchema: {
      query: z.string().describe("Keywords, e.g. 'destructive default button', 'ellipsis menu', 'progress feedback'"),
      scope: z.enum(["general", "mac-specific", "all"]).default("all").describe("general = transferable guidance; mac-specific = 1992 Mac details"),
      types: z.array(z.enum(["PRINCIPLE", "DO", "DON'T", "PROCESS", "FACT", "CHECK"])).optional(),
      chapter: z.string().optional().describe("Restrict to chapter title substring, e.g. 'Dialog'"),
      limit: z.number().int().min(1).max(100).default(20),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ query, scope, types, chapter, limit }) => {
    const res = search(items, query, { scope, types, chapter, limit });
    if (!res.length) return text(`No guideline items matched "${query}". Try broader keywords or hig_list_topics.`);
    return text(`${res.length} result(s) for "${query}":\n\n${res.map(fmt).join("\n")}`);
  },
);

server.registerTool(
  "hig_get_section",
  {
    title: "Get HIG chapter/section",
    description: "Return the full distilled text of a chapter (and optionally one section). Match is case-insensitive substring on headings, e.g. chapter='Dialog', section='Alert'.",
    inputSchema: {
      chapter: z.string(),
      section: z.string().optional(),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ chapter, section }) => {
    const body = getSection(docs, chapter, section);
    if (!body) return text(`No match for chapter="${chapter}"${section ? ` section="${section}"` : ""}. Use hig_list_topics to see headings.`);
    return text(body);
  },
);

server.registerTool(
  "hig_checklist",
  {
    title: "HIG evaluation checklist",
    description: "Return the book's own Appendix C evaluation checklist, optionally narrowed to one focus area.",
    inputSchema: {
      area: z.enum(["all", ...AREA_KEYS]).default("all"),
      scope: z.enum(["general", "mac-specific", "all"]).default("all"),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ area, scope }) => {
    const list = checklistForArea(area, scope);
    let cur = "";
    const out = [];
    for (const it of list) {
      if (it.section !== cur) { cur = it.section; out.push(`\n### ${cur || "Checklist"}`); }
      out.push(`- [ ]${it.scope === "mac-specific" ? " [mac-specific]" : ""} ${it.text}`);
    }
    return text(`Appendix C checklist (${list.length} items, area=${area}, scope=${scope}):\n${out.join("\n")}`);
  },
);

// ---- Guided review with elicitation ----------------------------------------
const reviewSchema = {
  type: "object",
  properties: {
    audience: {
      type: "string",
      title: "Primary audience",
      description: "Who mostly uses this interface?",
      enum: ["novice", "intermediate", "expert", "mixed"],
    },
    platform: {
      type: "string",
      title: "Platform",
      enum: ["desktop app", "web app", "mobile app", "other"],
    },
    focus: {
      type: "string",
      title: "Focus area",
      description: "Which part of the guidelines to review against",
      enum: ["all", ...AREA_KEYS],
    },
    stage: {
      type: "string",
      title: "Design stage",
      enum: ["concept", "prototype", "shipping"],
    },
    include_mac_specific: {
      type: "boolean",
      title: "Include 1992 Mac-specific details",
      description: "Off = only transferable [general] guidance",
      default: false,
    },
  },
  required: ["audience", "focus"],
};

async function elicitContext(missing) {
  const caps = server.server.getClientCapabilities();
  if (!caps?.elicitation) return { ok: false, reason: "client does not support elicitation" };
  const props = Object.fromEntries(Object.entries(reviewSchema.properties).filter(([k]) => missing.includes(k)));
  try {
    const r = await server.server.elicitInput({
      mode: "form",
      message: "A few details so the review uses the right guidelines (1992 Macintosh HIG):",
      requestedSchema: { type: "object", properties: props, required: reviewSchema.required.filter((k) => missing.includes(k)) },
    });
    if (r.action !== "accept") return { ok: false, reason: `user ${r.action}ed` };
    return { ok: true, content: r.content || {} };
  } catch (e) {
    return { ok: false, reason: String(e?.message || e) };
  }
}

server.registerTool(
  "hig_review_design",
  {
    title: "Guided HIG design review",
    description:
      "Build a review brief for a UI (screen, flow, dialog, menu, copy) against the 1992 Macintosh HIG. Missing context (audience, focus area, platform, stage) is requested from the user via elicitation when the client supports it; otherwise defaults are used. Returns the relevant principles, rules and checklist items with page cites for you to evaluate the design against.",
    inputSchema: {
      design: z.string().describe("Description of the UI under review: screens, controls, labels, flows, copy, or code summary"),
      audience: z.enum(["novice", "intermediate", "expert", "mixed"]).optional(),
      platform: z.enum(["desktop app", "web app", "mobile app", "other"]).optional(),
      focus: z.enum(["all", ...AREA_KEYS]).optional(),
      stage: z.enum(["concept", "prototype", "shipping"]).optional(),
      include_mac_specific: z.boolean().optional(),
    },
    annotations: { readOnlyHint: true },
  },
  async (args) => {
    const ctx = { ...args };
    const missing = ["audience", "platform", "focus", "stage", "include_mac_specific"].filter((k) => ctx[k] === undefined);
    let elicitNote = "";
    if (missing.length) {
      const r = await elicitContext(missing);
      if (r.ok) Object.assign(ctx, r.content);
      else elicitNote = `(Context not elicited: ${r.reason}; defaults used.)`;
    }
    ctx.audience ??= "mixed";
    ctx.platform ??= "other";
    ctx.focus ??= "all";
    ctx.stage ??= "prototype";
    ctx.include_mac_specific ??= false;
    const scope = ctx.include_mac_specific ? "all" : "general";

    const principles = items.filter(
      (it) => it.type === "PRINCIPLE" && /Human Interface Principles/i.test(it.chapter) && (scope === "all" || it.scope === scope),
    );
    const areas = ctx.focus === "all" ? AREA_KEYS.filter((k) => k !== "principles") : [ctx.focus];
    const perAreaCap = ctx.focus === "all" ? 6 : 20;

    const parts = [];
    parts.push(`# HIG review brief\n${SOURCE_NOTE}\n${elicitNote}`);
    parts.push(`**Context:** audience=${ctx.audience}, platform=${ctx.platform}, focus=${ctx.focus}, stage=${ctx.stage}, mac-specific=${ctx.include_mac_specific}`);
    parts.push(`**Design under review:**\n${args.design}`);
    parts.push(`## Core principles (Ch. 1)\n${principles.map(fmt).join("\n") || "_none parsed_"}`);

    for (const k of areas) {
      const pool = itemsForArea(k, scope).filter((it) => it.type === "DO" || it.type === "DON'T" || it.type === "PRINCIPLE");
      // most relevant to the described design first, then the rest in book order
      const rel = search(pool, args.design, { scope: "all", limit: perAreaCap });
      const seen = new Set(rel.map((r) => r.id));
      const rules = [...rel, ...pool.filter((r) => !seen.has(r.id))].slice(0, perAreaCap);
      if (rules.length) {
        const more = pool.length - rules.length;
        parts.push(`## ${AREAS[k].label}\n${rules.map(fmt).join("\n")}${more > 0 ? `\n_${more} more rules: use hig_search or hig_get_section._` : ""}`);
      }
    }

    const aud = search(items.filter((i) => i.kind === "rule"), AUDIENCE_SEEDS[ctx.audience], { scope, limit: 8 });
    if (aud.length) parts.push(`## Audience-relevant guidance (${ctx.audience})\n${aud.map(fmt).join("\n")}`);

    if (ctx.stage !== "shipping") {
      const proc = items.filter((i) => /Development Process/i.test(i.chapter) && i.type === "PROCESS");
      if (proc.length) parts.push(`## Process guidance for ${ctx.stage} stage (Ch. 3)\n${proc.slice(0, 8).map(fmt).join("\n")}`);
    }

    const cl = checklistForArea(ctx.focus === "all" ? "all" : ctx.focus, scope);
    if (cl.length) parts.push(`## Book checklist items (Appendix C)\n${cl.slice(0, ctx.focus === "all" ? 20 : 30).map(fmt).join("\n")}`);

    parts.push(
      `## How to use this brief\nEvaluate the design against each item above. For every finding give: the issue, the guideline it violates with its page cite, severity (blocker/major/minor), and a concrete fix. ` +
        `Only cite guidance that appears above or in hig_search results. Where a [mac-specific] rule doesn't apply to ${ctx.platform}, apply its underlying [general] intent and say so explicitly.`,
    );
    return text(parts.join("\n\n"));
  },
);

// ---- Resources --------------------------------------------------------------
for (const d of docs) {
  server.registerResource(
    `digest-${d.file.replace(/\.md$/, "")}`,
    `hig://digest/${d.file}`,
    { title: d.file, description: "Distilled HIG chapter digest", mimeType: "text/markdown" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "text/markdown", text: d.text }] }),
  );
}
server.registerResource(
  "checklist",
  "hig://checklist",
  { title: "Appendix C checklist", description: "The book's evaluation checklist", mimeType: "text/markdown" },
  async (uri) => ({
    contents: [{ uri: uri.href, mimeType: "text/markdown", text: items.filter((i) => i.kind === "checklist").map(fmt).join("\n") }],
  }),
);

// ---- Prompts ----------------------------------------------------------------
server.registerPrompt(
  "hig_review",
  {
    title: "Review a UI against the 1992 Mac HIG",
    description: "Start a structured HIG review of a screen, flow, or component.",
    argsSchema: { target: z.string().describe("What to review (file path, screen name, or description)") },
  },
  ({ target }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text:
            `Review "${target}" against the 1992 Macintosh Human Interface Guidelines.\n` +
            `1. Inspect the target and summarize its UI (controls, labels, flows, feedback, error handling).\n` +
            `2. Call hig_review_design with that summary (let it ask me for context).\n` +
            `3. Use hig_search for any specific element not covered.\n` +
            `4. Report findings grouped by severity: issue → guideline (page cite) → fix. Separate transferable principles from 1992-Mac-specific details. Do not cite anything the tools did not return.`,
        },
      },
    ],
  }),
);

server.registerPrompt(
  "hig_alert_message",
  {
    title: "Write an alert/error message per HIG",
    description: "Draft alert or error copy following the HIG's Language and Dialog Box guidance.",
    argsSchema: { situation: z.string().describe("What happened / what the alert must communicate") },
  },
  ({ situation }) => {
    const rules = [
      ...search(items, "alert message", { scope: "all", limit: 25 }),
      ...search(items, "button names", { scope: "general", limit: 10 }),
    ];
    const seen = new Set();
    const uniq = rules.filter((r) => (seen.has(r.id) ? false : seen.add(r.id)));
    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text:
              `Draft an alert for this situation: ${situation}\n\nFollow these guidelines from the 1992 Macintosh HIG:\n${uniq.map(fmt).join("\n")}\n\n` +
              `Give: alert type, message text, button labels (default marked), and one line per guideline showing how the draft satisfies it.`,
          },
        },
      ],
    };
  },
);

await server.connect(new StdioServerTransport());
