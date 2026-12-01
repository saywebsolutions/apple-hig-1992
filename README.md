# HIG UX: 1992 Macintosh Human Interface Guidelines as a skill + MCP server

Source: `Apple_HIGuidelines-1992.pdf` (Apple Computer, *Macintosh Human Interface Guidelines*, Addison-Wesley 1992, 410 pages).

The whole book was read: Preface, Chapters 1–11, and Appendixes A–C plus the Glossary. Only the index was skipped. It was distilled into tagged items, each with its printed page cite:

| Digest | Book coverage | Items |
|---|---|---|
| `01-fundamentals.md` | Preface, Ch 1 Principles, Ch 2 General Design Considerations, Ch 3 Development Process | 232 |
| `02-menus.md` | Ch 4 Menus (incl. reserved keyboard-equivalent tables) | 295 |
| `03-windows-dialogs.md` | Ch 5 Windows, Ch 6 Dialog Boxes | 245 |
| `04-controls-icons-color.md` | Ch 7 Controls, Ch 8 Icons, Ch 9 Color | 181 |
| `05-behaviors-language.md` | Ch 10 Behaviors, Ch 11 Language (incl. Balloon Help) | 243 |
| `06-checklist-glossary.md` | App. C Checklist (all 163 items), App. A Resources, App. B Bibliography (144), Glossary (203 terms) | 163 checklist |

Item tags: `PRINCIPLE`, `DO`, `DON'T`, `PROCESS`, `FACT`, plus `[general]` (transferable) or `[mac-specific]` (1992 Mac detail). Each digest ends with a coverage log of every heading it read.

Known source quirks, kept as printed and flagged in the digests:
- p. 197: the dialog spacing letters A/B can't be mapped to the figure.
- p. 200: "can see other desktop entities" probably means *can't*.
- Ch 4: Clear is said to be in the "File menu".
- Bibliography: the overview/seminal/expert markers didn't survive extraction.

## 1. Skill: `skill/hig-ux/`

- `SKILL.md` covers when to trigger, the context to collect (audience, platform, focus, stage), the 11 core principles, the high-value rules for each area with page cites, and a review output template.
- `references/` holds the six full digests, which load on demand.

Install it (already symlinked on this machine):
```bash
ln -s "$PWD/skill/hig-ux" ~/.claude/skills/hig-ux
```

## 2. MCP server: `mcp/`

`@modelcontextprotocol/sdk`, stdio transport. `run.sh` picks the Node version from `.nvmrc` via nvm.

| Kind | Name | What it does |
|---|---|---|
| tool | `hig_list_topics` | Lists chapters and sections, with item counts |
| tool | `hig_search` | Keyword search over all 1,359 items. Filters: scope (general/mac-specific), type, chapter |
| tool | `hig_get_section` | Returns the full digest text for a chapter or section |
| tool | `hig_checklist` | Returns the Appendix C checklist, filtered by focus area |
| tool | `hig_review_design` | Builds a review brief. **Elicitation**: asks the user for audience, platform, focus, stage and mac-specific inclusion when they aren't passed. Falls back to defaults if the client lacks elicitation |
| prompt | `hig_review` | Guided review workflow for a target |
| prompt | `hig_alert_message` | Drafts an alert with the relevant language and alert rules |
| resource | `hig://digest/<file>`, `hig://checklist` | Raw digests |

```bash
cd mcp && npm install && npm test          # spawns the server, exercises every tool, answers elicitation
claude mcp add --scope user hig-1992 -- /abs/path/mcp/run.sh
```
The data dir defaults to `mcp/data/` (a copy of `skill/hig-ux/references/`). Override it with `HIG_DATA_DIR`.
