# Macintosh HIG (1992) — Digest: Ch 7 Controls, Ch 8 Icons, Ch 9 Color

Source chunk: D_controls_icons_color.txt (3508 lines). Page numbers are the printed book pages. Note: this chunk begins at the start of Chapter 7 (p. 204); no Chapter 6 dialog-box tail text is present in it.

## Chapter 7 — Controls

### (Chapter introduction)
- **FACT** [general] Controls are graphic objects that cause instant actions or audible results when the user manipulates them with the mouse; users set controls that change settings to modify future actions; controls also let users make choices or assign parameters in a range. (p. 204)
- **PRINCIPLE** [general] Controls display existing choices so they are visible to users; because of their appearance and behavior, controls enhance the user's sense of direct manipulation. (p. 204)
- **FACT** [general] When an operation requires more than one object or needs additional information before it executes, the interface uses dialog boxes or alert boxes containing controls to convey and gather information; controls are also found in windows and give users familiar tools and formats for responding to the computer's need for information. (p. 204)
- **FACT** [mac-specific] Toolbox-provided controls: buttons, radio buttons, checkboxes, pop-up menus (pop-up menus covered in Ch 4). Not supported by the Toolbox but described: sliders, little arrows, outline triangle. Also covered: text entry fields and scrolling lists. (p. 204)
- **DO** [general] If you need to design your own controls, follow the guidelines in this chapter; control appearance and behavior are standardized. (p. 204)

### Standard Toolbox Controls

#### Buttons
- **FACT** [general] A button is a rounded rectangle named with text; clicking it performs the action described by its name. Buttons usually perform instantaneous actions, such as completing operations defined by a dialog box or acknowledging an error message. (p. 204)
- **FACT** [mac-specific] Button width is sized to fit its name; standard width for OK and Cancel buttons is 59 pixels; standard button height is 20 pixels. (pp. 204–205)

#### Button Behavior
- **DO** [general] When the user clicks a button, highlight (invert) it as visual feedback indicating which item was clicked. If you implement your own controlling mechanism for dialog/alert boxes, include this behavior. (p. 205)
- **FACT** [mac-specific] All alert boxes and modal dialog boxes using the ModalDialog procedure exhibit this behavior. For buttons activated by a keyboard sequence, the Dialog Manager inverts the button for eight ticks — long enough for the user to see the keyboard event took effect. (p. 205)
- **DO** [mac-specific] You must invert the Cancel button yourself when the user presses Command-period or Escape; the Dialog Manager does not handle these events. (p. 205)
- **FACT** [general] Tracking: if the mouse button is pressed over a button, it stays inverted until the mouse button is released or the pointer moves away; it tracks pointer movement while the mouse button is held, re-highlighting if the pointer returns; releasing with the pointer off the button does nothing. (p. 205)
- **DO** [general] Make the default button the one representing the action the user is most likely to perform, if that action isn't potentially dangerous. (p. 206)
- **DO** [mac-specific] Denote the default button with an additional border of three black pixels, separated from the button by a border of one white pixel. (In alert boxes, the Toolbox outlines the default button.) (p. 206)
- **DO** [general] When the user presses Enter or Return, respond as if the user clicked the default button. (p. 206)
- **DON'T** [general] Don't use a default button if the most likely action is dangerous (e.g., causes loss of user data). With no default button, Return/Enter has no effect and the user must explicitly click a button — this protects users from accidentally damaging work. Consider a safe default button such as Cancel. (p. 206)
- **DON'T** [general] Don't display a default border around any button if you use the Return key in text entry boxes; two behaviors for one key confuses users and makes the interface less predictable. (p. 206)
- **DO** [general] In addition to the action button(s), it's a good idea to include a Cancel button, which returns the computer to the state it was in before the dialog box appeared ("forget I mentioned it"). (p. 206)
- **DO** [mac-specific] Always map Command-period and Esc to the Cancel button. These, plus Return and Enter, are accelerator keys that let the user respond quickly to a dialog or alert box. (p. 206)
- **DON'T** [general] In general, don't assign other keyboard equivalents to buttons; if you do for very frequently used buttons, follow the Keyboard Equivalents guidelines in Ch 4 (p. 128). (p. 206)

#### Button Names
- **DO** [general] Whenever possible, name a button with a verb describing the action it performs; limit names to one word whenever possible; never use more than three words. (p. 206)
- **DO** [general] Use caps/lowercase (title) capitalization: capitalize every word except articles (a, an, the), coordinating conjunctions (and, or), and prepositions of three or fewer letters; always capitalize first and last words. (Rules detailed in the Apple Publications Style Guide.) (p. 206)
- **FACT** [mac-specific] Button names usually appear in 12-point Chicago. An unavailable button appears dimmed: on black-and-white monitors the button and name are dithered to 50 percent gray; on color systems dimmed items appear in true gray. Chicago is designed to display well in all states including dithered and gray; other fonts such as Geneva are rendered illegible when dithered. (p. 207)
- **DO** [general] If a button displays another dialog box, use the ellipsis character in its name. Don't include the ellipsis if the dialog box only asks users to confirm their actions. (p. 207)
- **FACT** [general] The most appropriate situation for a second dialog box is when a modeless dialog box needs additional information on a limited basis to complete an action (see "Stacking Modal Dialog Boxes," Ch 6, p. 192, on dangers of dialogs that generate more dialogs). (p. 207)
- **PRINCIPLE** [general] Users read dialog text until it becomes familiar, then rely on visual cues such as button names or positions. Specific names (Save, Quit, Erase Disk) let users identify and click the correct button quickly and are often clearer than OK, Yes, No. (p. 207)
- **DO** [general] If the action can't be condensed into a word or two, OK/Cancel or Yes/No may serve; if you use these generic words, phrase the dialog text so the action the button initiates is clear. (p. 207)
- **DO** [general] Use Cancel for the button that closes the alert/dialog and returns the application to its prior state. Cancel means "dismiss the operation I started, with no side effects" — not "I've read this dialog box" or "stop what's going on regardless." (p. 207)
- **PRINCIPLE** [general] Ideally never put users in a situation where they can't return to the state before an operation began; if unavoidable, use OK or Stop instead of Cancel. (p. 208)
- **DO** [general] Use Done instead of OK for a button that closes the dialog and accepts all changes made while it was displayed, especially in dialogs where the user can define more than one item (e.g., field names) without closing; naming it OK could be confused with an action button like Add Field that accepts changes but doesn't close. In such dialogs it is often unreasonably difficult to return to the prior state, so there is no Cancel button. (p. 208)
- **DO** [general] Use Stop for a button that halts an operation midstream while accepting possible side effects (may leave partial results intact), whereas Cancel always returns to the previous state. It's appropriate to change a button from Cancel to Stop mid-operation if you can determine when it's no longer possible to cancel (e.g., progress indicator for an insert operation keeps text already inserted). (pp. 208–209)
- **DO** [general] In an alert box that requires confirmation, name the button with a word describing the result of accepting the message (e.g., "Revert to the last saved version of this document?" → button "Revert," not "OK"). (p. 209)
- **PRINCIPLE** [general] A modal dialog box usually cuts the user off from the task, so they can't see the effect of choices until dismissing it and may have to repeat the whole operation. For better feedback, any selection in a modal dialog box should immediately update the document contents, or provide a sample area in the dialog showing what the choices will do. With immediate updating, OK means "accept this change" and Cancel means "undo all changes done by this dialog box." (p. 209)
- **DON'T** [general] Apply buttons (approximating immediate update/sample area) confuse the meaning of OK and Cancel and are not recommended. (p. 209)
- **DO** [general] If you must use an Apply button in a modal dialog, include a Cancel button: Cancel undoes the results of Apply and dismisses the dialog; OK dismisses and applies the settings even if Apply wasn't clicked. The user must always be able to undo any actions caused by the dialog box. (p. 209)

#### Radio Buttons
- **FACT** [general] A radio button displays an on/off setting and is part of a group in which only one button can be on at a time (mutually exclusive, like car radio buttons). The active setting has a dot in the middle; clicking one turns off whichever was on. (p. 210)
- **DON'T** [general] Radio buttons never initiate an action. (p. 210)
- **DO** [general] A set should contain two to approximately seven items (some sets slightly larger); always at least two per set. (p. 210)
- **DO** [general] Each group usually has a label identifying the kind of choices; usually each button has a label identifying what it does. For a group representing a range of incremental options, only the buttons at each end are labeled. Labels can be a few words or a phrase. (p. 210)
- **DON'T** [general] A set of radio buttons always has the same choices; it is never dynamic, changing contents depending on context. (p. 210)
- **FACT** [general] The user can click the button itself or its text label to activate it. Radio buttons represent related but not necessarily opposite choices (e.g., left aligned / right aligned / centered). (p. 210)
- **DO** [general] When more than one group is visible, make groups visually separate; sometimes it's useful to draw a dotted line around a group to separate it from other elements (example: General Controls panel). (p. 211)

#### Checkboxes
- **FACT** [general] A checkbox is a square with label text; clicking selects/deselects it; on shows an x in the box, off is empty. Checkboxes act like toggle switches and are independent of each other even when offering related options; any number can be on at once. (pp. 211–212)
- **DO** [general] Use checkboxes to indicate one or more options that must be either off or on. You can have one checkbox or as many as you need. (pp. 211–212)
- **DO** [general] Group related checkboxes and separate the groups from other groups of checkboxes and radio buttons. (p. 212)
- **DO** [general] Each checkbox has a label, which should imply two clearly opposite states (e.g., "Read-Only": off clearly means read/write). Labeling unambiguously can be very difficult. (p. 212)
- **DO** [general] If you can't find a label that clearly implies its opposite state, consider radio buttons instead — two labels clarify the states. Don't choose a checkbox just because one item takes less space than two; the result may be ambiguous. (p. 213)
- **PRINCIPLE** [general] A single checkbox for two options makes the user think explicitly about the option's significance and emphasizes the visible choice. Example: the System 7 Find dialog chose an "all at once" checkbox over radio buttons ("all at once"/"one at a time") partly to reduce visual clutter, but compellingly because it emphasized the choice — unchecked is the normal one-at-a-time behavior, so users focus on the choice when they want Find to behave differently. (p. 213)

### Controls Not Supported by the Macintosh Toolbox
- **FACT** [mac-specific] Sliders, little arrows, and the outline triangle are not supported by the Toolbox; implement them where necessary per these descriptions. (p. 214)

#### Sliders
- **FACT** [general] A slider (sometimes called a dial) displays the range of values, magnitude, or position of something; an indicator notes the current setting; some sliders let users move the indicator to alter the value. Sliders can be analog or digital devices displaying values graphically. (p. 214)
- **DO** [general] Include meaningful labels indicating the range and direction of the slider. Example: Speaker Volume slider (0–7) would be clearer with labels stating loudness in relative terms; the bottom could be labeled "Flash Menu Bar." Such labeling substantially improves comprehensibility. (p. 214)
- **DO** [general] Give clues about the direction the indicator moves and how it relates to the control; most people assume moving up a vertical slider increases the value, but clarify with graphics or words (e.g., brightness symbols at each end). (p. 215)
- **DON'T** [general] Don't use a scroll bar when you mean a slider. Use scroll bars only for the relative position of the visible portion of a document and in scrolling lists; using a scroll box to change a setting confuses the element's meaning and makes the interface inconsistent. (p. 215)

#### Little Arrows
- **FACT** [general] Little arrows: two arrows pointing in opposite directions, used to increase or decrease values in a series. Has a label specifying the content it relates to; the value appears in a box, often a type-in box so the user can type a value instead. (p. 216)
- **FACT** [general] Clicking an arrow changes the value by one unit; pressing it changes the value continuously until release; the arrow highlights while clicked/pressed for feedback. The unit of change depends on content (e.g., years increment one year at a time). (p. 216)
- **DO** [general] If possible, indicate what to expect from the up and down arrows (e.g., whether up changes 2055 to 2056 or 2054 may not be obvious). (p. 217)
- **FACT** [general] Little arrows work best with numbers where it's obvious up means 1 more and down means 1 less than the current value. (p. 217)

#### Outline Triangles
- **FACT** [mac-specific] The Finder's outline triangle appears in list views next to folders that contain documents; clicking it displays the folder's contents without opening it, and the triangle rotates to point downward, indicating the contents are listed. (p. 218)

### Other Elements for User Interaction
- **FACT** [general] Text entry fields and scrolling lists are elements users interact with to provide information; they aren't necessarily controls. (p. 218)

#### Text Entry Fields
- **FACT** [general] A text entry field (editable text field) is typically a rectangular box in a dialog where the user enters text to identify something (e.g., document name in Save As). (p. 219)
- **DO** [general] Non-text applications may not need full text editing, but whatever level you implement must be upward compatible with full text-editing capabilities. (p. 219)
- **FACT** [mac-specific] Simplest implementation: TextEdit, or the Dialog Manager (which uses TextEdit). (p. 219)
- **DO** [general] Implement: select the whole field and type a new value; delete text; select a substring and replace it; double-click to select a word; Undo, Cut, Copy, Paste, Clear (per "The Edit Menu," Ch 4, p. 109). Optionally implement intelligent cut and paste (TextEdit doesn't provide it; see Ch 10, p. 301). (p. 219)
- **DO** [general] Even minimal-editing applications should perform appropriate edit checks (e.g., digits-only field → alert if nondigits typed, such as reminding that letters l and o can't substitute for numerals 1 and 0). Alternatively, check validity when the user is through typing — i.e., when the user clicks anywhere outside the field or presses Return, Enter, or Tab. (p. 220)

#### Scrolling Lists
- **FACT** [general] A scrolling list combines a list of items (e.g., document names in the standard file dialog) and a scroll bar for seeing items not currently visible. Box size often depends on available space; the list can contain as many items as necessary. (p. 220)
- **DO** [general] When item text is too long, eliminate text in the middle and insert ellipsis points, preserving the beginning and end; users often add version numbers at the end of names, so truncating the end loses context and forces guessing among similarly-starting names. (p. 221)
- **FACT** [general] Users can click to select, use multiple-selection techniques (Shift-click), scroll without selecting, open folders in the list with standard techniques, and use keyboard navigation (Ch 6, p. 198) to select items. (p. 221)
- **DON'T** [general] Scrolling lists are not appropriate for choices in a limited range: the full range isn't visible at once, so users have difficulty understanding the scope of choices. Sliders work very well for displaying a limited range and letting users choose within it. (p. 221)

## Chapter 8 — Icons

### (Chapter introduction)
- **FACT** [general] Icons are graphic representations of objects such as documents, storage media, folders, applications, and the Trash; they look like their real-world counterparts whenever possible. People can select, open, move, copy, and throw away icons. (p. 224)

### Why Icons Work
- **PRINCIPLE** [general] People often recognize pictures of things and understand them more quickly than verbal representations (e.g., studies show symbol traffic signs are more recognizable from a distance than word-only signs). (p. 224)
- **PRINCIPLE** [general] Symbols cross cultural and language barriers better than words (e.g., Olympics signage) and take up less space than words describing the same concept. (p. 225)
- **PRINCIPLE** [general] It's generally easier to recognize symbols across systems than to remember keyboard commands — a mailbox is recognizable even if of a different kind, whereas Control-M / Control-P / Control-S for mail on different systems must be memorized. (pp. 225–226)
- **PRINCIPLE** [general] Icons provide direct access to items: people can see a folder, open it, see its contents, or organize the desktop by grouping icons rather than remembering filenames and keeping lists; this contributes to clarity and aesthetic integrity. (p. 226)

### Limitations of Icons
- **FACT** [general] Designing an icon that conveys your message to most people can be difficult, partly because icons need context; e.g., a plain circle could be a circle tool, degree symbol, ball, or planet, but next to a baseball player it is clearly a baseball. (pp. 227–228)
- **FACT** [general] Most nouns (people, places, things) are simple to represent in icons; actions are much harder (e.g., how to depict "save"). (p. 228)
- **DO** [general] Represent actions with an icon in combination with text. Icons with label text are always more effective than either text or icons in isolation. (p. 228)
- **DO** [general] Sometimes another element is more appropriate than an unclear icon; e.g., text communicates error messages in dialog boxes more effectively than symbols. Sometimes text is the simplest way to convey a concept. (p. 228)

### Designing Effective Icons
- **PRINCIPLE** [general] All icon designs must work in the platform context: the desktop interface is based on an office metaphor with the desktop as primary workspace; build on it and diverge as little as possible. (For color icons, see Ch 9, p. 257.) (p. 229)

#### Use Appropriate Metaphors
- **DO** [general] Choose the appropriate metaphor: folders suit document storage because people store paper in folders; a kitchen canister (even though round like a disk platter) would require a major leap of logic. (p. 229)

#### Think About Worldwide Compatibility
- **DO** [general] Design icons to be localizable / with worldwide use in mind (e.g., substitute a post box for a mailbox in British system software). A worldwide icon is understood universally — e.g., the document icon, recognized despite different paper sizes and stock. (p. 230)
- **DON'T** [general] Icons shouldn't be gratuitously cute; humor typically doesn't translate to other cultures/languages. Don't use inside jokes or code-name pictures; replace development-time icons before shipping. Symbols and colloquial language are usually culturally dependent and may be meaningless or insulting elsewhere. (p. 230)

#### Avoid Text in Icons
- **DON'T** [general] Avoid text in icons whenever possible: it can be confusing and isn't localizable. (p. 230)
- **DO** [general] Do label icons (names) to help recognition and so they can be read to a person with a visual disability; every icon should have a name when shipped, though users can rename icons at any time. (p. 230)

#### Design for the Macintosh Display
- **DO** [mac-specific] Icons must look good at the current display resolution: use straight lines and 45-degree angles; curves and other angles make edges appear jagged. (p. 231)
- **FACT** [mac-specific] 3-D effects are difficult because they need shading and more angled lines; a large percentage of users have black-and-white monitors where complex shading may not display well. If you attempt 3-D effects, have a professional visual designer work on the design to ensure aesthetic integrity and compatibility. (p. 231)

#### Use a Consistent Light Source
- **DO** [mac-specific] The Macintosh light source always comes from the upper-left corner, so icons and other elements have drop shadows on the lower right; use it consistently so shading is consistent throughout the interface (inconsistent light sources/drop shadows shown as wrong). (p. 232)

#### Optimize for Your Target Display
- **DO** [general] Optimize the design for the display on which it will most often be seen; e.g., for games that run only on 4-bit and black-and-white monitors, choose colors from the 4-bit palette rather than scaling down from an 8-bit version. (p. 232)

#### Maintain a Consistent Visual Appearance in an Icon Family
- **DO** [general] Maintain a close visual relationship among all family members; color versions should resemble black-and-white versions so users recognize elements across all monitor types (users may have several monitors and computers). The icon should look consistent when the user changes bit depth or moves it between color and B&W monitors. (p. 233)
- **PROCESS** [mac-specific] Design the large (32-by-32 pixel) icon first, then adapt to the small icon; you may leave out inessential details in the small version but it shouldn't look significantly different. Starting from the large icon works better than starting from the small. (p. 233)

#### Use Icon Elements Consistently
- **DON'T** [general] If an existing shape exists for an icon element, don't change it; don't invent new designs for entities with standard system designs (folders, documents). People assume different shapes have different meanings and may read in meaning where none is intended; users learn what elements represent when used consistently. (p. 233)
- **DO** [mac-specific] The Macintosh computer icon is the same in the Finder, Application menu, and System Folder icon; unless representing a different model, use the Macintosh Classic icon to represent the Macintosh computer. (pp. 233–234)

### The Finder Icon Family
- **FACT** [mac-specific] For each icon provide an entire icon family: large (32-by-32) and small (16-by-16) icons, each in black and white (1-bit), 4-bit color, and 8-bit color, plus an icon mask for each size. The Finder uses the mask to cut out space on the desktop for displaying the icon. (p. 234)
- **FACT** [mac-specific] 32-by-32 icons appear on the desktop and in Finder windows with View "by Icon." The 16-by-16 icon appears as the Application menu's title when your application is active, next to the application's name in the Application menu, and in Finder windows with "by Small Icon." (p. 234)
- **FACT** [mac-specific] You can also provide icons for other entities your application creates (custom document icons, preferences file icons, stationery icons). The entire group you distribute is a suite of icons, comprising the families for each type. (p. 235)
- **FACT** [mac-specific] A monitor displays the highest-quality icon its screen allows. Table 8-1 (Icon display on monitors of different bit depths): (p. 235)

  | Icon set provided | 8-bit color monitor | 4-bit color monitor | Black-and-white monitor |
  |---|---|---|---|
  | 8-bit, 4-bit, B&W icons | 8-bit icon | 4-bit icon | B&W icon |
  | 8-bit, B&W icons | 8-bit icon | B&W icon | B&W icon |
  | 4-bit, B&W icons | 4-bit icon | 4-bit icon | B&W icon |
  | B&W icon only | B&W icon | B&W icon | B&W icon |

- **FACT** [mac-specific] See "Finder Interface" in Inside Macintosh: Macintosh Toolbox Essentials for the icons you provide and creating a bundle resource. (p. 236)

### An Icon Design Process
- **FACT** [general] This is a process used at Apple; you may work differently, but the section contains important principles for effective icons. (p. 236)
- **PRINCIPLE** [general] You can't design one icon in a family in isolation; all sizes and color depths are incarnations of the same icon, so the basic design must work for all. Be flexible; icon design is iterative — you may need to redesign one version when it doesn't translate well to another. (p. 236)
- **DO** [general] Icons for familiar hardware (printer, disk drive) should resemble the hardware as closely as possible; desktop entities (document, folder) should resemble their physical-world counterparts. (p. 236)
- **PROCESS** [general] For conceptual entities (network, memory): make the icon representative of the software's function; if the function is complex, think how you'd explain it to a non-computer user and generate images from the terms and analogies you use. (p. 236)
- **DON'T** [general] Basing an icon on a product name is risky: names and thus icons often aren't localizable (e.g., "extension cord" for extensions is meaningless in other languages), and product names are often finalized late, leaving little design time. (p. 236)
- **DO** [general] Another approach is making the icon look like the distinctive window that results from opening it — but be very careful that all your icons don't look like miniature windows. (p. 237)
- **DO** [general] It's often easiest to represent objects (nouns) rather than actions (verbs) — e.g., deleting is represented by a trash can. Thinking of an object representative of the function is the key to good conceptual design; weigh each image's pros and cons for your audience before deciding. (p. 237)
- **PROCESS** [mac-specific] Suggested steps (p. 237):
  1. Design the black-and-white version of the large (32-by-32) icon (see "Black-and-White Icons").
  2. Colorize it in 8-bit color using the Apple icon colors palette (p. 240; see also Ch 9 "Design for Black and White First," p. 263).
  3. Translate the 8-bit version into 4-bit color; if appropriate 4-bit colors aren't available, go back to step 2 and swap colors in the 8-bit version. A dithered pattern of two colors can create the illusion of a new color for the 4-bit icon.
  4. Create the mask.
  5. Create matching small (16-by-16) versions of the B&W, 8-bit, and 4-bit icons.
  6. View the family on different desktop backgrounds and with effects such as selection and labeling.
  7. Do usability testing: the target audience understands the icons, doesn't confuse them with others, and identifies them as a family.
  ResEdit is useful for steps 3, 4, and 6.

### Black-and-White Icons
- **DO** [mac-specific] Begin with the black-and-white icon; generally use a one-black-pixel outline for the border. (p. 238)
- **DO** [general] Use a minimal number of black pixels so the icon looks noticeably different when selected — the Finder inverts black and white pixels for the selected appearance. Too much black or 50 percent gray makes the selected version not appear significantly different. (p. 238)

### Color Icons
- **FACT** [mac-specific] System software ships with full-color icons for color monitors; your application can also provide color icons. (p. 238)
- **DON'T** [general] Don't design a color icon substantially different from the black-and-white icon. (p. 239)
- **DO** [mac-specific] When adding color, keep the one-pixel black outline and other black lines and fill the icon with color; coloring or graying the outline makes the icon less distinct on the desktop. (p. 239)
- **PRINCIPLE** [general] Users can change desktop background color and pattern, so the icon may not be shown against the background you designed on; check it against different backgrounds (ResEdit 2.1+ supports this, incl. B&W and various bit depths). (p. 239)

### Icon Colors

#### The Apple Icon Color Set
- **FACT** [mac-specific] 34 colors out of the standard 256-color palette are used for system-software icon design (Figure 8-23 marks them). In ResEdit 2.1+, the Finder icon family editor's Color menu > Apple Icon Colors sets the palette to these 34 colors. (p. 240)
- **PRINCIPLE** [general] The set was chosen to be subtle: subdued colors avoid a "circus" effect; with too many of the same types of colors people can't discern what is important as easily. (p. 240)
- **FACT** [mac-specific] Ramps based on the initial colors provide shading/blending; some light colors are included for large areas; Apple logo colors are included for strong Apple identification. (p. 240)
- **DO** [mac-specific] Use the very bright Apple logo colors sparingly. Colors can be combined in dithered patterns for additional effects. (p. 240)
- **PRINCIPLE** [general] Limiting colors creates consistency: with at least 120 system icons, using arbitrary colors from 256 would look disparate; 34 colors make system icons look like they belong together. "In a design scheme that is so large, fewer colors look better." (p. 241)

#### Degradation of the Color Set Across Monitors
- **FACT** [mac-specific] If default color table colors aren't available, system software degrades gracefully: first tries to match 8-bit colors; if it can't, displays your 4-bit icon; if 4-bit colors can't be found/matched, displays black and white. It won't substitute colors that aren't visually close. (p. 241)
- **DO** [mac-specific] If you choose colors other than the 34, use them for detail, not for essential parts of windows or icons. (p. 241)

#### Selection Mechanism for Color Icons
- **FACT** [mac-specific] A selected color icon decreases in brightness (appears darker). On a color monitor a B&W icon turns gray when selected; on a B&W monitor it uses reverse video. (p. 241)
- **DO** [mac-specific] Use light colors for large areas so selected items look distinct. Only the 34 icon colors get darkened on selection, so an icon using other colors in large amounts won't look selected. (p. 241)

#### Color Labeling Mechanism for Color Icons
- **FACT** [mac-specific] Labeling tints color icons toward the label color the user chooses from the Label menu; supporting this required limiting icon colors. Using the 34 colors doesn't guarantee labeled icons look good, only that they look labeled; tinting applies only to the 34 colors, so other colors won't look labeled. (p. 242)

#### Anti-Aliasing
- **FACT** [general] Anti-aliasing smooths angular or curved lines by coloring pixels on jagged edges; change pixel color where you see a visual break in the outline of the B&W icon. (p. 243)
- **DON'T** [mac-specific] The Finder uses only one mask per size, so all icons in the family must have the same outline shape: when anti-aliasing, don't add pixels or shadows to the outline shape of color icons. The Finder uses the mask for alignment and transformation effects, so mask and icons must match. (p. 244)
- **DON'T** [general] Too much anti-aliasing makes icons smooth but fuzzy; the desktop relies on crisp icons. Gray outlines create fuzziness, and people perceiving fuzziness may think something is wrong with their eyes or display — avoid if at all possible. (p. 244)

### Small Icons
- **FACT** [mac-specific] Without a 16-by-16 icon, the Finder algorithmically shrinks the 32-by-32 icon, typically creating black areas and less pleasing results; providing one lets you optimize by removing pixels. (p. 244)
- **DO** [general] Preserve as many graphical elements as possible — the same icon in a smaller size. Remove some pixels to reduce clutter, but don't eliminate significant elements or the small version may look different. (p. 244)
- **PROCESS** [general] Verify a small icon by trying to design a large icon from it; if the result differs from the original large icon, redesign the small icon to incorporate the original's key elements. If you have difficulty judging consistency, consult a graphic design specialist to design or review icons. (p. 245)

### Default and Custom Icons
- **FACT** [mac-specific] You can provide custom icons for your application, documents, and files; otherwise the Finder displays default icons in most cases. There are no default icons for preferences files or control panels, so you must provide these. (p. 245)
- **PRINCIPLE** [general] Create consistent sets: related icons should look related so users can identify and locate them. Each type of icon family should look like a class of objects (all document-related icons look like documents); the product's suite of icons should share a common appearance identifying them with your product. (p. 245)

#### Application Icons
- **FACT** [mac-specific] The default application icon uses a tilted document page (representing the documents the application creates, establishing a relationship) and a hand. (p. 246)
- **DO** [mac-specific] It's best to be consistent; if you must differ from the default shape, use one of the standard application icon elements — the page or the hand. (p. 246)
- **DO** [general] Customize by adding graphics that convey what the application does; if none represent the overall function, company identification is OK, but a logo is limiting since you'll likely make more than one application and want a distinct icon for each. (p. 246)
- **DON'T** [general] Don't design an application icon completely unrelated to the basic application shape; people lose the visual clues identifying it as an application (bad examples give little information though "fun to look at"). (pp. 246–247)

#### Document Icons
- **FACT** [mac-specific] The document icon is a page outline with turned-down upper-right corner, evoking a piece of paper. (p. 247)
- **DO** [general] Customize the document icon to relate to the application icon by adding the same graphics, or add graphics indicating the content; company identification is OK. (p. 247)
- **DON'T** [general] Don't change the document icon's shape unless the document is fundamentally different from most documents (e.g., a stack — a metaphor for a stack of index cards). (p. 247)
- **FACT** [mac-specific] Conventions: text-only/primarily text documents use broken lines on the page; page layout documents use a filled rectangle and broken lines (text + pictures); graphics documents use geometric shapes or graphics tools (e.g., paintbrushes); 'PICT' files are represented by a circle, a square, and a triangle — use this symbol for that type. Figure 8-35 shows acceptable (your content, your logo) vs. unacceptable (nonstandard shape) customizations. (p. 248)

#### Stationery Pad Icons
- **FACT** [mac-specific] A stationery pad is a template with standard contents; opening it opens a new document with the same contents. Its icon is a page outline with the lower-right corner turned up and a second page visible behind. (p. 248)
- **DO** [mac-specific] Customize by adding graphics to the page; it should look just like your document icon except for the second page and the turned-up lower-right corner. (p. 249)

#### Query Document Icons
- **FACT** [mac-specific] Query documents contain instructions to get data out of or into a database; icon is a document page with a database element attached at its lower right. (p. 249)
- **DO** [mac-specific] Customize by adding graphics to the page; maintain the outline and the volume symbol representing the database. (See Inside Macintosh: Interapplication Communication, Data Access Manager.) (p. 249)

#### Edition Icons
- **FACT** [mac-specific] An edition is a file created when the user chooses Create Publisher from the Edit menu; icon is a horizontal rectangular outline. (p. 250)
- **DO** [mac-specific] Customize by putting a different graphic inside the rectangle; maintain the horizontal orientation and the double-dotted line that identify it as an edition. (p. 250)

#### Preferences Icons
- **DO** [mac-specific] If you supply a preferences file or create one after the user stores settings, you need to create an icon for it; these often contain document icons with radio buttons. (p. 250)

#### Extension Icons
- **FACT** [mac-specific] Extensions add a feature or capability to the OS; the icon looks like a puzzle piece. Customize by adding a graphic; the piece can be horizontal or vertical with the protruding part facing any direction. (pp. 250–251)
- **DO** [mac-specific] Exception: Chooser extension icons (shown in the Chooser, giving a visual idea of the service) should look as much as possible like the devices they represent (e.g., LaserWriter, ImageWriter, StyleWriter). (p. 251)

#### Control Panel Icons
- **FACT** [mac-specific] The control panel icon is a square with a slider (the slider also appears on the Control Panels folder); add a graphic to customize; slider may be horizontal or vertical. (p. 251)

#### Movable Resource Icons
- **FACT** [mac-specific] Fonts, keyboard layouts, and sounds (movable resources) have default icons that look like a document icon reversed in orientation. Users install by dragging to the System Folder icon; remove by opening the System file (or Font Folder) and dragging the icon out. TrueType font icons show a character in three sizes; bitmapped fonts a single character. Opening a font icon shows a sample window. Sound icons have a speaker symbol; opening plays the sound. (pp. 252–253)

#### Keyboard Icons
- **FACT** [mac-specific] A keyboard icon represents a localized keyboard layout or input method; appears in the Keyboard menu and Keyboard control panel. Developers of keyboards, input methods, script systems, or keyboard resources must provide a 16-by-16 icon in 1-bit and 4-bit color; otherwise the system provides a default. (p. 252)
- **FACT** [mac-specific] Keyboard icons are a special case with different design rules, applying only to keyboard icons. (p. 253)
- **DO** [mac-specific] Use a solid symbol for a layout for a region larger or smaller than one representable by a country/province flag (e.g., a diamond for the Roman Script System used in the US, Central and South America, Australia, New Zealand, most of Europe). Use the flag of a country/province if the layout is used primarily there (e.g., Union Jack for UK), with the colors that appear on the nation's flag. (p. 253)
- **DO** [mac-specific] You can add a visual indicator for a modification: a superscript diamond indicates a QWERTY transliteration (mapping of a language's sounds to the Roman layout). Examples include "U.S. modified," comma/period decimal separator variants. (p. 254)
- **DO** [mac-specific] For B&W flag icons use black and a 50 percent gray pattern (best contrast and legibility); to avoid confusion between similar flags use Table 8-2 pattern substitutions: (p. 254)

  | Color | Pattern |
  |---|---|
  | Black or blue | Black |
  | Red | 50 percent gray |
  | Light blue | 25 percent gray |
  | Green | Diagonal stripes |
  | White or yellow | White |

- **FACT** [mac-specific] References: "The Keyboard Menu" (Ch 4, p. 125), Inside Macintosh: Text; "Finder Interface" in Inside Macintosh: Macintosh Toolbox Essentials for displaying custom icons and associating them via the bundle resource. (p. 255)

## Chapter 9 — Color

### (Chapter introduction)
- **PRINCIPLE** [general] Apple's goal in adding color is to enhance meaning, not just to color things for aesthetics; used carefully, color can be a valuable additional channel of information. (p. 258)
- **PRINCIPLE** [general] Ultimately, color is the domain of the user: the user should control color in most cases, modifying or removing any default color scheme your application uses. Implementing color successfully requires understanding its complex issues. (p. 258)

### Color Design of Standard Interface Elements
- **PRINCIPLE** [general] Color distinguishes the active window and enhances window-frame controls. Color in the interface should help users focus on their work, not draw attention to the interface itself; in general color makes the interface more visually pleasing. (p. 258)

#### Windows and Dialog Boxes
- **FACT** [mac-specific] System 7 windows/dialogs are designed for aesthetic consistency from B&W to 8-bit color. On color monitors, color and shades of gray are added to frames and controls; the window background remains white on all systems; title-bar racing stripes and scroll bars are gray; close box, size box, zoom box, and scroll box are colored to make them more apparent; inactive window borders are gray and recede, so the active window's black frame emphasizes its front position. Dialogs may have a colored frame with black radio buttons and text. (pp. 258–259)
- **DO** [mac-specific] Use the standard window and control definition functions so your windows match standard appearance. If you create your own windows, use the standard window color table and these guidelines. Users can change window/dialog colors via the Color control panel; the default window color table keeps your colors consistent with those choices. The Palette Manager can associate a color palette with a window definition. (p. 259)

#### Menus
- **DON'T** [general] In general, the only use of color in menus should be in menus used to choose colors. Color could also be useful for directing choices in training/tutorial materials (e.g., one color leads a user through a lesson). (p. 260)
- **DO** [mac-specific] On color screens use true gray wherever a 50 percent gray pattern was previously used — in menus, for dotted separator lines and dimmed menu items. (p. 260)

#### Pointers
- **DO** [general] The pointer should always be visible; when selecting and choosing it should remain black — a color pointer might not be visible over different colored backgrounds and gives no extra information. When drawing or typing in color, the drawing or text-insertion pointer can appear in the color being used. (p. 260)
- **DON'T** [general] Except for multicolored paintbrush pointers, the pointer shouldn't contain more than one color at once, since it's hard to distinguish small areas of color. (p. 260)
- **DO** [general] Ensure the pointer can be seen on a background of a similar color, by changing pointer color to contrast or outlining it with a one-pixel contrasting color. (p. 260)

#### Highlighting and Selection
- **FACT** [mac-specific] Most things (menu items, icons, buttons) highlight when selected by reversing background with the bits; on B&W screens, white↔black. On color screens colors are darkened, not reversed (green becomes darker green). (p. 260)
- **DON'T** [general] With Color TextEdit the user can set the text highlight bar color to something other than black; the user can change the setting — your application should never change it. Default highlight color is always black. (p. 260)

### Color Application Guidelines
- **PROCESS** [general] First task in a color design: study your users. If users assign colors to data or create color graphics, look at how people already use color in their work; for a graphic design tool consider visiting graphic artists, look at their tools and organization, and construct tool and color palettes matching how people use colored pencils or paint sets. (p. 261)
- **DON'T** [general] Avoid the engineer or hardware model of color; translate what you know into what users expect. Most users won't understand numeric hue, saturation, and brightness values, but will understand a tool offering ranges of color expressing them. Think about how users understand color rather than accurately representing the computer's model. (p. 261)

#### Match Complexity to the Level of User
- **DO** [general] Build tools easy for novices without limiting experts — e.g., several preset color sets that novices can set and choose from in a palette, plus a way for experts to create their own sets including mixing custom colors (Figure 9-3: color palette vs. custom color mixing tool). (pp. 261–262)

#### Design for the Macintosh
- **DO** [general] Standard and custom elements must fit the platform framework; follow platform design guidelines and don't imitate other vendors' designs. (p. 262)
- **FACT** [mac-specific] The Macintosh has a light source at the upper-left and a two-dimensional appearance; designs must be compatible with black-and-white designs, the basis of the interface, since many users have only B&W displays. (p. 262)

#### Design for Black and White First
- **PROCESS** [general] Always design for black and white first, then colorize; this ensures the design looks good on all machines. (p. 263)
- **DON'T** [general] Don't use color as the only means of communicating important information; use color redundantly with other cues such as text labels, shape, location, pattern, or sound. Example: changing text color to indicate selection wouldn't translate to B&W monitors, and people with color-deficient vision wouldn't recognize it. (p. 263)
- **DON'T** [general] Keep black-and-white designs two-dimensional; don't mimic color effects such as shadows in B&W designs — it causes unnecessary visual clutter. (p. 263)
- **DO** [general] Maintain a close visual relationship between a B&W design and its colorized version so users recognize standard elements and icons across monitor types; the application should look consistent when bit depth changes or an icon/window moves from color to B&W. (p. 264)

#### Limit the Number of Colors
- **DO** [general] Use as few colors as possible: fewer colors means less flashing when the screen's color table (colors currently available for display) is updated during redrawing, and less visual clutter. (p. 264)
- **DO** [mac-specific] When designing in a graphics application, ensure colors are available in the system software default color tables (see Palette Manager in Inside Macintosh). (p. 264)
- **FACT** [mac-specific] Figure 9-6 example limited palette for art design — Cool palette: Blue light, Blue steel, Blue turquoise, Blue green, Green light, Green dark, Purple light, Purple. Warm palette: Red light, Sand, Brown, Brown dark, Gold, Gold dark, Orange dark, Brown tan. (No RGB values given in the text.) (p. 264)

#### Colors on Gray
- **DO** [general] Colors look best against neutral gray; colors stand out more if the background and surrounding areas are gray or black and white. (p. 265)

#### Beware of Blue
- **DON'T** [general] Light blue is the most difficult color to distinguish; avoid it for text, thin lines, and small shapes. Avoid adjacent colors that differ only in the amount of blue. (p. 265)
- **DO** [general] For things you want unobtrusive, such as grid lines, blue is the perfect color. (p. 265)

#### Small Objects
- **PRINCIPLE** [general] People can't easily distinguish colors in small areas; an object must be large enough to see its color without effort. If more than one color is used in a small object, differences must be obvious, not subtle, especially when conveying significant information. (p. 265)

#### Color for Categorizing Information
- **DO** [general] If you use color to code categories (label or distinguish groups of items), limit color use elsewhere in the application. Best solution: give the user a small initial selection of distinct colors — four to seven — and the ability to change them or add more. (p. 265)

## Coverage log
Headings encountered, in order (book page in parentheses):
1. Chapter 7 — Controls (intro) (p. 204)
2. Standard Toolbox Controls (p. 204)
3. Buttons (p. 204)
4. Button Behavior (p. 205)
5. Button Names (p. 206)
6. Radio Buttons (p. 210)
7. Checkboxes (p. 211)
8. Controls Not Supported by the Macintosh Toolbox (p. 214)
9. Sliders (p. 214)
10. Little Arrows (p. 216)
11. Outline Triangles (p. 218)
12. Other Elements for User Interaction (p. 218)
13. Text Entry Fields (p. 219)
14. Scrolling Lists (p. 220)
15. Chapter 8 — Icons (opener p. 223; intro p. 224)
16. Why Icons Work (p. 224)
17. Limitations of Icons (p. 227)
18. Designing Effective Icons (p. 229)
19. Use Appropriate Metaphors (p. 229)
20. Think About Worldwide Compatibility (p. 230)
21. Avoid Text in Icons (p. 230)
22. Design for the Macintosh Display (p. 231)
23. Use a Consistent Light Source (p. 232)
24. Optimize for Your Target Display (p. 232)
25. Maintain a Consistent Visual Appearance in an Icon Family (p. 233)
26. Use Icon Elements Consistently (p. 233)
27. The Finder Icon Family (p. 234) [incl. Table 8-1]
28. An Icon Design Process (p. 236)
29. Black-and-White Icons (p. 238)
30. Color Icons (p. 238)
31. Icon Colors (p. 240)
32. The Apple Icon Color Set (p. 240)
33. Degradation of the Color Set Across Monitors (p. 241)
34. Selection Mechanism for Color Icons (p. 241)
35. Color Labeling Mechanism for Color Icons (p. 242)
36. Anti-Aliasing (p. 243)
37. Small Icons (p. 244)
38. Default and Custom Icons (p. 245)
39. Application Icons (p. 246)
40. Document Icons (p. 247)
41. Stationery Pad Icons (p. 248)
42. Query Document Icons (p. 249)
43. Edition Icons (p. 250)
44. Preferences Icons (p. 250)
45. Extension Icons (p. 250)
46. Control Panel Icons (p. 251)
47. Movable Resource Icons (p. 252)
48. Keyboard Icons (p. 252) [incl. Table 8-2]
49. Chapter 9 — Color (opener p. 257; intro p. 258)
50. Color Design of Standard Interface Elements (p. 258)
51. Windows and Dialog Boxes (p. 258)
52. Menus (p. 260)
53. Pointers (p. 260)
54. Highlighting and Selection (p. 260)
55. Color Application Guidelines (p. 261)
56. Match Complexity to the Level of User (p. 261)
57. Design for the Macintosh (p. 262)
58. Design for Black and White First (p. 263)
59. Limit the Number of Colors (p. 264)
60. Colors on Gray (p. 265)
61. Beware of Blue (p. 265)
62. Small Objects (p. 265)
63. Color for Categorizing Information (p. 265)
64. Chapter 10 — Behaviors: opener page only (p. 267; keyboard illustration text noise, no guideline content) — belongs to the next chunk.

Notes: No Chapter 6 dialog-box tail text is present; file begins at the Chapter 7 opening page (p. 204). Margin labels in the source (e.g., Direct Manipulation, Feedback and Dialog, Forgiveness, Consistency, WYSIWYG, Metaphors, Accessibility, Aesthetic Integrity, Knowledge of Audience, User Control) are cross-references to the book's design principles and were treated as layout noise. Page 222 and 256 (blank/opener verso) carry no text in this chunk. The chunk gives no RGB values for any color palette.

Final line read: 3508 of 3508 (EOF).
