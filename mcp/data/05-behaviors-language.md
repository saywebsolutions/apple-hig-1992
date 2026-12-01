# Macintosh Human Interface Guidelines (1992) — Ch 10 Behaviors & Ch 11 Language (distilled)

> Note: this chunk begins at the start of Ch 10 (p. 268); no Ch 9 Color text is present in it.

## Chapter 10 — Behaviors

- **FACT** [general] Chapter covers the aspects of the interface essential to its "feel": interaction between user and computer, how the computer should respond; mouse and pointer, keyboard, behavior of object types (text, graphics, arrays), selection behavior and keyboard navigation through lists. (p. 268)

### The Pointing Device

- **FACT** [general] In the Macintosh interface the pointing device (not the keyboard) is central to user input; it makes direct manipulation possible — the user grabs (or seems to grab) an object, then indicates what is to be done with it. (p. 268)
- **FACT** [mac-specific] Standard pointing device is the mouse (single button); trackballs and stylus pens perform the same functions. The on-screen pointer follows the mouse and can assume different shapes according to context. (p. 268–269)
- **FACT** [general] Simply moving the mouse just moves the pointer; most actions occur only when the user positions the pointer over an object, then presses and releases the button. (p. 269)
- **FACT** [general] Command-line interfaces use a cursor (moved by arrow/cursor keys) for where the next typed character appears; no pointer is needed there because there is nothing else to point at. With many graphic objects unrelated to the text insertion point, a pointer is necessary. (p. 269)
- **FACT** [general] The *insertion point* marks where the next typed characters appear; in text, the pointer shows where the insertion point will move if the user clicks there. Pointer and insertion point are distinct. (p. 269)
- **FACT** [general] *Hot spot* = the portion of the pointer that must be over a screen object for clicks to affect it; *hot zone* = the area of a screen object the hot spot must be within for clicks to have an effect. (p. 270)
- **DO** [general] Make the hot spot intuitive — e.g., the tip of an arrow or the center of a crosshair. (p. 270)
- **PRINCIPLE** [general] The pointer should change shape only to provide information to the user, never randomly. (p. 270)
- **DO** [general] Pointer shape may change to give feedback on the range of activities that make sense in a screen area or current mode; when the result of mouse actions depends on the item under the pointer, shape may vary by object; with modes, the pointer could differ in each mode. You can create additional pointers for other contexts. (p. 270)
- **FACT** [mac-specific] Example: in text the pointer is an I-beam (showing where the insertion point will move); outside text it becomes an arrow. (p. 270)
- **FACT** [mac-specific] Table 10-1 Pointers (p. 270):

| Pointer | Used for |
|---|---|
| Arrow | Scroll bar, other controls, size box, title bar, close box, zoom box, menu bar, desktop |
| Crosshairs | Drawing, shrinking, or stretching graphic objects |
| I-beam | Selecting and inserting text |
| Plus sign | Selecting fields in an array |
| Wristwatch | Showing that a lengthy operation is in progress |

- **FACT** [general] During a lengthy operation when the user can only wait or switch applications, the pointer may become a status/progress indicator, letting the user know the system hasn't died — it's just busy. (p. 270)
- **DO** [mac-specific] Standard busy pointer is the wristwatch; but if the operation will take longer than a few seconds, display an indicator showing estimated total time and elapsing time (absolute terms, proportions of total, or both). (p. 270–271)
- **FACT** [mac-specific] Example: Finder status indicator implemented as a movable modal dialog box, indicating the user can switch to another application while waiting. (p. 271)

### Mouse Actions

- **FACT** [general] Basic mouse actions: pointing, clicking, double-clicking, pressing, dragging. (p. 271)
- **PRINCIPLE** [general] Moving the mouse changes nothing except the pointer's location (and possibly shape). Pressing the button indicates intention; releasing completes the action. (p. 271)
- **DON'T** [general] Pressing by itself should have no more effect than clicking — except in well-defined areas (e.g., scroll arrows) where it equals repeated clicking. E.g., clicking a Finder icon selects it and no more. (p. 271)

#### Clicking
- **FACT** [general] Clicking = pushing the button down and quickly releasing while the mouse is stationary (if the mouse moves between down and up, it's dragging). Uses: select an object, move the insertion point, activate a button, turn on a control such as a checkbox. (p. 271)
- **DO** [general] The effect of clicking should be immediate and evident. (p. 271)
- **FACT** [general] When a click causes an action (e.g., a button), the selection is made on button press and the action takes place on release. (p. 271)

#### Double-Clicking
- **FACT** [mac-specific] Two clicks constitute a double click if close enough in time (set by user in the Mouse control panel) and screen location (usually within one or two pixels). (p. 272)
- **FACT** [general] Most common use: a shortcut to other actions — e.g., double-clicking an icon opens it faster than select + File > Open; double-clicking a word selects it faster than dragging. (p. 272)
- **DON'T** [general] Double-clicking must never be the only way to perform an action — many novices, children, and people with certain physical disabilities have a hard time double-clicking. It's a shortcut for those physically able to use it. (p. 272)
- **FACT** [general] Multiple-click selection: each click extends the previous one — text: click = insertion point, double = word, triple = maybe sentence or paragraph; graphics: single object, then successively larger sets. (p. 273)
- **DO** [general] Three clicks is probably the practical limit (and difficult for many). If only single/double are defined, a third click should have no effect; if triple is defined, a fourth click should have no effect. (p. 273)

#### Pressing
- **FACT** [general] Pressing = holding the button down while the mouse is stationary (e.g., pressing a menu title displays the menu). For certain objects pressing equals repeated clicking — clicking a scroll arrow scrolls one line; pressing scrolls continuously until release or end of document. (p. 273)

#### Dragging
- **FACT** [general] Dragging = press, move, release. Effect depends on what's under the pointer at press. Uses: selecting text blocks, choosing a menu item, selecting a range of objects, moving an icon/object, shrinking or expanding an object. (p. 274)
- **PROCESS** [general] Moving graphic objects: application moves the entire object or attaches a dotted outline to the pointer and moves the outline; on release, redraws the complete object at the new location. Steps: position pointer, press to select, drag outline, release. (p. 274)
- **DO** [general] You can restrict movement past boundaries (e.g., window edges): if the pointer leaves the boundary, stop drawing the outline; release outside → object doesn't move; moving back inside before release → object appears in the new location. (p. 274)
- **DO** [general] If the user moves an object beyond a window boundary, the application can automatically scroll the document or even move the object from one window to another. (p. 274)

### The Keyboard

- **FACT** [general] Since the user manipulates objects with the pointing device, the keyboard's primary use is entering text; it may also be used for navigation. (p. 275)
- **DON'T** [general] Keyboard navigation methods are always shortcuts to mouse navigation; they should never be the only method of navigation. (p. 275)
- **FACT** [general] Two kinds of keys: character keys (send characters) and modifier keys (when held, alter the meaning of a character key, or alter/amplify a mouse action). (p. 275)

#### Character Keys
- **FACT** [mac-specific] Character keys: letters, numbers, punctuation, Space bar; nonprinting Enter, Tab, Return, Delete (Backspace), Clear, Escape (Esc) are treated like character keys. (p. 275)
- **DO** [general] Results depend on application/context, but it is essential to use these keys consistently, as described below. (p. 275)

#### Enter
- **FACT** [general] Enter tells the application the user is through entering information in a particular area (e.g., a field in an array or table); used when the app must wait for a whole collection of information before processing. (p. 275)
- **FACT** [general] Enter (like Return) dismisses dialog and alert boxes if there is a default button. In a text document, pressing Enter while entering text has no effect. (p. 275)

#### Tab
- **FACT** [general] In text, Tab moves the insertion point to the next tab stop; elsewhere it is a signal to proceed to the next item in a sequence (e.g., cycling through fields). Pressing Tab often causes data to be entered before moving on. (p. 276)

#### Return
- **FACT** [general] In text, Return inserts a carriage return and moves the insertion point to the beginning of the next line. In arrays, it moves to the leftmost field one step lower (like a typewriter carriage return); like Tab, it can enter data before moving. Like Enter, it dismisses dialog/alert boxes if there is a default button. (p. 276)

#### Delete (or Backspace)
- **FACT** [general] Delete removes the selection without putting it on the Clipboard; with no selection, removes the character preceding the insertion point (not to Clipboard). Effect is like the Edit menu's Clear command. (p. 277)
- **DO** [mac-specific] You can support Option-Delete to delete the word containing the insertion point. (p. 277)
- **FACT** [mac-specific] Forward Delete (labeled Del) differs: removes the character or selection following the insertion point. (p. 277)

#### Clear
- **FACT** [mac-specific] Clear key = Edit > Clear: removes the selection without putting it on the Clipboard. (p. 277)
- **DON'T** [mac-specific] Never require use of the Clear key — not all Macintosh keyboards have one. (p. 277)

#### Escape
- **FACT** [general] Escape means "let me out of here" — a panic button. Specifically: alternate to clicking Cancel in a dialog box; stops an operation in progress (e.g., printing), same as Command-period. (p. 277)
- **DO** [general] If an application absolutely requires a series of dialog boxes, Escape should move backward through them — but avoid that situation (see Ch 6 "Stacking Modal Dialog Boxes," p. 192). (p. 278)
- **DON'T** [general] Escape should never back the user out of an operation that would require extensive time or work to reenter, and never cause loss of valuable information. (p. 278)
- **DO** [general] When Escape is pressed during a lengthy operation, display a confirmation dialog to be sure it wasn't pressed accidentally. (p. 278)

#### Modifier Keys
- **FACT** [mac-specific] Modifier keys alter interpretation of other keystrokes and sometimes mouse actions: Shift, Caps Lock, Option, Command, Control. Not all keyboards have all of them. (p. 278)
- **DO** [general] Use modifier keys consistently from application to application, as outlined in the guidelines. (p. 278)
- **FACT** [general] Shift + character key → uppercase letter or upper character on two-character keys; with the mouse, Shift extends a selection or constrains movement in graphics (e.g., rectangle tool limited to squares). (p. 278)
- **FACT** [mac-specific] Caps Lock latches down/up (soft switch on PowerBooks, doesn't latch); operates for Roman languages (with upper/lowercase) only; gives uppercase on alphabetic keys only — Shift still needed for upper characters (#, ?) on nonalphabetic keys. (p. 279)
- **FACT** [mac-specific] Option + keys produces international characters and special symbols (e.g., Option-4 → ¢; Option-R and Option-G produce other symbols [glyphs lost in extraction]; Option-Shift-? → ¿). Key Caps desk accessory previews combinations in all fonts. (p. 279)
- **FACT** [mac-specific] Option with the mouse modifies a click or drag — e.g., in some graphics apps, Option-drag of a selected object makes a copy and moves it to where the button is released. (p. 279)
- **FACT** [mac-specific] Command key (propeller symbol; Apple symbol on some keyboards) + character key usually means interpret as a command — keyboard equivalents (Ch 4 "Keyboard Equivalents," p. 128). Also used for special shortcuts (Command-Shift-3 saves a screen snapshot to disk) and to modify a click or drag. (p. 280)
- **FACT** [mac-specific] Control key: used for Control-key sequences in terminal-emulation programs; in all other applications reserved for user-defined shortcut sequences via a macro-key facility. (p. 280)

#### Type-Ahead and Auto-Repeat
- **FACT** [general] Type-ahead: keystrokes typed faster than processed are queued; limit varies, usually reached only when typing during a lengthy operation. (p. 280)
- **FACT** [mac-specific] Auto-repeat: a held character key repeats after a delay; user sets delay and rate in the Keyboard control panel. Applications can tell auto-repeat from repeated presses. (p. 280)
- **DO** [general] You may disregard auto-repeat keystrokes — usually a good idea for menu commands via keyboard equivalents — but be judicious, since users find them useful in certain situations. (p. 280)
- **FACT** [general] Holding a modifier key = pressing it once; holding modifier + character = holding modifier while pressing character repeatedly. Auto-repeat doesn't function during type-ahead; only when the app is ready to accept input. (p. 280)

#### International Keyboards
- **FACT** [general] U.S. layouts resemble U.S. office typewriters; non-U.S. layouts conform to the ISO standard — different key labels by country but overall ISO-based layout. (p. 281)

#### Arrow Keys
- **FACT** [mac-specific] Some Macintosh keyboards have four arrow keys: Up, Down, Left, Right. (p. 281)

#### Appropriate Uses for the Arrow Keys
- **PRINCIPLE** [general] Arrow keys move the insertion point and, with Shift, extend or shrink selections. These are minimum guidelines; you may expand them keeping their spirit. (p. 281)
- **DON'T** [general] Arrow keys are never used to duplicate scroll bars or to move the mouse pointer. Use them only when appropriate to the task. (p. 281)
- **FACT** [general] Text/array applications (word processors, spreadsheets, databases) have an insertion point movable by both mouse and arrow keys. (p. 281)
- **DO** [general] With a selection, Right/Left Arrow shrinks the selection to zero length and places the insertion point at the right/left edge of the selection (selection location doesn't move). (p. 281)
- **DO** [general] In graphics apps (typically no insertion point), arrow keys, if used, should only move the selected object by the smallest increment (one pixel or one grid unit) per keystroke. (p. 282)
- **DON'T** [general] Graphics apps generally shouldn't use arrow keys to change a selection or modifier keys to multiply arrow-key effects. (Note: the Finder does use arrow keys to change the selection.) (p. 282)

#### Moving the Insertion Point
- **FACT** [general] Left/Right Arrow move one character; Up/Down move one line. (p. 282)
- **DO** [general] During vertical movement, maintain horizontal position in screen pixels, not characters (proportional-font character boundaries seldom align); on a new line, move to the nearest character boundary; across successive moves keep as close as possible to the original horizontal position. (p. 282)

#### Moving the Insertion Point in Empty Documents
- **FACT** [general] Two models: empty document has no characters (click at bottom puts insertion point at top; Down Arrow can't enter blank space), or empty document is a page of spaces (insertion point goes where clicked, typing overwrites spaces; Down Arrow moves straight down). (p. 282)
- **DO** [general] Whichever method you choose, be consistent throughout. (p. 282)

#### Using Modifier Keys With Arrow Keys
- **DO** [general] Modifier keys (Option, Command) may extend insertion-point movement as keyboard alternatives to the mouse — optional. (p. 282)
- **DON'T** [general] Never implement only a keyboard shortcut without a mouse-based way to perform the same action. (p. 282)
- **FACT** [general] Modifier+arrow can move input focus, extend a selection, or move objects; most common uses: extend selections and move the insertion point. (p. 283)
- **FACT** [general] Option and Command are *semantic modifiers*: they change the semantic unit the arrow keys affect; the application determines the units. (p. 283)
- **FACT** [general] E.g., word-processing semantic units: characters, words, lines, paragraphs, documents. Option increases the unit by one step over arrow alone; Command enlarges it again. (p. 283)
- **FACT** [mac-specific] Table 10-2 How modifier keys change insertion-point movement with arrow keys (word processor) (p. 283):

| Arrow key | Alone | With Option | With Command or Shift [as printed] |
|---|---|---|---|
| Left Arrow | Left one character | Left one word | To beginning of line |
| Right Arrow | Right one character | Right one word | To end of line |
| Up Arrow | Up one line | To start of paragraph | To top of window |
| Down Arrow | Down one line | To end of paragraph | To bottom of window |

- **DO** [general] If there's no paragraph/paragraph marker after the insertion point, map Option–Down Arrow to the same action as Down Arrow; if already at end of document, play the system beep to call attention to the insertion point's position. (p. 283)
- **FACT** [general] In arrays (spreadsheets) the basic semantic unit is the cell; Option–Left/Right Arrow makes the adjacent cell active. Modifier+arrow doesn't change data — Option–Left Arrow just enters the data and moves selection to the next cell left. (p. 283)
- **DON'T** [general] Multiple modifier-key combinations (e.g., Command–Option–Left Arrow) are discouraged; Shift with any one other modifier is fine for selecting (see "Selecting With the Arrow Keys," p. 295). (p. 283)
- **DO** [general] If multiple keys must be pressed simultaneously, keep them fairly close together, otherwise some people won't be able to use the combination. (p. 283)
- **FACT** [mac-specific] For non-Roman script systems, Command–Left/Right Arrow are reserved for changing keyboard input direction: Command–Right → Roman layout, Command–Left → system script (useful for bidirectional scripts like Arabic and Hebrew; see Table 4-2, p. 128). Command–Shift–Left/Right Arrow move insertion point to beginning/end of line. (p. 284)
- **DO** [general] In all cases, if you can't complete a user action, provide feedback: flash the menu bar or play a sound on the first instance; you can also display an alert describing the situation with suggestions about what can be done in the current context. (p. 284)

#### Function Keys
- **FACT** [mac-specific] Some keyboards have function keys: nondedicated F1–F15 are definable by the user, not the application; F1–F4 represent Undo, Cut, Copy, Paste in applications using those commands. Six dedicated keys: Help, Del, Home, End, Page Up, Page Down. (p. 284)
- **FACT** [mac-specific] Help invokes any installed application help system; equivalent to Command-? (or Command-/). (p. 285)
- **DO** [general] If a full contextual help system isn't available, provide some sort of useful help screen. (p. 285)
- **FACT** [general] Forward Delete (Del) removes the character following the insertion point; insertion point stays stable while "vacuuming" the character or selection ahead. With a current selection, same effect as Delete or Edit > Clear. (p. 285)
- **DO** [mac-specific] You can support Option–Forward Delete to delete the next larger semantic unit. (p. 285)
- **FACT** [general] Deleting more than one word ahead at a time via keyboard can make users uncomfortable; users prefer selecting large amounts with the mouse for more control over the exact selection. (p. 285)
- **FACT** [general] Home = scroll boxes to top of vertical and left of horizontal scroll bar (spreadsheets may differ: may not scroll horizontally, may go to start of row or spreadsheet). End = opposite (bottom/right; spreadsheets: end of row or spreadsheet). Neither affects insertion point or selection. (p. 285)
- **FACT** [general] Page Up/Page Down = clicking upper/lower gray region of the vertical scroll bar; no effect on insertion point or selection. (p. 286)

### Selecting

- **PRINCIPLE** [general] Selecting the object before identifying the operation is fundamental: (1) select an object (noun), (2) choose an operation (verb) — the "noun-verb paradigm." (p. 286)
- **DO** [general] Always give a visual clue of selection and immediate feedback so the user knows the click had an effect. (p. 286)
- **FACT** [mac-specific] B&W: selected text and icons appear in inverse video; color: icons appear darker and text highlights in the color set in the Color control panel; other highlighting may be more appropriate in some situations. (p. 286)
- **PRINCIPLE** [general] Selecting never alters the object; selecting shouldn't commit the user to anything; never penalize an incorrect selection — user undoes it by making another selection or clicking outside it. (p. 286)
- **PRINCIPLE** [general] Selection methods fall into recognizable groups; users get used to them and applications using them are easier to learn. (p. 286)
- **FACT** [general] Three object types with different selection handling: text, lists/arrays, graphics. Each retains its integrity regardless of context — e.g., an array field containing text is treated as part of the array when manipulated whole, but its contents are edited like any other text. (p. 287)
- **FACT** [general] A *block of text* is all text appearing together in a context (from a single dialog field to a whole document); the application sees it as a one-dimensional string; text is edited the same way wherever it appears. (p. 288)
- **FACT** [general] Arrays: tabular arrangements of fields; one-dimensional = lists; two-dimensional = forms or tables. Tables have rows/columns of fields (cells) separated by lines (often spreadsheets). A form is something the user fills out (tax form, credit-card application); fields may be arranged any way, but the application always considers them in a well-defined linear order. (p. 288)
- **FACT** [general] Graphics: pictures drawn by user or application, typically discrete individually selectable objects. (p. 288)

#### Selection Methods
- **FACT** [general] Techniques: selection by clicking, by dragging, extending a selection, discontinuous selection. (p. 288)
- **FACT** [general] Selection by clicking: click once on the object (icons and most selectable things). (p. 289)
- **PROCESS** [general] Selection by dragging (range): (1) press at one corner — the *anchor point*; (2) move without releasing while visual feedback shows what would be selected (text/arrays: continuously highlighted; graphics: dotted rectangle expands/contracts); if appropriate, scroll the view to allow extending beyond one window; (3) release when feedback shows desired range — release point is the *active end*. (p. 289)

#### Changing a Selection With Shift-Click
- **FACT** [general] Shift-click extends a selection; result depends on context. In text or arrays it always selects a range — the click point becomes the new endpoint; Shift-click inside the current range makes it smaller; usually further Shift-clicks elsewhere add data. (p. 289)
- **FACT** [general] Arrays may use an alternative paradigm: selection always moves from the current cell to the Shift-click point (changing rather than extending). Works only where the current cell is highlighted and always visible, so the user knows the fixed starting point. (p. 289)
- **FACT** [general] Extended selections can be made even across panes of a split window. (p. 290)
- **FACT** [general] Two methods for extending a continuous selection with Shift-click: *addition* (adds new text to current selection) and *fixed-point* (fixed insertion-point location; extend on either side of it). (p. 290)
- **PRINCIPLE** [general] The addition method gives more flexibility (extend in both directions rather than one) and greater consistency — the fixed-point method can end up shrinking a selection rather than extending it. In both, Shift-clicking inside a selection shortens it from the right side to the click location. (p. 291)
- **FACT** [general] Graphics: objects not in sequence; Shift-click adds an individual object or range without including objects in between — *discontinuous selection*. Shift-selecting already-highlighted objects deselects them. (See *Inside Macintosh: Text*.) (p. 291)

#### Changing a Selection With Command-Click
- **FACT** [mac-specific] In graphics all selections are discontinuous (objects are discrete); in arrays and text, Shift-click always includes everything between anchor and new active end, so discontinuous selections there use Command-click. (p. 291)
- **PROCESS** [mac-specific] Text/array discontinuous selection: select first piece normally, hold Command while selecting the rest; each piece is selected as if it were the whole selection but added rather than replacing; Command-clicking a piece already within the selection removes it. (p. 291–292)
- **DO** [general] Not all apps support discontinuous selections; those that do may restrict operations (e.g., allow choosing a font but not typing replacement characters — it wouldn't be apparent which part would be replaced). Decide what makes sense and test with users. (p. 292)

#### Selections in Text
- **PRINCIPLE** [general] Consistency (within and among applications) requires text be selected and edited consistently wherever it appears. (p. 292)
- **FACT** [general] A text selection is a substring of the block, from zero characters to the whole block. Kinds: insertion point, range of characters, word, range of words, discontinuous selection. (p. 292–293)
- **FACT** [general] Insertion point = zero-length selection, set by clicking; appears at nearest character boundary; click right of last character on a line → immediately after it; left of first character → immediately before it. Shows where typing or Clipboard paste goes; moves right of each typed character. (p. 293)

#### Selecting With the Mouse
- **FACT** [general] Drag to select a range of characters, words, lines, or paragraphs (as defined by the application). Character ranges extend one character at a time; word ranges (including a single word) extend only by whole words. (p. 293)
- **FACT** [general] Double-click within a word selects it; dragging between mouse-down and mouse-up of the second click selects a range of words, highlighting/unhighlighting whole words. (p. 293)

#### Selecting Ranges
- **FACT** [general] Whether a selection is treated as characters or words depends on the operation — e.g., a character range coinciding with words is treated as characters for extending but as words for intelligent cut and paste (p. 301). (p. 294)
- **FACT** [general] Definition of a word (U.S., Canada, some other countries; differs elsewhere for local number, date, currency formats): any continuous string containing: a letter; a digit; a nonbreaking space (Option-space or Command-space); a currency symbol ($, ¢, £, ¥); a percent sign; a comma between digits; a period before a digit; an apostrophe between letters or digits; a hyphen, but not Option-hyphen (–) or Option-Shift-hyphen (—). Double-clicking any other character selects only that character. (p. 294)
- **FACT** [general] Words: $123,456.78; shouldn't; 3 1/2 (nonbreaking space); .5%. More than one word: 7/10/6; blue cheese (breaking space); "Wow!" (quotes and exclamation point not part of the word). (p. 294)
- **DO** [general] In some contexts (e.g., programming languages) double-clicking either parenthesis (or brace/bracket) may select the pair and everything between, e.g., [x+y–(4*3)^(n–1)] by double-clicking [ or ]. (p. 295)

#### Selecting With the Arrow Keys
- **FACT** [general] Shift + arrow key makes a text selection. (p. 295)
- **DON'T** [mac-specific] If the numeric keypad matters to your app, don't use Shift–arrow combinations — the keypad's codes for them equal those for keypad +, *, /, =. (p. 295)
- **FACT** [general] Shift–arrow moves the active end and selects the range covered; with another modifier, the end moves as defined for that modifier (e.g., Option–Shift–Left Arrow selects the word containing the character left of the insertion point, like double-click). (p. 295)
- **PRINCIPLE** [general] A mouse selection is no different from an arrow-key selection; a mouse-started selection can be extended with Shift–Left/Right Arrow. (p. 295)
- **FACT** [general] Shift–Left Arrow selects one character, anchor on the right, active end on the left; each repeat adds a character left. Then Shift–Right Arrow shrinks it in many apps; in some it extends right making the right side active (addition vs fixed-point methods). (p. 295)
- **FACT** [general] Option-Shift–Left/Right Arrow selects the whole word containing the character left/right of the insertion point; with Left, anchor at right end, active end left; each repeat adds a word to the left. (p. 296)
- **DO** [general] With text selected (by mouse or keys), pressing any arrow deselects; Left Arrow puts the insertion point at the beginning of the former selection, Right Arrow at the end. (p. 296)

#### Selections in Graphics
- **FACT** [general] Several conventions exist for selecting graphic objects and showing selection feedback; two are described, other situations may require other solutions. (p. 297)
- **FACT** [general] Object-based graphics: click an object once and it's bracketed with "handles" (used to stretch or shrink it). Multiple objects: *range selection* includes every object completely within the dotted rectangle dragged; *discontinuous selection* includes only explicitly selected objects. (p. 297)
- **FACT** [general] Bitmap-based graphics (pixels, not discrete objects): selection is shown surrounded by a moving dashed line — a *marquee* or "marching ants." (p. 297)

#### Selections in Arrays and Tables
- **FACT** [general] Users can select one or more fields or part of a field's contents. Select a single field by clicking in it, or by moving to it with Tab or Return. (p. 298)
- **FACT** [general] To select part of a field's contents, first select the field, then click again; selections within a field follow text or graphics rules as appropriate. (p. 298)
- **DO** [general] Tables can support row/column selection; most convenient: click the column (or row) header; drag through several headers to select multiple. (p. 298)
- **FACT** [general] Range selection in an array by dragging; tables can support discontinuous field selection: click a field, then Command-click others. (p. 299)
- **FACT** [general] Tab cycles through fields in an application-determined order, typically left-to-right then top-to-bottom; from the last field, Tab selects the first; Shift-Tab moves back one cell. (p. 299)
- **DO** [general] An application may guide the user through fields in an order other than screen order only if there's a good reason. (p. 299)
- **DO** [general] Return selects the first field in the next row; Shift-Return moves up to the previous row; if rows don't make sense in the context, Return should act like Tab. (p. 299)

### Editing Text

#### Inserting Text
- **FACT** [general] User clicks to position the insertion point, then types; the insertion point moves right (or left, depending on language direction) as each character is added. (p. 300)
- **DO** [general] Applications with multiple-line text blocks should support word wrap — automatic continuation to the next line without breaking in the middle of a word. (p. 300)

#### Deleting Text
- **FACT** [general] Delete (Backspace): deletes the current selection of one or more characters (= Edit > Clear); with only an insertion point, deletes the preceding character. Insertion point replaces the deleted characters; deleted characters don't go to the Clipboard, but the user can undo immediately via Undo. (p. 300)
- **DO** [mac-specific] You can implement Option-Delete to delete the word containing the insertion point — be sure to document it if you do. (p. 300)
- **FACT** [general] Forward Delete (Del) deletes the character after the insertion point on each press. (p. 300)

#### Replacing a Selection
- **FACT** [general] Typing when the selection has one or more characters replaces it; replaced characters don't go to the Clipboard, but immediate Undo restores them. (p. 301)

#### Intelligent Cut and Paste
- **FACT** [general] Intelligent cut and paste is editing that accounts for spaces between words (doesn't apply to all languages — e.g., Thai, Chinese, Japanese lack spaces). Without it, cutting a double-clicked word and pasting elsewhere leaves an extra space at the origin and a missing space at the destination (example: "Returns are accepted onlyif the merchandise is damaged."). (p. 301)
- **DO** [general] If supported: (1) selecting a word or range of words highlights the selection but not adjacent spaces; (2) on Cut, if the character preceding the selection is a space, cut it too; otherwise if the following character is a space, cut that; (3) on Paste, if the character left or right of the current selection is part of a word (but not inside a word), insert a space before pasting. (p. 301)
- **DO** [general] If the left or right end of a selection is a word, apply these rules at that end regardless of the other end. (p. 302)
- **FACT** [general] The selected text isn't necessarily exactly the range cut and pasted — it may include a space. (p. 302)
- **DON'T** [general] Use intelligent cut and paste only if the app supports the book's definition of a word (p. 292), not "anything between two spaces." The rules apply to any selection of one or more whole words, however made. (p. 302)

#### Editing Fields
- **FACT** [mac-specific] Non-text applications with text entry fields (e.g., dialog boxes) may not need full text editing; simplest implementation is TextEdit or the Dialog Manager (which uses TextEdit). (p. 302)
- **DO** [general] Whatever editing is provided must be upward-compatible with full text editing. Support: selecting the whole field and typing a new value, deleting text, selecting and replacing a substring, double-click to select a word; Undo, Cut, Copy, Paste, Clear (Ch 4 "The Edit Menu," p. 109). (p. 302)
- **DO** [mac-specific] You can also support intelligent cut and paste (TextEdit does not provide it). (p. 303)
- **DO** [general] Even minimal text editing should perform appropriate edit checks — e.g., if only digits are legitimate, alert the user if nondigits are typed (the alert might remind that letters l and o can't substitute for numerals 1 and 0). Alternatively validate when the user is through typing: when the user clicks outside the field or presses Return, Enter, or Tab. (p. 303)

## Chapter 11 — Language

- **FACT** [general] Although graphics are the primary means of interaction, much of the interface involves text — button names, checkbox/radio-button labels, dialog messages, online help, manuals. Consistency in language use helps users learn the Macintosh easily. (p. 306)
- **PRINCIPLE** [general] Use language clearly, consistently, and concisely throughout every aspect of the product, from the interface to paper documentation. (p. 306)
- **DO** [general] Any time words are involved, the design team should include a skilled writer responsible not only for documentation but also for language on the screen. (p. 306)

### Style
- **FACT** [mac-specific] The *Apple Publications Style Guide* (available through APDA) codifies Apple's documentation language: terms for interface elements, usage, preferred capitalization, spelling, hyphenation; consult it to create consistent, usable language. (p. 306)
- **FACT** [general] For issues it doesn't cover, Apple publications use *The American Heritage Dictionary*, *The Chicago Manual of Style*, and *Words Into Type*; on conflicts, Chicago governs usage and American Heritage governs spelling. (p. 306)

### Terminology

#### Developer Terms and User Terms
- **DO** [general] Resist using the words you're familiar with; use terms your users know and that are consistent across the product line and developer products. (p. 307)
- **DON'T** [general] Don't use technical jargon or computer-science terminology; especially no programming terms in menus, dialog boxes, or user books. (p. 307)
- **DON'T** [mac-specific] Don't use file type names for Finder documents; use the terms in the Finder's Kind column. (p. 307)
- **FACT** [mac-specific] Table 11-1 Translation chart for user documentation (p. 307):

| Previously-used term | Suggested terminology | Examples |
|---|---|---|
| adev | Network extension | EtherTalk network extension |
| cdev | Control panel | Mouse control panel |
| DA | Desk accessory | Calculator desk accessory |
| ddev | Database extension | Data Access Language (DAL) database extension |
| FKEY | Function key | F1 function key |
| INIT | System extension (not startup document) | File Sharing system extension |
| MultiFinder icon | Active-application icon | |
| RDEV | Chooser extension | LaserWriter Chooser extension, AppleShare Chooser extension |
| Standard file dialog box | Directory dialog box | Directory dialog box for opening files |

#### Terms That Are Often Misused
- **DO** [general] *Click*: positioning the pointer over an object and briefly pressing the button. Users click objects, not "click on" objects — "Click the disk icon," "Click the Open button," "Click Auto Page Numbering." "Click in a window" is OK; all other onscreen elements are clicked directly. (p. 308)
- **DON'T** [general] Don't say "click and drag" — the user clicks or the user drags. (p. 308)
- **DO** [general] *Checkbox*: a control showing a setting checked (on) or unchecked (off), a square with label text; the user *clicks* (not "checks") a checkbox to select/deselect; an x appears when on, box empty when off. (p. 308)
- **DO** [general] *Document*: a file the user creates and can open, edit, and print (HyperCard documents are *stacks*). Use "document" in user-level documentation; avoid "file" — more technical and less well-defined. (p. 308)
- **FACT** [general] *File*: any entity stored on a disk, whether or not the user can open, edit, or print it; computer-science origin, best avoided when possible; permissible in developer documentation if well defined. (p. 308)
- **DON'T** [mac-specific] *Utility window* (sometimes palette or miniwindow): a window with some but not all features of a regular window. Don't call it "windoid" or "floating window." (p. 309)

### Labels for Interface Elements
- **DO** [general] Make labels easy to understand; speak in the user's language. (p. 309)
- **DO** [general] Use book-title capitalization ("caps/lowercase") for menu items, checkboxes, radio buttons, and push buttons: capitalize every word except articles (a, an, the), coordinating conjunctions (and, or), and prepositions of three or fewer letters (unless part of a verb phrase). Full rules in the Apple Publications Style Guide. (p. 309)
- **DO** [general] Make the menu title fit the items in the menu (e.g., Font menu holds font families like Helvetica, Geneva, New York — not editing commands like Cut and Copy). (p. 310)
- **DO** [general] Use singular menu titles unless a title doesn't make sense in singular (e.g., Graphics); Apple recommends standard titles (File, Edit, Font). Most important: be consistent — don't mix plural and singular in one menu bar (use Size and Style, not Sizes and Style). (p. 310)
- **DO** [general] Be as specific as possible in radio-button, push-button, and checkbox names; be concise and clear, but don't sacrifice clarity for space. (See Ch 7 "Button Names," p. 206.) (p. 310)

### Dialog Box Messages
- **FACT** [general] Focus is caution and stop alert messages, but principles apply to other dialog boxes. (p. 310)
- **PRINCIPLE** [general] Dialogs and alerts communicate with the user; it's your responsibility that the user understands what's going on when you can't be there to explain. (p. 310)
- **DO** [general] Messages should be descriptive rather than evaluative; put yourself in the user's place and imagine how they'll feel confronting the message. (p. 310)
- **DO** [general] A good alert message says what went wrong, why it went wrong, and what the user can do about it — all in the user's vocabulary. Progression shown: poorly written (little information) → improved (describes the problem in user vocabulary) → optimal (also suggests how to get out of the situation). (p. 311)
- **DON'T** [general] Don't put a colon after a phrase introducing a list of options (radio buttons/checkboxes) when the list is the complement or object of a verb or preposition in the phrase — i.e., when the phrase isn't a complete sentence and the items complete it (e.g., "The objects included are" + list). Follows Chicago Manual of Style and Words Into Type. (p. 312)
- **DO** [general] Use a colon after an introductory statement containing "as follows" or "the following." (p. 312)

### User Documentation
- **PRINCIPLE** [general] User documentation is an essential part of the user interface; give it the same consideration and attention as the application's interface. (p. 313)
- **DO** [general] Consider your audience and tailor documentation to its needs; often provide alternate types of documentation for different user types — beginners have different needs from experts. (p. 313)
- **DO** [general] Plan an overall learning path to target documentation and let users approach it according to learning style: users who want to be shown exactly how and learn by practicing → tutorial; users who explore, learn by mistakes, and read only for advanced features or troubleshooting → specific task-oriented instructions. (p. 313)
- **PROCESS** [general] General learning-path model: (1) Setting up/installing — easy-to-follow, brief instructions for hardware setup and software installation; (2) Learning to use the product — a tutorial introducing core concepts and fundamental skills and explaining why a user would want the product, ideally interactive, leading users via exercises through scenarios covering the most common features; (3) Using the product — detailed instructions for specific tasks, troubleshooting, and advanced features. (p. 313)
- **DO** [general] Develop task-oriented documentation teaching how to accomplish the tasks the app was designed for; avoid system-oriented documentation that describes everything the app can do rather than teaching practical skills. (p. 313)
- **DO** [general] Use standard terminology and nontechnical language; don't pass on technical jargon (users may not understand it). Define necessary technical terms at first occurrence; include a glossary if there are many specialized terms. Be consistent in terminology; on-screen messages and terms must match the documentation. (p. 313)
- **DO** [general] When localizing, translate all user documentation (tutorials, online help, books); documentation in the user's native language greatly enhances usability and marketability. (p. 314)
- **PRINCIPLE** [general] Documentation cannot compensate for a hard-to-use interface or "fix" problems that must be resolved in the interface; treat all documentation as part of the end-user product and the interface. (p. 314)

### Online Help Systems
- **FACT** [mac-specific] Include your help system in the Help menu by adding one or more items to it (see Ch 4 "The Help Menu," p. 125). (p. 314)

#### Provide Concurrent Help
- **PRINCIPLE** [general] Present instructions within the user's working context so they can actually perform the instructed actions. If help obscures or replaces the work, users may forget the specifics of their problem and must read and memorize the help before returning. (p. 314)
- **DON'T** [general] When users activate help, don't switch them to a separate application or mode; display information within the working context so the application remains active/in control and users find help while working on their task. (p. 314)
- **FACT** [mac-specific] Balloon Help is an example: doesn't take users out of context; lets them see problem and solution simultaneously (see p. 316). (p. 314)

#### Provide Multiple Levels of Help
- **DO** [general] Beginners need different help than experienced users; provide more than one type of help to meet all levels. Use the Help menu to divide help into components by user level. (p. 314)
- **FACT** [general] Example: Help menu commands Tutorial (introduction/overview for new users), Help (for casual and regular users who've reached an impasse), Shortcuts (tips for intermediate users to increase efficiency). (p. 314–315)

#### Assist Users by Answering Their Questions
- **PRINCIPLE** [general] Users needing help usually have at least one question in mind; questions fall into distinct categories calling for different types of assistance — provide different help for different categories (e.g., "what is this?" asks about the nature of an object/task; "how do I do this?" requests instructions). (p. 315)
- **FACT** [general] Ideal help system supports three categories — Table 11-2 Categories of questions for help systems (p. 315):

| Category | Type of question |
|---|---|
| Procedural | How do I copy a paragraph? |
| Descriptive | What is an alias? |
| Troubleshooting | Why do extra characters appear when I print? |

- **DO** [general] Balloon Help provides descriptive information for on-screen items; the help system should augment these as necessary, especially for items not on the screen or needing more in-depth explanation. (p. 315)
- **PROCESS** [general] Involve users in the design process to identify the questions they'll ask, especially about tasks (see Ch 3 "Involving Users in the Design Process" for user observation). (p. 315)
- **PRINCIPLE** [general] Showing users how to accomplish work should form the core of the help system; once you have a set of user questions, organize the answers — and ways to reach them — to best serve users. (p. 315)

#### Keep the Help System Simple
- **DO** [general] Present a sensible set of core actions without overloading users with complex features; a few words of instruction ("click here," "select a topic") are fine. (p. 316)
- **DON'T** [general] Don't turn the help system into a complicated application requiring lengthy instructions — users don't want to spend time in help; they want the information and to get back to work. (p. 316)

#### Design Online Help as an Interactive Coach
- **PRINCIPLE** [general] Computers offer opportunities books can't; online help's full benefits come from interacting with the user and using the user's working context; where appropriate it can play sounds, run animations, play movies. (p. 316)
- **DO** [general] Rather than producing an online document, bring relevant information to users when needed and guide them through the interface as a human teacher would; assist as efficiently as possible without requiring in-depth study of a topic. (p. 316)

### Balloon Help
- **FACT** [mac-specific] Balloon Help gives onscreen descriptions in cartoon-speech-balloon shapes. The user turns it on; then an item's balloon appears when the pointer moves to it and stays until the pointer moves away — context-sensitive, task-oriented information exactly when needed. (p. 316)
- **FACT** [mac-specific] Implementation: *Inside Macintosh: More Macintosh Toolbox*; writing: "How to Write Balloons" (supplement to the Apple Publications Style Guide); also *Balloon Writer User's Guide* (APDA). (p. 317)

#### When to Use a Help Balloon
- **FACT** [mac-specific] Balloon Help is designed to always be available, even when a modal dialog box is on screen, so users get help without stopping and looking elsewhere. (p. 317)
- **DO** [general] Use help balloons for elements that might confuse a new user or could help a user become an expert; balloons should identify interface elements or explain how to use them. (p. 317)
- **PROCESS** [general] To decide: consider the questions users are most likely to have; elements not usually found in other Macintosh applications; whether users are novices or experienced; terminology users may not know. (p. 317)
- **DO** [general] Keep balloons short and easy to understand, in clear, concise language; describe what an object does — the user wants to know what will happen if they use it. (p. 317)
- **DON'T** [general] Don't include lengthy instructions or numbered steps in balloons. (p. 317)
- **DO** [general] No need to name every object, especially if named on screen — how to use it matters more than its exact name. Exceptions where names help describe use: tools in palettes, ruler controls, paint-program controls, icons without on-screen names. (p. 317)
- **DO** [general] Provide separate balloons for each state of a menu or dialog item (e.g., selected, unselected, unavailable radio buttons/checkboxes); use parallel wording for one item's balloons where appropriate. (p. 317)
- **DO** [general] Especially write a separate balloon for situations users might find hard to figure out — e.g., if a Preferences selection dims a menu command, show a special balloon for that command while the selection is on. (p. 318)
- **DO** [general] For groups of controls, one balloon may describe the whole group (e.g., margin radio buttons: left, right, center). Balloons can describe a complicated dialog by telling users what each feature/option accomplishes. (p. 318)

#### How to Write a Balloon
- **FACT** [general] Users turn on Balloon Help when they need information about something they don't understand — while exploring, or to get out of a confusing situation; either way they're most likely to read and understand balloons with the fewest possible words. (p. 318)
- **FACT** [mac-specific] Balloon text can be up to 255 characters, or up to 32 KB with graphics such as styled text. Translation from English usually lengthens text. (p. 318)
- **DO** [mac-specific] To keep translated balloons within the limit, keep English messages to a maximum of approximately 180 characters. (p. 318)
- **DO** [general] Use active voice — fewer words, easier to read. "To resize the window, drag this box." vs. passive "This size box is used to resize the window. The box is dragged to resize the window." (longer; user must process two sentences before acting). (p. 318)
- **DO** [general] Sentence fragments are OK, omitting the subject if the item is named on screen; put what the user really wants to know first — e.g., "Saves changes to the active document" for Save. Use fragments for menu commands, unavailable checkboxes and radio buttons, and selected radio buttons. (p. 318)
- **DO** [general] Define unfamiliar words using other words that explain the concept, especially for menu items and buttons — not "Undoes your last action" but "Cancels your last action." (p. 319)
- **DO** [general] When describing how to use an element, give only one way — the simplest method; other ways belong in printed or online documentation. (p. 319)
- **DO** [general] Balloons may point out a few interesting features users may not discover, but be selective; put a hint on a separate line at the end of the balloon. (p. 319)
- **DON'T** [general] Don't provide balloons for obscure features few users need; don't include too many hints (makes balloons longer and harder to understand). (p. 319)

#### Wording for Specific Balloon Types
- **PRINCIPLE** [general] Use similar wording in similar balloons; unnecessary variations in wording are distracting; familiar structure helps users quickly assimilate the information. (p. 319)
- **DO** [general] *Buttons with words* (in dialog boxes): "To [perform action], click this button." (p. 319)
- **DO** [general] *Menu titles* (pull-down): give the menu's title, then describe what kinds of commands it contains — the title is needed because some menu-bar menus are icons, not words. (p. 320)
- **DO** [general] *Pop-up menus*: describe what to do with the menu; don't give it a name — e.g., "Use this pop-up menu to describe items you want to find." (p. 320)
- **DO** [general] *Menu items*: don't name individual items; begin with a verb describing what happens when chosen; write a separate balloon for the unavailable (dimmed) state. (p. 320)
- **DON'T** [general] For menu items that display a dialog box, don't say a dialog box appears — describe what choosing the item ultimately accomplishes. (p. 321)
- **DO** [general] *Radio buttons*: separate balloons for selected, unselected, unavailable. Selected: describe what it does starting with a verb, end by saying the button is selected. Unselected: describe what happens on selecting — "To align the objects at the left margin of the document, click this button." Unavailable: verb-first fragment describing what it does, then why unavailable — "Aligns objects at the left margin of the document. Not available because no objects are selected." (p. 321)
- **DO** [general] *Checkboxes*: describe the current state of the system (given whether the option is selected), explain the option, and say how to turn it on or off. (p. 321)
- **DON'T** [general] Don't describe the current state if obvious or if it would merely say "This option is not on"; don't explain the option if users don't need it. (p. 321)
- **FACT** [general] Phrasing can convey state: "To turn on text smoothing, click this box" implies it's currently off; "To turn off text smoothing, click this box" implies it's on. (p. 322)
- **DO** [general] Unavailable checkboxes: describe what the box does when selected, then why it's not available (like unavailable radio buttons). (p. 322)
- **DO** [general] *Groups of checkboxes or radio buttons*: one balloon may cover a whole radio group or closely related checkboxes; describe what you can do with the options, how to implement them, and how to tell whether an option is selected. (p. 322)
- **DO** [general] *Tools in palettes*: name the tool (helps user figure out its purpose), then describe one or two likely ways to use it. (p. 323)
- **DON'T** [general] Don't describe every shortcut or trick with modifier keys in a tool balloon. (p. 323)
- **DO** [mac-specific] *Window parts*: Apple provides standard balloons for standard parts; for nonstandard parts use the general guidelines; name only the parts the user needs to know. (p. 324)
- **DO** [mac-specific] *Modal dialog box on the screen*: you can append to each balloon for an unavailable item: "Not available because a modal dialog box is on the screen." (p. 324)
- **DO** [mac-specific] *Icons*: Apple provides standard icon balloons; you may provide your own for your application and its special files, but don't provide balloons for your application's document icons. (p. 324)
- **DON'T** [mac-specific] Don't describe how to open icons — assume Macintosh users know how. (p. 324)
- **DO** [general] *Text entry boxes* in dialogs: use "here" to refer to the area; no need to name it or describe standard Macintosh editing procedures. (p. 325)

## Coverage log

Headings encountered, in order (file lines 1–3420):

Ch 10 Behaviors (p. 268–303): The Pointing Device → Mouse Actions (Clicking; Double-Clicking; Pressing; Dragging) → The Keyboard (Character Keys: Enter, Tab, Return, Delete (or Backspace), Clear, Escape; Modifier Keys: Shift, Caps Lock, Option, Command, Control; Type-Ahead and Auto-Repeat; International Keyboards; Arrow Keys: Appropriate Uses for the Arrow Keys, Moving the Insertion Point, Moving the Insertion Point in Empty Documents, Using Modifier Keys With Arrow Keys; Function Keys: Help, Forward Delete (Del), Home, End, Page Up, Page Down) → Selecting (Selection Methods: Selection by Clicking, Selection by Dragging, Changing a Selection With Shift-Click, Changing a Selection With Command-Click; Selections in Text: Selecting With the Mouse, Selecting Ranges, Selecting With the Arrow Keys; Selections in Graphics; Selections in Arrays and Tables) → Editing Text (Inserting Text; Deleting Text; Replacing a Selection; Intelligent Cut and Paste; Editing Fields).

Ch 11 Language (chapter-opener art p. 305; text p. 306–325): [intro] → Style → Terminology (Developer Terms and User Terms; Terms That Are Often Misused: Click, Checkbox, Document, File, Utility Window) → Labels for Interface Elements → Dialog Box Messages → User Documentation → Online Help Systems (Provide Concurrent Help; Provide Multiple Levels of Help; Assist Users by Answering Their Questions; Keep the Help System Simple; Design Online Help as an Interactive Coach) → Balloon Help (When to Use a Help Balloon; How to Write a Balloon; Wording for Specific Balloon Types: Buttons With Words, Menu Titles, Menu Items, Radio Buttons, Checkboxes, Groups of Checkboxes or Radio Buttons, Tools in Palettes, Window Parts, Modal Dialog Box on the Screen, Icons, Text Entry Boxes).

Notes on scope:
- The chunk contains NO Ch 9 Color tail; it begins at the Ch 10 opening (p. 268).
- The chunk ends at p. 325 mid-Balloon Help ("Text Entry Boxes", Figure 11-17). Any later Ch 11 material (e.g., the rest of Balloon Help, localization/translation sections) is NOT in this chunk and is not covered here. Localization appears in this chunk only as passing mentions (Caps Lock/Roman scripts, word definition varying by country, non-Roman Command–arrow use, intelligent cut and paste not applying to Thai/Chinese/Japanese, translating documentation, ~180-char balloon limit for translation).
- Margin-tab words (e.g., "Feedback and Dialog", "Forgiveness", "Consistency", "Knowledge of Audience", "User Control", "Perceived Stability", "Direct Manipulation", "See and Point", "Accessibility") are book cross-reference tabs to principles, treated as layout noise. Chapter-opener art on p. 305 is garbled noise.
- Final line read: 3420 (EOF).
