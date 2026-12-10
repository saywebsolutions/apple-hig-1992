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

## Used by

[sws-ui](https://github.com/saywebsolutions/sws-ui) ([live reference](https://saywebsolutions.github.io/sws-ui/)): a small, plain-CSS design system with Bootstrap 3 class names. Every design decision in it cites a page from this digest, listed in its [HIG.md](https://github.com/saywebsolutions/sws-ui/blob/main/HIG.md). It shows what the guidelines look like applied to the web: dimmed unavailable controls, an alert shape for each kind, modals placed one-fifth of the way down, and no default button on destructive actions.

## 3. Try it with another agent

Paste this prompt into a Claude Code session on another machine:

```text
Set up and try out the "HIG UX" Claude skill and MCP server from
https://github.com/saywebsolutions/apple-hig-1992 on this machine. They are built from Apple's 1992
Macintosh Human Interface Guidelines, and every rule carries the book's page number.

1. Clone the repo:
   git clone https://github.com/saywebsolutions/apple-hig-1992.git ~/repos/apple-hig-1992
   cd ~/repos/apple-hig-1992
   Read README.md and skill/hig-ux/SKILL.md first.

2. Install and test the MCP server:
   cd mcp
   If nvm is installed: nvm install && nvm use   (reads .nvmrc)
   Otherwise you need Node 18 or newer.
   npm install
   npm test
   The test starts the server, calls every tool, prompt and resource, and answers the
   elicitation form. It must end with "ALL OK". If it doesn't, stop and report the exact output.

3. Register the server with Claude Code (user scope):
   With nvm:    claude mcp add --scope user hig-1992 -- "$PWD/run.sh"
   Without nvm: claude mcp add --scope user hig-1992 -- "$(which node)" "$PWD/server.mjs"
   Check it with: claude mcp list   (hig-1992 should show "Connected")

4. Install the skill:
   ln -s ~/repos/apple-hig-1992/skill/hig-ux ~/.claude/skills/hig-ux

5. Tell me to restart Claude Code. Once I have, try each of these and show me the results:
   a. hig_search query "default button destructive". Expect the p. 206 rules.
   b. hig_checklist area "dialogs".
   c. hig_review_design with design: "Web settings page with a modal 'Delete account' dialog
      whose default (Enter) button is 'OK'; error text reads 'Error 42'". Don't pass audience
      or focus. It should ask me for them (elicitation). Then write a findings list with
      severity, guideline, page and fix.
   d. The hig_alert_message prompt with situation "unsaved changes when closing a document".
   e. Without the MCP tools, ask a UX question such as "how should I label the buttons on a
      confirm-delete dialog?" and check that the hig-ux skill triggers and cites pages.

Rules:
- Cite only what the tools or the reference files return. Never invent a guideline or a page number.
- Items tagged [mac-specific] are 1992 Mac details. Apply their general intent and label that as
  your interpretation.
- Report any step that fails, quoting the exact error. Don't work around it silently.

To uninstall: claude mcp remove hig-1992 --scope user && rm ~/.claude/skills/hig-ux
```
