---
name: hig-ux
description: UI/UX design principles and rules distilled from Apple's Macintosh Human Interface Guidelines (1992), with printed page cites. Use when designing, reviewing or critiquing any user interface (screens, dialogs, alerts, menus, forms, controls, icons, color, keyboard/mouse behavior, selection, undo, feedback/progress), writing UI copy (button labels, error/alert messages, help text, tooltips), planning usability tests, or when the user mentions HIG, human interface guidelines, usability heuristics, or "is this good UX".
---

# HIG UX — 1992 Macintosh Human Interface Guidelines, distilled

Source: Apple Computer, *Macintosh Human Interface Guidelines* (Addison-Wesley, 1992; 410-page PDF).
Every rule below comes from the book; `(p. N)` = printed page. Full digests, ~1,200 items, live in `references/`.

**Honesty rules for this skill**
- Cite only what the book (or `references/`) actually says. If a question isn't covered, say "the 1992 HIG doesn't address this" — don't invent a guideline.
- The book is Mac-specific and 1992-era. Items tagged `[mac-specific]` in references are historical detail (menu names, pixel specs, Balloon Help, System 7). When applying to web/mobile/modern desktop, apply the `[general]` intent and **label any translation as your interpretation**, not the book's words.

## Workflow

1. **Get context first (elicit).** If unknown, ask the user (AskUserQuestion, or the `hig_review_design` MCP tool which elicits automatically):
   - Audience: novice / intermediate / expert / mixed — the book calls knowing your audience "among the most important first steps" (p. 13).
   - Platform: desktop / web / mobile / other.
   - Focus area: principles, menus, windows, dialogs, controls, icons, color, behaviors, language, accessibility/localization, process.
   - Stage: concept / prototype / shipping (earlier → push prototyping + user observation, Ch. 3).
2. **Load the matching reference** (table below) — don't rely on memory for specifics.
3. **Evaluate.** For each finding: issue → guideline + (p. N) → severity (blocker/major/minor) → concrete fix.
4. **Resolve conflicts explicitly.** "You can't satisfy every principle all the time… decide which principle matters most in the context of the task" (p. 4).

| Need | Read |
|---|---|
| Principles, accessibility, localization, collaboration, design process, user testing | `references/01-fundamentals.md` (Ch. 1–3) |
| Menus, command naming, ellipsis, toggles, pop-ups, palettes, standard File/Edit menus, undo, keyboard shortcuts | `references/02-menus.md` (Ch. 4) |
| Windows, positioning, scrolling, zoom, panes; modeless/modal dialogs, alerts, button layout, dialog messages | `references/03-windows-dialogs.md` (Ch. 5–6) |
| Buttons, radio buttons, checkboxes, sliders, lists, text fields; icons; color | `references/04-controls-icons-color.md` (Ch. 7–9) |
| Pointer, mouse, keyboard, selection, text editing; terminology, labels, messages, docs, online help, tooltips (Balloon Help) | `references/05-behaviors-language.md` (Ch. 10–11) |
| Book's own evaluation checklist (Appendix C), glossary, bibliography | `references/06-checklist-glossary.md` |

## The 11 core principles (Ch. 1)

1. **Metaphors** — draw on real-world knowledge with concrete, familiar metaphors; a metaphor suggests use but doesn't limit implementation (pp. 4–5).
2. **Direct manipulation** — objects stay visible while acted on; effect of each operation immediately visible. Show available actions, warn of grave consequences *before* damage, say why a command can't run and what to do instead (pp. 5–6).
3. **See-and-point** — users choose from what's on screen; noun-then-verb: select object, then choose action (p. 7).
4. **Consistency** — within the product, with earlier versions, with platform standards, in metaphors, with people's expectations (p. 8).
5. **WYSIWYG** — don't hide features behind abstract commands; make every feature findable; show results of changes quickly and directly (pp. 8–9).
6. **User control** — user initiates and controls actions; don't "protect" users by limiting choices; warn about data loss but let them proceed (p. 9).
7. **Feedback and dialog** — immediate feedback; say how long operations take; explain delays and how to get out; no "crashed. ID = 13" — state the cause so users can avoid it (p. 9).
8. **Forgiveness** — actions generally reversible; always warn before irretrievable loss. Frequent alerts signal a design problem (p. 10).
9. **Perceived stability** — clear, finite set of objects and actions; **dim unavailable actions rather than removing them** (p. 11).
10. **Aesthetic integrity** — simple graphics, few elements; don't change the meaning of standard items; no arbitrary symbols; keep layouts users set until they change them (pp. 11–12).
11. **Modelessness** — avoid modes. Acceptable: long-term, spring-loaded (held key), alert modes (minimize). If modal: clear indicator near the affected object, easy in/out (pp. 12–13).

## High-value rules by area

**Process & complexity (Ch. 3)**
- Every feature adds size, slowness, complexity, doc burden, error surface; weigh cost vs. user benefit; beware feature cascade (pp. 34–35).
- 80 percent solution: design for ≥80% of users, not the 20% power users (p. 35).
- Progressive disclosure: most common choices first; "More Choices" expands the bottom of a dialog, never symmetrically (pp. 35–37).
- Preferences = settings changed infrequently; frequent choices belong in menus/modeless controls; no giant everything-dialog (p. 38).
- Don't give standard elements new behaviors — make a new element; create new elements cautiously, with users (pp. 39–40).
- Cycle: define audience → task analysis → prototype → observe users → revise → repeat (pp. 41–46). Ten-step user-observation protocol: `references/01-fundamentals.md`. Blame the design, never the participant (p. 45).

**Accessibility, localization, collaboration (Ch. 2)**
- Never convey important info by color alone or sound alone (pp. 25–26). Provide mouse *and* keyboard methods (p. 25). Avoid 10–50 Hz flicker (p. 27). Don't bypass input layers that assistive software relies on (p. 27).
- Translated text can be up to 50% longer; don't concatenate phrases into sentences; avoid colloquialisms and holiday/season imagery; handle dates flexibly; plan for right-to-left (pp. 17–22).
- Shared data: identify participants (not just "guest"); make access privileges clear and hard to grant accidentally; show who can edit and why not; reflect remote changes immediately (pp. 28–31).
- Passwords: allow letters+digits and long length, never echo in clear text, verify by double entry (p. 29).

**Menus & commands (Ch. 4)**
- Commands = verbs; attributes = adjectives; one word when possible; group logically; standard dividers (pp. 58–62).
- **Ellipsis only when the command needs more input before it runs** — not for "a window appears" or for confirmation alerts (pp. 67–70).
- Toggles: show both states as a pair, or use unambiguous verbs ("Turn Grid On/Off") — never ambiguous "Use Grid" or a lone checkmark on an action (pp. 75–78).
- Submenus only when the bar is full; attributes not commands; never more than one level (pp. 80–82).
- Pop-ups: 5–12 items (more → scrolling list); no multi-select, no commands, never hierarchical; same width open as closed or wider (pp. 83–89).
- Undo: support for content changes; name it ("Undo Typing"); "Can't Undo" dimmed; always redo what you undo; scroll to show the undone change (p. 113).
- Keyboard equivalents only for most-frequent commands; never reuse reserved shortcuts (p. 129).
- Save-changes alert: buttons **Save / Don't Save / Cancel**, include app and document name, keep destructive button apart from safe ones (pp. 102–103, 201–202).

**Windows (Ch. 5)**
- One window per document; for multiple views use split panes or utility windows (p. 132).
- Restore window size/position/selection exactly as the user left them; check it fits current screens (pp. 140, 146–148, 170).
- Click into an inactive window activates only — doesn't change selection (p. 140).
- Never let a window be moved where it can't be recovered (p. 155).
- Auto-scroll only when needed (show new selection, typing at edge, drag-select, before operating on off-screen selection) (pp. 166–167); page scroll keeps one unit of overlap (p. 164).

**Dialogs & alerts (Ch. 6)**
- Prefer modeless; modal only when info is needed before continuing or for short, infrequent tasks; never more than two modal dialogs stacked; avoid "tunneling" dialogs (pp. 178, 189–193).
- Modeless: close box, no dismiss buttons; changes appear to take effect immediately (pp. 180–182). Movable modal: buttons only, no close box (p. 186).
- Alert = icon + text + buttons only. Note (info), Caution (possible irretrievable loss), Stop (impossible action) (pp. 193–196).
- Action button lower-right, Cancel to its left; default = most likely action, unless dangerous (pp. 196, 206).
- Messages: plain, nontechnical, nonthreatening; how to fix the problem; name the document/app (pp. 176, 199).

**Controls (Ch. 7)**
- Default button = most likely *safe* action; Return/Enter triggers it; **no default if the likely action is destructive** (p. 206).
- Button names: verbs, ≤3 words, title case; ellipsis if it opens another dialog requiring input (pp. 206–207).
- Cancel = "undo and dismiss, no side effects"; Stop = halt, may leave partial results; Done = accept all changes; confirmation buttons name the result ("Revert", not "OK") (pp. 208–209). Apply buttons not recommended (p. 209).
- Radio buttons: 2–~7, never trigger actions, never dynamic (p. 210). Checkboxes: label must imply a clear opposite state, else use radio buttons (p. 212).
- Sliders: label range and direction; don't use a scroll bar as a slider (pp. 214–215). Truncate long names in the middle (p. 221).

**Icons (Ch. 8)** — pair icons with text labels (p. 228); no text inside icons, no in-jokes/cute humor (p. 230); don't redesign standard shapes (folder, document) (p. 233); represent objects (nouns) more easily than actions (p. 237); small sizes keep the same elements (p. 244).

**Color (Ch. 9)** — color enhances meaning, user ultimately controls it (p. 258); never the only cue (p. 263); fewest colors possible; neutral gray backgrounds; avoid light blue for text/thin lines; blue suits unobtrusive grid lines (pp. 264–265); for color-coding give users 4–7 distinct colors (p. 265); offer presets for novices plus custom mixing for experts, not raw HSB numbers (pp. 261–262).

**Behaviors (Ch. 10)**
- Pointer shape changes only to convey information (p. 270). Press = intent, release = completes (p. 271).
- Double-click never the only way; keyboard never the only way, and never keyboard-only with no mouse path (pp. 272, 275, 282).
- Escape must never discard extensive work; confirm Escape during long operations (p. 278).
- If an action can't complete, give feedback (beep/flash, then explanatory alert) (p. 284).
- Selecting never alters the object or commits the user; always show selection immediately (p. 286).

**Language (Ch. 11)**
- Have a skilled writer own on-screen language (p. 306). Use users' terms, no jargon (p. 307); "click", not "click on"; "document", not "file" (p. 308).
- Alert messages: **what went wrong, why, and what the user can do — in the user's vocabulary**; descriptive, not evaluative (pp. 310–311).
- Help: in the working context, not a separate mode; multiple levels for novice vs. expert; answer real user questions; keep help simple (pp. 314–316).
- Tooltip-style help (Balloon Help): short, active voice, say what the item does, one way to use it, separate text for disabled states explaining why (pp. 317–322).
- Documentation can't fix a hard-to-use interface (p. 314).

## Output template for reviews

```
## Context
audience / platform / focus / stage

## Findings (most severe first)
1. [blocker|major|minor] <issue>
   Guideline: <rule> (p. N)   [general | mac-specific → applied intent: ...]
   Fix: <concrete change>

## What already follows the guidelines
## Checklist items not verifiable from what was provided
```

## MCP companion (optional)

If the `hig-1992` MCP server is connected, prefer its tools for lookups: `hig_search`, `hig_get_section`, `hig_checklist`, `hig_review_design` (elicits audience/platform/focus/stage from the user), prompts `hig_review` and `hig_alert_message`.
