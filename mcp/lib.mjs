// Parsing + search over the distilled guideline digests in ./data/*.md
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const DATA_DIR =
  process.env.HIG_DATA_DIR || join(dirname(fileURLToPath(import.meta.url)), "data");

// Bullet forms produced by the digests:
//   - **DO** [general] text (p. 39)
//   - [ ] [general] checklist item (p. 352)
const RULE_RE = /^\s*-\s+\*\*(PRINCIPLE|DO|DON'T|PROCESS|FACT)\*\*\s*(?:\[(general|mac-specific)\])?\s*(.*)$/;
const CHECK_RE = /^\s*-\s+\[ \]\s*(.*)$/;
const TAG_RE = /\s*\[(general|mac-specific)\]\s*/;
const PAGE_RE = /\(pp?\.\s*([0-9ivxlc?]+(?:\s*(?:[-–,]|and)\s*(?:pp?\.\s*)?[0-9ivxlc]+)*)\)\s*\.?\s*$/i;

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function loadDigests(dir = DATA_DIR) {
  const files = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  const docs = [];
  const items = [];
  for (const file of files) {
    const text = readFileSync(join(dir, file), "utf8");
    docs.push({ file, text });
    let chapter = "";
    let section = "";
    let last = null;
    for (const line of text.split("\n")) {
      if (line.startsWith("## ")) {
        chapter = line.slice(3).trim();
        section = "";
        last = null;
        continue;
      }
      if (line.startsWith("### ") || line.startsWith("#### ")) {
        section = line.replace(/^#+\s*/, "").trim();
        last = null;
        continue;
      }
      if (/coverage log/i.test(chapter)) continue;
      let m = line.match(RULE_RE);
      let item = null;
      if (m) {
        item = { kind: "rule", type: m[1], scope: m[2] || "general", text: m[3].trim() };
      } else if ((m = line.match(CHECK_RE))) {
        const tag = m[1].match(TAG_RE);
        item = { kind: "checklist", type: "CHECK", scope: tag ? tag[1] : "general", text: m[1].replace(TAG_RE, " ").replace(/\s+/g, " ").trim() };
      } else if (last && /^\s{2,}\S/.test(line) && !/^\s*-\s/.test(line)) {
        // wrapped continuation line
        last.text += " " + line.trim();
        const pm = last.text.match(PAGE_RE);
        if (pm) last.page = pm[1];
        continue;
      } else if (last && /^\s{2,}-\s/.test(line)) {
        // nested sub-bullet (e.g. numbered steps) -> append to parent
        last.text += "\n  " + line.trim();
        continue;
      }
      if (item) {
        const pm = item.text.match(PAGE_RE);
        item.page = pm ? pm[1] : "?";
        item.chapter = chapter;
        item.section = section;
        item.file = file;
        item.id = `${slug(chapter).slice(0, 24)}/${items.length}`;
        items.push(item);
        last = item;
      } else if (line.trim() && !/^\s/.test(line)) {
        last = null;
      }
    }
  }
  return { docs, items };
}

export function listChapters(docs) {
  const out = [];
  for (const d of docs) {
    let ch = null;
    for (const line of d.text.split("\n")) {
      if (line.startsWith("## ")) {
        if (/coverage log/i.test(line)) { ch = null; continue; }
        ch = { title: line.slice(3).trim(), file: d.file, sections: [] };
        out.push(ch);
      } else if (line.startsWith("### ") && ch) {
        ch.sections.push(line.slice(4).trim());
      }
    }
  }
  return out;
}

// Return the markdown body of a chapter (## heading) or section (### heading),
// matched case-insensitively by substring.
export function getSection(docs, chapterQuery, sectionQuery) {
  const cq = chapterQuery.toLowerCase();
  for (const d of docs) {
    const lines = d.text.split("\n");
    let start = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("## ") && lines[i].toLowerCase().includes(cq) && !/coverage log/i.test(lines[i])) {
        start = i;
        break;
      }
    }
    if (start < 0) continue;
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++) {
      if (lines[i].startsWith("## ")) { end = i; break; }
    }
    const chunk = lines.slice(start, end);
    if (!sectionQuery) return chunk.join("\n");
    const sq = sectionQuery.toLowerCase();
    let s = -1;
    for (let i = 0; i < chunk.length; i++) {
      if (/^###\s/.test(chunk[i]) && chunk[i].toLowerCase().includes(sq)) { s = i; break; }
    }
    if (s < 0) return null;
    let e = chunk.length;
    for (let i = s + 1; i < chunk.length; i++) {
      if (/^###\s/.test(chunk[i])) { e = i; break; }
    }
    return [chunk[0], ...chunk.slice(s, e)].join("\n");
  }
  return null;
}

const STOP = new Set("a an the and or of to in for on with is are be it that this as by at from use your you should not do don't".split(" "));

function tokens(s) {
  return s.toLowerCase().split(/[^a-z0-9']+/).filter((t) => t.length > 1 && !STOP.has(t));
}

export function search(items, query, { scope = "general", types, kind, chapter, limit = 25 } = {}) {
  const q = tokens(query);
  if (!q.length) return [];
  const scored = [];
  for (const it of items) {
    if (scope !== "all" && it.scope !== scope) continue;
    if (types && types.length && !types.includes(it.type)) continue;
    if (kind && it.kind !== kind) continue;
    if (chapter && !it.chapter.toLowerCase().includes(chapter.toLowerCase())) continue;
    const body = it.text.toLowerCase();
    const ctx = (it.chapter + " " + it.section).toLowerCase();
    let score = 0;
    let hits = 0;
    for (const t of q) {
      const inBody = body.includes(t);
      const inCtx = ctx.includes(t);
      if (inBody || inCtx) hits++;
      if (inBody) score += 2;
      if (inCtx) score += 3;
    }
    if (!hits) continue;
    score *= hits / q.length; // favour items matching more distinct terms
    if (body.includes(query.toLowerCase())) score += 5;
    if (it.type === "PRINCIPLE") score += 0.5;
    scored.push({ it, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.it);
}

export function fmt(it) {
  const tag = it.kind === "checklist" ? "[ ]" : `**${it.type}**`;
  const scope = it.scope === "mac-specific" ? " [mac-specific]" : "";
  return `- ${tag}${scope} ${it.text}  — _${it.chapter}${it.section ? " › " + it.section : ""}_`;
}
