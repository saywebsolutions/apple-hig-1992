# Macintosh Human Interface Guidelines (1992) — Distilled: Chapter 4, Menus

Source chunk: `chunks/B_menus.txt` (3880 lines). Note: this chunk begins at the Chapter 4 opener; no separate "Part 2" introductory text is present in the file. Its last lines are the Chapter 5 ("Windows") title page, which is out of scope here.

## Chapter 4 — Menus

### Introduction

- **FACT** [general] The chapter covers pull-down, scrolling, hierarchical, and pop-up menus, plus palettes and tear-off menus: how they look and behave, how to word menu items, which symbols can appear in menus, what goes in the standard menus, and the standard keyboard equivalents. (p. 50)
- **FACT** [general] Menus present lists of menu items: commands, attributes, or states. The user can browse a menu or choose an item from it. (p. 50)
- **FACT** [mac-specific] Pull-down menus live in the menu bar. Hierarchical menus have submenus that descend from pull-down menu items. Some menus can be torn off the menu bar to become palettes. Pop-up menus usually appear in dialog boxes. Implementation details are in *Inside Macintosh: Macintosh Toolbox Essentials*. (p. 50)
- **PRINCIPLE** [general] Actions follow a fixed syntax: first select an object, then choose a command to act on it. The Finder and applications both work this way. (p. 50)
- **PRINCIPLE** [general] Menus rest on the principle of see-and-point. People don't have to remember command names, because they can see all the options at any time and choose any available one. (p. 52)
- **PRINCIPLE** [general] The menu bar supports perceived stability. It gives people a stable place to look for commands, and it stays at the top of the screen no matter what the user is doing. (p. 52)
- **PRINCIPLE** [general] The menu bar supports aesthetic integrity and visual clarity. Only the menu bar is visible until the user pulls down a menu, so people can focus on the screen's content and still reach the menus easily. (p. 52)
- **FACT** [mac-specific] Each application, each desk accessory, and the Finder has its own menu bar, holding the standard menus plus its own application-specific menus. (p. 52)

### The Menu Bar

- **FACT** [general] The menu bar runs across the top of the screen. It contains words and icons that act as the titles of the menus. (p. 52)
- **DO** [general] Keep the menu bar visible and always available. (p. 52)
- **DON'T** [general] Never let anything appear on top of the menu bar or hide it. (p. 52)
- **DO** [mac-specific] Always include the standard menus in the menu bar: Apple, File, Edit, Help, and Application. The Keyboard menu is an optional standard menu that appears when the user installs a script system other than the Roman Script System. (p. 52)
- **FACT** [mac-specific] The titles of the standard menus never change. The Apple, Help, Keyboard, and Application menus use icons as titles instead of words. (p. 52)
- **DO** [general] Between the standard menus, add only as many menus as your application really needs and as will fit on the smallest screen your application runs on. (p. 52)
- **DO** [general] Leave some room in the menu bar for localization and for menus added by third-party products such as utilities. (p. 52)
- **FACT** [mac-specific] The width of the menu bar depends on the size of the user's screen. Figure 4-3 shows menu bars on 19-inch, 13-inch, and 9-inch screens. (p. 53)
- **DO** [general] Keep your menu titles constant. Constant titles add to the user's sense of perceived stability and help users recognize applications when they switch between them. (p. 54)
- **DO** [general] For a menu title, use a word that reflects the category of commands in that menu. For example, the Edit menu holds commands that change ("edit") a document's contents. (p. 54)
- **DO** [general] When choosing menu titles, consider how long the words are in other languages, so the titles still fit in the menu bar in the longest localized case. (p. 54)
- **FACT** [mac-specific] *Guide to Macintosh Software Localization* lists standard menu titles for locales around the world. (p. 54)
- **DO** [general] Keep menu titles visible at all times. If every operation in a menu is currently unavailable, dim the title by drawing it in gray. The user can still open a dimmed menu and read the names of its operations. (p. 54)
- **PRINCIPLE** [general] The menu bar should always be visible, both as a visual anchor and as the way to reach the menus. (p. 55)
- **DO** [general] An application that shows screen-sized presentations may let the user hide the menu bar. If you do this, you must give the user a way to bring the menu bar back, such as a keyboard equivalent. That way must be clearly visible on screen and usable while the menu bar is hidden. For example, put a button labeled "Menu Bar" somewhere on the screen. (p. 55)

### Menu Behavior

- **PRINCIPLE** [general] To use a menu, people usually select an object and then choose a menu item. First they identify what to act on, then they specify the action. (p. 55)
- **FACT** [general] To open a menu, the user positions the pointer on a menu title and presses the mouse button. While the button is down, the application highlights the title and shows the menu. Nothing happens until the user chooses a menu item. (p. 55)
- **FACT** [general] People can look at menus without completing any action. Sometimes they scan menus to see what features exist. Sometimes they look for a command by context, such as "the third item with an ellipsis." Pull-down menus let people browse an application's features. (p. 56)
- **FACT** [general] While the mouse button is down, the user can move the pointer anywhere on the screen (except back into the menu bar) and the menu stays open. To close a pull-down menu, the user returns the pointer to the menu bar, or moves the pointer away from the menu and releases the button. (p. 56)
- **FACT** [general] To choose a command, the user drags down the list. Each item highlights as the pointer passes over it. When the user releases the button over a highlighted item, the item blinks briefly, the menu disappears, and the item's operation runs. (p. 56)
- **DO** [general] Keep the menu title highlighted until the operation is complete. When it is complete, return the title to its unhighlighted state. (p. 56)
- **DO** [general] While an operation started from a menu runs, give the user feedback about what is happening. Scale the feedback to the length of the operation:
  - For a short operation, show the animated watch cursor for immediate feedback. [mac-specific]
  - For a somewhat longer one, show a status dialog box.
  - For a long one, implement it asynchronously so it can run in the background.
  (p. 56)
- **PRINCIPLE** [general] People have built-in expectations about how long they want to wait for an operation. Give them feedback that shows the computer is still working. (p. 57)
- **DO** [general] People may switch to another application while waiting. They won't see a cursor change there, so a more visible form of feedback, such as a status dialog box, may be better. (p. 57)
- **FACT** [mac-specific] Example of choosing feedback timing by context, part 1: when a Find takes longer than about four seconds, the Finder shows a "Searching" dialog. People usually want to act on the result of a Find, so they wait rather than switch tasks. If a search takes more than a few seconds, extra feedback is good. (p. 57)
- **FACT** [mac-specific] Example, part 2: for Empty Trash, the Finder waits about eight seconds (twice as long as for Find) before showing the "Emptying Trash" dialog. Users may accept a longer wait because they usually aren't waiting to do something with the result. (p. 57)
- **DO** [general] If a menu item opens a window with editable text, such as a modal dialog box, make the menu bar active and enable the Edit menu and other appropriate menus. (p. 57)
- **DON'T** [general] Don't keep the title highlighted for the item that opened such a dialog box. As long as the user can use at least one menu, no title should stay highlighted. (p. 57)

### Menu Elements

- **FACT** [general] Menu elements include words or icons that name menu items, keyboard equivalents, dividers, and marks. (p. 58)
- **FACT** [general] Menu items usually apply to the current selection. Some apply to the whole document or window. (p. 58)
- **FACT** [general] Figure 4-8 labels the parts of a typical menu: menu title, command, divider, ellipsis character, dimmed (unavailable) command, and keyboard equivalent. (p. 58)

#### Menu Item Names

- **FACT** [general] There are two main categories of menu items: commands and attributes. Choose the part of speech for a name according to what the item does when chosen. (p. 58)
- **DO** [general] Name command items with verbs or verb phrases that state the action. For example, Save means "save my file" and Copy means "copy the selected data." Command names should fit a similar sentence. (p. 58)
- **DO** [general] Name an item that changes an attribute of the selected object with an adjective or adjective phrase that describes the change. Adjectives in menus imply an action. They should fit the sentence "Change the selected object or objects to …". For example: "Change the selected text to bold." (p. 59)
- **DO** [general] Use one-word item names when possible. (p. 59)
- **DO** [general] Capitalize the first letter of the first word of each command and the important words in phrases. The rules for capitalization and usage are in "Style" (p. 306, Chapter 11, "Language"). (p. 59)
- **FACT** [mac-specific] Menus created with the standard Toolbox menu definition show items in the system font. That is 12-point Chicago in the Roman system software. When multiple script systems are installed, the system font for the primary script depends on the localized system software. (p. 60)
- **FACT** [general] An unavailable menu item is drawn in gray letters and is not highlighted when the pointer moves over it. (p. 60)

#### Grouping Items in Menus

- **DO** [general] Make the items in a menu logically related to each other and to the menu title. (p. 60)
- **PRINCIPLE** [general] Grouping items breaks a menu up visually, so items are quicker to find. This adds visual clarity. (p. 60)
- **PRINCIPLE** [general] Logical grouping is the most important part of arranging a menu. (p. 60)
- **DO** [general] In general, put the most frequently used items at the top of a menu and the least frequently used at the bottom. But make groups that make sense to the user rather than simply putting all the most-used items at the top. (p. 60)
- **DO** [general] In a menu that has both actions and attributes, group actions together and attributes together. In a menu with only one type of item, group related actions or related attributes. For example, the Edit menu's simple text-editing commands form one set. (p. 61)
- **DO** [general] Group interdependent attributes as either a mutually exclusive attribute group or an accumulating attribute group. (p. 61)
- **FACT** [mac-specific] The Style menu groups the text-appearance attributes as an accumulating group, separated from the Plain Text item. Choosing Plain Text turns off all the other attributes in effect. (p. 61)
- **PRINCIPLE** [general] How many dividers to use is partly an aesthetic decision; the Macintosh interface relies on aesthetic integrity as a way to communicate well. Figure 4-13 shows three cases to use as a visual guide: not enough groups, too many groups, and appropriate grouping. (p. 62)

#### Menu Dividers

- **DO** [general] Separate groups of commands with the standard menu dividers. (p. 62)
- **FACT** [mac-specific] On color and gray-scale screens, the divider is a gray line. On black-and-white screens, it is a dotted line. (p. 62)
- **DON'T** [general] Use the standard dividers even though the Menu Manager allows other techniques. For example, don't use a dimmed menu item as a divider. A dimmed item always means a menu item that is usually available but isn't in the current context. (p. 63)

### Standard Characters and Text Style in Menus

- **DO** [general] Use the standard characters to show additional information in menus: checkmarks, dashes, and ellipsis characters. In a Style menu, you may also show item names in different text styles. (p. 64)
- **DON'T** [general] Don't use arbitrary symbols in menus, because they may confuse people. (p. 64)

#### Checkmarks and Dashes in Menus

- **FACT** [general] A checkmark marks a setting that applies to the entire selection. A dash marks a setting that applies to only part of the selection. (p. 64)
- **FACT** [general] In a mutually exclusive group of attributes or actions, only one item is in effect at a time. In dialog boxes, the equivalent control is radio buttons. (p. 64)
- **DO** [general] In a mutually exclusive group, put a checkmark on the item in effect. When the user chooses a new item, move the checkmark to it. Example: in a graphics menu, only one of Left, Center, and Right can be in effect, and the checkmark shows which one applies to the current selection. (p. 64)
- **FACT** [general] In an accumulating (nonexclusive) attribute group, any number of attributes can be in effect at once. In dialog boxes, the equivalent control is checkboxes. Example: a Style menu with Bold checked when all the selected text is bold. (p. 65)
- **DO** [general] Use dashes when an attribute applies to only part of the selection. For example, if selected text has two styles, put a dash next to each style name. (p. 66)
- **DO** [general] You can combine checkmarks and dashes when appropriate. Example: the whole selection is bold (checkmark), and parts are italic or underlined (dashes). The book notes that mixing many styles in text is not recommended for best readability. (p. 66)

#### The Ellipsis Character in Menus

- **FACT** [general] An ellipsis (…) after a menu item means the command needs more information from the user before the operation runs. (p. 67)
- **DO** [mac-specific] Type the ellipsis character as Option-; rather than three unspaced periods, because the spacing is slightly different. (p. 67)
- **PRINCIPLE** [general] The ellipsis is often misused for many different behaviors. Use it only to tell the user that a command needs more information to run, as opposed to a command that runs immediately with no further information. (p. 67)
- **FACT** [mac-specific] Correct use: Find… in the Finder's File menu. It needs to know what to look for, and the ellipsis tells users they will get a chance to supply that before the command runs. (p. 67)
- **DON'T** [general] Don't put an ellipsis on a command that never shows a dialog asking for more information and runs immediately. That confuses the ellipsis's meaning and makes the interface unpredictable. A user who expects a dialog that never appears may think something is wrong. (p. 68)
- **DO** [general] Be consistent in how you implement interface elements like the ellipsis. (p. 68)
- **DON'T** [general] The ellipsis does not just mean "a dialog box or window will appear." Example: the Finder's Get Info has no ellipsis and shouldn't. The window it opens simply completes the command, and no further input is needed before it runs. (p. 69)
- **DON'T** [general] Don't use an ellipsis when a command shows an alert box warning of a potentially dangerous action, especially when the alert appears only sometimes. The alert only gives the user a chance to cancel something dangerous (such as data loss). It does not ask for more information. (p. 70)

#### A Diamond Mark in the Application Menu

- **DO** [mac-specific] When your application is running a background task and needs the user's attention, use Notification Manager techniques. At minimum:
  - Show a diamond-shaped mark next to your application's name in the Application menu.
  - Alternate a small icon in the menu bar with the Application menu's icon.
  (p. 71)
- **DO** [mac-specific] In general, use the small icon of your application or system extension, so the user gets an extra visual clue about which application wants attention. (p. 71)
- **FACT** [mac-specific] Other notification techniques include playing a sound and showing an alert box. See *Inside Macintosh: Processes* for the Notification Manager. (p. 72)

#### Avoid Nonstandard Marks in Menus

- **DON'T** [general] Don't use nonstandard marks or arbitrary graphic symbols in menus. They add visual clutter, and people won't necessarily know what they mean. For example, people won't know what a circle, a plus sign, or a tilde means in a menu. (p. 72)

#### Text Styles in Menus

- **DO** [general] You can show text styles in a Style menu to preview the effect of each text attribute. This is appropriate only in Style menus. (p. 73)
- **FACT** [mac-specific] The Size menu also uses outline style. It marks the installed sizes of bitmapped fonts and all available sizes of TrueType fonts. (p. 73)
- **DO** [general] Use the standard wording for style items. Style items are one kind of toggled menu item: the first choice applies the attribute to the selected object, and choosing it again with the same object selected reverses the effect. (p. 73)
- **DON'T** [general] Don't use text styles to convey other, non-style information about menu items. It may distract and confuse users and may disrupt visual clarity. (p. 74)
- **DON'T** [general] Don't combine arbitrary marks and text styles to pack extra meaning into menus. (p. 74)
- **DO** [mac-specific] On an unlocalized Roman system, use plain 12-point Chicago for menu commands, and add standard marks only where they belong. (p. 74)
- **DO** [general] Put keyboard equivalents on only the most frequently used items, following the "Keyboard Equivalents" guidelines (p. 128). (p. 74)

### Toggled Menu Items

- **FACT** [general] A toggled menu item switches between two states each time it is chosen, like a light switch. (p. 75)
- **FACT** [general] There are three types of toggled menu items:
  1. One item whose name changes to reflect its current state. Example: Show Ruler becomes Hide Ruler when the ruler is visible.
  2. One item that shows a checkmark when it is in effect. Example: a style attribute such as Bold.
  3. A group of two items describing opposite states, with a checkmark on the one in effect.
  (p. 75)
- **DO** [general] If the menu has room, use two items that describe opposite states. The user sees both at once, so there is less confusion about what each does. Set the pair off with dividers to show they are a related set, and checkmark the active item. (p. 76)
- **DO** [general] If there isn't room for two items, use one item that describes a specific action and change its name to the opposite action when chosen. (p. 76)
- **DO** [general] A single toggled item's name must be completely unambiguous. Use verbs that express opposite actions. Example: rename "Grid On" to Turn Grid On, which becomes Turn Grid Off in the opposite state. (p. 76)
- **DON'T** [general] Don't use phrases with ambiguous meanings. For example, "Use Grid" could mean "the grid is on" or "this command turns on the grid." People would have to choose it, see what happens, and reopen the menu to learn what it means. (p. 77)
- **DON'T** [general] Don't use a single item with a toggled checkmark to show whether a feature like a grid or ruler is present. It's unclear whether the checkmark means the feature is on or that choosing the item turns it on. A checkmark next to "Grid On" might mean the grid is on, but no checkmark doesn't clearly mean it's off. (p. 77)
- **PRINCIPLE** [general] Any change to the user's content or working environment should be visible on screen, in the application or the Finder, not hidden. So don't use the menu as a state indicator by checkmarking a single, ambiguous item. (p. 77)
- **DON'T** [general] Don't use a toggled checkmark with an action menu item (Figure 4-33 caption). (p. 78)

### Scrolling Menus

- **FACT** [general] A scrolling menu has more items than fit on the screen. (p. 78)
- **FACT** [general] A nonscrolling menu can usually hold 8 to 12 items and still be easy to use and navigate. (p. 78)
- **DO** [general] Scrolling menus should exist only when a user adds many items to a customizable menu, such as the Font menu. (p. 78)
- **FACT** [general] How a scrolling menu behaves:
  - When the menu is too long for the screen, an indicator at the bottom shows there are more items.
  - When the user starts scrolling, an indicator appears at the top to show that items are hidden in that direction.
  - Dragging past the last visible item scrolls the menu to reveal more items.
  - When the last item is showing, the downward-pointing indicator disappears.
  - Dragging back to the top scrolls the menu back the same way.
  - If the user leaves the menu and returns later, it reappears in its original position, with the hidden items and the indicator at the bottom.
  (pp. 78–79)

### Hierarchical Menus

- **FACT** [general] A hierarchical menu includes a menu item from which a submenu descends. It offers more choices without using more space in the menu bar. When the user rests the pointer on a hierarchical item, the submenu appears after a brief delay. (p. 79)
- **DO** [general] Mark an item that has a submenu with a right-facing triangle. (p. 79)
- **PRINCIPLE** [general] Submenus add complexity. They hide choices behind an extra layer, and they are physically harder to use than menus that pull down from the menu bar. (p. 80)
- **DO** [general] Use a submenu only when you have more menus than fit in the menu bar. (p. 80)
- **DON'T** [general] Don't use submenus unnecessarily, for example when the menu bar still has plenty of space (Figure 4-37). (p. 80)
- **DO** [general] When you use submenus, put them in a menu that is logically related to their choices. Even when the placement is logical, if the menu bar has space, the submenus are questionable: they would be more visible as main (pull-down) menus. (p. 80)
- **DO** [general] Always put fonts in their own separate menu, because users often have very long font lists. (p. 80)
- **DO** [mac-specific] If there is still a lot of space between your last menu title and the standard menus (Help, Keyboard, Application), keep using standard pull-down menus instead of hierarchical menus. Example: on a 9-inch screen, Size and Style submenus would still fit in the menu bar as menus. (pp. 80–81)
- **PRINCIPLE** [general] Hierarchical menus work best for submenus of attributes. A set of attributes is much easier to name than a set of verbs (actions). (p. 81)
- **DO** [general] The title of a submenu item should clearly represent the choices it contains. (p. 81)
- **DON'T** [general] Don't put commands in submenus. Do put in them sets of attributes that the submenu title can describe easily (Figure 4-39). (p. 81)
- **FACT** [general] A main menu can contain both standard items and submenu titles. You may assign keyboard equivalents to items in either a main menu or a submenu, following the "Keyboard Equivalents" guidelines. (p. 82)
- **DON'T** [general] Never use more than one level of submenus. The reasons given:
  - A second-level submenu is buried too deep and adds needless complexity.
  - Hierarchical menus take longer to use and browse than pull-down menus.
  - It is physically hard to reach a second level without slipping off the first submenu.
  (p. 82)

### Pop-Up Menus

- **FACT** [general] A pop-up menu presents a list of mutually exclusive choices in a dialog box or window. It is used to select one choice from a list of many. (p. 82)
- **FACT** [general] Anatomy of a pop-up menu:
  - A title, usually to the left of the menu in left-to-right scripts.
  - A rectangle with a drop shadow.
  - The text of the current choice.
  - A triangle indicator that identifies it as a pop-up menu.
  (pp. 82–83)
- **FACT** [general] Pop-up menus act like other menus. The user drags through them and chooses an item, which flashes briefly and then shows as the current choice. Moving outside the menu leaves the current value active. A pop-up menu that reaches the top or bottom of the screen scrolls like other menus. (p. 83)
- **DO** [general] Pop-up menus hide their choices. Use one when the user doesn't need to see all the choices all the time in a dialog box or window. (p. 83)
- **DO** [general] Use a pop-up menu for 5 to 12 items. In that range the user sees all the choices when the menu is open and doesn't have to scroll. (p. 83)
- **DON'T** [general] For more than 12 items, use a scrolling list instead. Users would struggle to scroll a pop-up to see every choice and then reverse direction to pick the one they want. (p. 83)
- **DO** [general] For only a few choices, consider another element. Example: three exclusive column types fit better as radio buttons. They take little more space than the pop-up would and are always visible while the dialog is open ("Choices are hidden" vs. "Choices are visible"). (p. 85)
- **FACT** [general] A pop-up menu allows only a single selection. Its choices can be nouns (things) or adjectives (states or attributes). (p. 85)
- **DON'T** [general] Don't use pop-up menus when more than one selection is needed. Multiple selections give ambiguous feedback: the user sees only the current selection, not every setting in effect, and must open the menu to learn them. (p. 85)
- **DON'T** [general] Don't use pop-up menus for accumulating attribute lists such as text styles. Present multiple-choice lists either as checkboxes in a dialog box or as pull-down menus. A multiple-choice pop-up in a dialog box loses the menu's ability to show feedback in its text and hides essential information until the menu is opened. Use checkboxes for "many-from-many" choices. (p. 85)
- **DO** [general] Figure 4-44 shows a pop-up with several choices in effect as wrong, and checkboxes for the same choices as right. A pull-down menu would also work. (p. 86)
- **DON'T** [general] Never create a hierarchical pop-up menu. It would hide choices too deeply and be far too physically difficult to use. (p. 86)
- **DON'T** [general] Pop-up menus are not a way to provide more commands, so they shouldn't contain actions (verbs). A pop-up of commands would have no logical item to show as the current choice. Commands aren't persistent choices: they are always available and stop being current as soon as they finish. Don't use a pop-up for choices that belong in pull-down menus. (p. 86)
- **DON'T** [general] Pop-up menu items shouldn't have keyboard equivalents, because the choices aren't visible at all times. (p. 86)

#### Standard Pop-Up Menus

- **FACT** [mac-specific] The standard pop-up menu is a rectangle with a one-pixel border and a one-pixel drop shadow. It contains a downward-pointing triangle similar to the one that marks a scrolling menu. (p. 87)
- **FACT** [general] How a standard pop-up menu behaves:
  - When the user presses the mouse button on the menu or its label text, the triangle disappears and the other choices appear. The triangle reappears on release.
  - An exploratory press just to see what's available doesn't select a new value.
  - While the menu is open, its title is inverted. If several pop-ups are close together, this makes it clear which one is in use.
  - The open menu shows a checkmark next to the current selection.
  - A new choice becomes visible as the current choice after the menu closes.
  (p. 87)
- **DO** [general] Use the same font in the closed and open states of a pop-up menu. If the open menu looks different, it breaks the illusion that it is one object that expands and contracts. (p. 88)
- **DO** [mac-specific] It's best to use 12-point Chicago plain in pop-up menus. If you must use another font, use it in both states, to keep the appearance consistent and stable. In most cases use a 12-point font. A 9-point font may rarely be necessary, but a 9-point font may not be localizable. (p. 88)
- **PRINCIPLE** [general] It is very important to create and keep the illusion that a pop-up menu is one object. (p. 89)
- **DO** [general] Ideally, a pop-up menu is the same width open as closed. Being wider when open is acceptable. (p. 89)
- **DON'T** [general] Never let a pop-up menu appear narrower when open than when closed. It then looks and feels like two separate objects, which destroys the sense of direct manipulation users get from single objects. (p. 89)
- **DON'T** [general] Don't extend the selection highlight beyond the menu (Figure 4-49 caption). (p. 90)
- **DO** [mac-specific] Using the pop-up menu control definition function always gives the correct appearance and behavior. (p. 90)
- **DO** [general] If you implement pop-up menus in new ways or places, keep as much of the standard appearance as possible. In particular, always draw the triangle indicator. Otherwise nothing tells the user that a piece of text is a pop-up menu (Figure 4-50, "hidden pop-up menu"). (pp. 90–91)

#### Type-In Pop-Up Menus

- **FACT** [general] A type-in pop-up menu shows a list of likely choices but still lets the user type a choice you couldn't anticipate. (p. 91)
- **DO** [general] Keep all preset choices visible so people can choose with the mouse. Typing should be an extra option when appropriate, not a requirement. (p. 91)
- **DO** [general] Handle error checking and feedback for typed data as you would for a text entry field. (p. 91)
- **DO** [general] If the user types a value that is already in the menu, put a checkmark next to that item. While the menu is open, highlight both the value in the text box and the matching menu item. This keeps a quick look in the menu from accidentally wiping out the previous value, and reinforces that choosing another menu value changes the text box value. You don't need to highlight the menu's title in this case. (p. 91)
- **DO** [general] If the typed value doesn't match any menu item, add it as the first item, separated from the standard values by a gray or dotted line. It disappears when the user picks a standard value. Separating it makes clear which items are always available and which typed value is only temporary. (p. 92)

### Tear-Off Menus and Palettes

- **FACT** [general] A tear-off menu is a menu the user detaches from the menu bar by pressing on the menu title and dragging beyond the menu's edge. Such menus are usually called palettes. Palettes can also be part of a standard document window, and sometimes a palette pops up from an item in a tear-off menu. (p. 92)
- **DO** [general] Use tear-off menus and palettes to offer sets of colors, patterns, or tools. Use symbols such as icons, patterns, characters, or drawings to give easy access to your application's features. (p. 92)

#### Tear-Off Menus

- **FACT** [general] A tear-off menu can be moved around the screen like a window. It saves desktop space because the user can place it over a document or anywhere convenient. (p. 93)
- **PRINCIPLE** [general] A tear-off menu, instead of a fixed palette inside a window, gives the user a larger workspace in document windows. The user can also leave it in the menu bar, or tear it off and close it when needed. Tear-off menus are more flexible than fixed palettes. (p. 93)
- **FACT** [mac-specific] When the user drags a tear-off menu three pixels away from the menu bar, it separates and floats on the desktop. It is still available from the menu bar after being torn off. (p. 93)
- **FACT** [general] Only one copy of a tear-off menu can be on the desktop at a time. If the user tears off a menu while a torn-off copy is already floating, the floating copy disappears. (p. 93)
- **FACT** [general] To choose an item from a tear-off menu, the user pulls it down like any menu, drags to the item, and releases. (p. 95)
- **DO** [general] Always give visual feedback about the current selection, whatever the tear-off menu contains:
  - For tools, highlight the selected tool.
  - For patterns or colors, you can outline the selected item and include a preview area that shows it.
  - When the user clicks a new item, change the selection to it.
  - For text items such as buttons, a single click selects the item.
  (p. 95)
- **DO** [general] Provide tracking feedback: as the user drags over items, highlight or outline each one under the pointer. Only one item can be active at a time. (p. 95)
- **FACT** [general] A tear-off menu behaves the same whether it is attached to the menu bar or torn off on the desktop. (p. 95)
- **FACT** [mac-specific] Tear-off menus behave like utility windows and document windows: users can drag them and close them with a close box. They have a drag region with a 25 percent black-and-white pattern, plus a close box. They are always on top of document windows. (p. 95)
- **DO** [general] If your application allows more than one torn-off menu at a time, determine their stacking order from user actions. (p. 95)

#### Palettes

- **FACT** [general] A palette can use icons, patterns, colors, characters, or drawings to represent operations. (p. 96)
- **DO** [general] Give visual feedback about the current selection in a palette:
  - For tools, highlight the selected tool.
  - For patterns or colors, you can outline the selected item and include a preview area for it.
  - When the user clicks a new item, change the selection to it.
  (p. 96)
- **DO** [general] Provide tracking feedback in palettes: highlight or outline each item as the pointer passes over it. Only one item can be active at a time. (p. 96)
- **DO** [general] If one palette serves multiple open windows, it reflects the settings of the active window. (p. 96)
- **DO** [general] In a palette of tools or patterns, you can change the pointer shape as extra feedback about the current selection. People can change the selection immediately by clicking another item. (p. 96)
- **DO** [general] Put a tool palette that is part of a window on the left side of the window, or along the top just under the title bar. These positions keep it clear of the standard window controls. (p. 97)
- **DON'T** [general] Don't put palettes where users expect standard controls, such as the scroll bars or the close box. (p. 97)
- **FACT** [general] Tradeoffs between palette placements:
  - A palette inside a window leaves less room for content, especially on small screens, and parts of it may be hidden if the user makes the window smaller.
  - A palette outside a window takes extra desktop space.
  (p. 97)

### Standard Macintosh Menus

- **FACT** [mac-specific] This section describes the style and contents of the standard menus for Macintosh applications. (p. 98)

#### The Apple Menu

- **FACT** [mac-specific] The Apple menu contains everything the user puts in the Apple Menu Items folder. These items appear in alphabetical order with small icons, separated from the About item by a gray line. (p. 98)

#### About

- **DO** [mac-specific] You can include an About item in the Apple menu. When chosen, show a dialog box with your application's name, version number, and copyright information, plus any other information you find necessary. (p. 98)
- **DO** [general] Include an OK button so the user can dismiss the About dialog after reading it. If there is no OK button, remove the dialog automatically after a few seconds. (p. 98)

#### File Menu

- **FACT** [mac-specific] The File menu provides housekeeping commands for documents, plus Quit. (p. 99)
- **DO** [general] Any commands you add to the File menu must fit the category of taking care of documents. (p. 99)

#### New

- **FACT** [mac-specific] New opens a new, untitled document for the current application. The user names the document the first time it is saved. (p. 99)
- **DO** [general] If there isn't enough memory to open another untitled window, show a dialog that explains why the user can't open another window and suggests a solution. (p. 99)
- **DO** [mac-specific] Always title the first new window "untitled" (see Chapter 5, "Windows," p. 131). (p. 99)
- **DO** [general] Some specialized applications require documents to be named at creation. For example, a database application can show the standard file dialog for saving, so the user names and saves the database document when creating it. (p. 99)

#### Open

- **FACT** [mac-specific] Open opens an existing document. Show the standard file dialog box, in which the user selects a document and the application opens it. (p. 101)
- **DO** [mac-specific] You can write a custom filter procedure so the dialog shows all documents of the types your application can handle. (p. 101)
- **FACT** [mac-specific] In the standard file dialog, the user can browse every level of the file system, from the desktop down through nested folders and back. (p. 101)
  - The Eject button ejects removable media such as a 3.5-inch disk or a CD-ROM. It is disabled when no removable media is selected.
  - The Desktop button jumps to the top level of the hierarchy. It is disabled when the user is already at that level.
- **FACT** [mac-specific] When the user chooses Open inside an application, the dialog lists all documents the application can open. The standard file dialog shows all available documents, folders, and storage devices. Selecting a document and clicking Open, or double-clicking its name, opens it. (p. 101)
- **DO** [general] If the application starts with an empty untitled document, keep Open enabled even if only one document can be open at a time. (p. 102)
  - Choosing Open then shows an alert that only one window can be open at a time and asks whether it's OK to close the current one.
  - On OK: close an empty document, or show the save changes alert for a document with contents. Then open the selected document.
  - On Cancel: leave the current document on screen exactly as it was before Open was chosen.
- **DON'T** [general] Don't set a fixed maximum number of open documents. Base the limit on the memory available at the time. (p. 102)

#### Close

- **FACT** [mac-specific] Close closes the active window, whether it is a document window, a modeless dialog box, a folder, or any other kind of window. Clicking the close box is the mouse method, and Command-W is the keyboard method. (p. 102)
- **DO** [general] If the active document has changed since the last save, show the standard save changes alert box when the user chooses Close. It exists to prevent accidental data loss. Its standard look and layout help users quickly spot a potentially dangerous situation. Layout of alert boxes is covered in "Basic Dialog Box Layout," p. 196, Chapter 6. (p. 102)
- **DO** [mac-specific] Use the caution alert box, with the caution icon in the upper-left corner. The icon tells users to consider the message carefully before clicking the default button or pressing Return. Keep the icon in the same, predictable place so users recognize it as a warning. (p. 102)
- **DO** [general] Label the save changes buttons with verbs that match their actions: Save, Don't Save, and Cancel. "Don't Save" gives much more context than "No". (p. 102)
- **DO** [general] Keep safe buttons apart from buttons that could cause data loss, and standardize their positions in a safe configuration, to prevent wrong clicks. (p. 103)
- **DO** [mac-specific] Place the buttons as follows, so the user is less likely to click Don't Save by accident and lose data permanently:
  - Save in the lower-right corner, linked to the Return or Enter key.
  - Cancel to the left of Save.
  - Don't Save left-aligned with the message text.
  (p. 103)
- **DO** [general] Include the application name and document name in the alert message. The extra context helps the user tell which application and document it refers to, for example when Shut Down produces several save changes alerts for several unsaved documents. (p. 103)
  - On Close, the message reads "Save changes to the … document … before closing?"
  - On Quit or Shut Down, it reads "… before quitting?"
- **DO** [general] Center the save changes alert horizontally on the screen, or over the active window when the window is on a large screen. Figure 4-65 shows centering on the screen for 9-inch and 13-inch screens and over the active window on a 19-inch screen. (pp. 103–104)

#### Save

- **FACT** [mac-specific] Save writes the active document to disk, including all changes since it was last saved. The document stays open. (pp. 104–105)
- **DO** [general] Give feedback while saving. Use the animated watch cursor if the save takes about one or two seconds. If it takes much longer, show a status bar or another message box. (p. 105)
- **DO** [general] If the user chooses Save for a new untitled document that has never been saved, show the Save As dialog box. (p. 105)
- **DO** [general] If the selected disk doesn't have room, show a caution alert that says so and suggests using Save As to save on another disk. (p. 105)
- **DON'T** [general] Don't destroy the document just because the current disk is full. (p. 105)

#### Save As

- **FACT** [mac-specific] Save As saves a copy of the active document under a new name the user provides. Its dialog lets the user name the document and choose where to save it. (p. 106)
- **DO** [general] Leave the document open and active after Save As. (p. 106)
- **DO** [general] If the user opens a document, changes it, and chooses Save As, don't change the original. Save the changed version under the new name. The active document is now the new one, not the one the user opened. (p. 106)
- **FACT** [general] If the user chooses Save As without making changes, create a second document exactly like the first. The user then has two identical documents with different names. (p. 106)
- **DO** [mac-specific] If your application supports stationery, include a Stationery option in the Save As dialog. A stationery pad is a template of the original document with whatever it contains. Opening a stationery document opens a copy named "untitled". When the user saves that copy, show the Save As dialog so the user can name it. (p. 107)
- **DON'T** [general] Don't include a Save a Copy command. People may not understand how it differs from Save As. (p. 107)

#### Revert

- **FACT** [mac-specific] Revert discards all changes to the active document since it was last saved or opened, and reopens the last-saved version from disk. (p. 107)
- **DO** [general] When the user chooses Revert, show an alert warning of the potential data loss, with a Cancel button so the user can back out. (p. 107)

#### Page Setup…

- **FACT** [mac-specific] Page Setup lets the user specify printing parameters such as paper size and orientation. Your application can add other printing options as appropriate. These parameters are saved with the document when it is saved. (p. 108)

#### Print…

- **FACT** [mac-specific] Print lets the user set parameters such as print quality and number of copies, then prints the document. These parameters apply only to the current print job and are not saved with the document. (p. 108)
- **DO** [mac-specific] If the user hasn't selected a printer in the Chooser, show a dialog when Print is chosen that explains the situation and directs the user to the Chooser. (p. 108)
- **FACT** [mac-specific] Printing from the Finder works as follows:
  - The document opens and the Print dialog appears.
  - If the application was launched just to print, it quits after printing is complete or canceled.
  - If it was already running, it stays active afterward.
  - This keeps the application in the same state after printing as before.
  (p. 108)
- **DO** [general] If you need to add items to the Print dialog, add them at the bottom. Printing details are in *Inside Macintosh*. (p. 109)

#### Quit

- **FACT** [mac-specific] Quit leaves the application and returns the user to the Finder or another open application. (p. 109)
- **DO** [general] On Quit, show the standard save changes alert once for each open document that has changed since its last save. (p. 109)

#### The Edit Menu

- **FACT** [mac-specific] The Edit menu provides commands for changing (editing) document contents, and for sharing data within and between applications through the Clipboard or the Edition Manager. (p. 109)
- **DO** [mac-specific] All applications should support Undo, Cut, Copy, Paste, and Clear. They provide standard text editing, which must be available in modal dialog boxes such as Save As even if your application doesn't otherwise handle these features. (p. 109)
- **DO** [mac-specific] Include Select All and its keyboard equivalent if it makes sense for your application. (p. 109)
- **DO** [general] Add other commands to the Edit menu only if they are essential and involve changing user content. Add them after the standard commands, without changing the standard order. (p. 110)
- **DO** [mac-specific] If your application implements the Edition Manager, put its commands in the Edit menu, separated from the standard commands by a gray line. (p. 110)
- **DO** [mac-specific] If you need all the Edit menu's space for your own commands, you can put the Edition Manager commands in a submenu titled Publishing, with the standard hierarchical indicator. Hierarchical menus add complexity, so do this only when there is no other alternative. (p. 111)

#### The Clipboard

- **FACT** [mac-specific] The Clipboard holds the data most recently cut or copied, until a new cut or copy replaces it. Its contents survive changing documents or applications and opening a utility. Because the contents don't change between applications, the Clipboard transfers data among compatible applications and desk accessories. Moving the Clipboard file to another disk moves its contents too, replacing any Clipboard file on the target disk. (p. 111)
- **FACT** [mac-specific] The Clipboard is available to all applications. Your application can show its contents in a window that looks and acts like a document window. The contents are visible but not editable. (p. 112)
- **DO** [general] Each time the user chooses Cut or Copy, store a copy of the selection on the Clipboard, replacing the previous contents. Keep the previous contents available in case the user chooses Undo. (p. 112)
- **DO** [mac-specific] Implement a single toggled Show Clipboard/Hide Clipboard command in the Edit menu so the user can show and close the Clipboard window. The window's close box or the Close command also closes it. (p. 112)
- **DO** [general] Let the user decide when the Clipboard window is open. For example, if it was open when the user quit, it should be open when the user restarts the application. (p. 112)
- **DO** [mac-specific] In the cooperative multitasking environment of current system software, hide your Clipboard window when your application isn't active. Each application has a local Clipboard, and its contents are converted to a standard format whenever the user switches applications. (p. 112)

#### Undo/Redo

- **FACT** [general] Undo reverses the user's previous operation. Redo reverses the last Undo. Undo and Redo are a single toggled item. Most applications have one level of undo, and the application decides which operations can be undone. (p. 113)
- **FACT** [general] Simple operations need little stored state to undo. For example, undoing a one-word cut needs only the size, location, content, and style of the data. Operations that require storing the whole document state are harder to make undoable. (p. 113)
- **DO** [general] Consider your audience's needs when making hard decisions about which operations support Undo. (p. 113)
- **DO** [general] Your application must be able to redo every undo operation. (p. 113)
- **DO** [general] In general, support Undo for operations that change the user's document contents. Supporting it for operations that don't change contents is nice but not necessary. (p. 113)
- **PRINCIPLE** [general] Users most expect to undo actions that take a lot of effort to recreate. Example: a user who spent minutes arranging windows and then accidentally chose Tile would expect Undo to restore the layout. (p. 113)
- **DO** [general] Most menu items should be undoable, however the user invokes them. Most keyboard input should be too: any sequence of characters typed from the keyboard or numeric keypad, including Delete (Backspace), Return, and Tab. (p. 113)
- **FACT** [general] Selecting, scrolling, splitting the window, and changing a window's size or location may not be undoable. None of these interrupts a typing sequence. For example, after typing then scrolling, Undo undoes the typing, not the scrolling. (p. 113)
- **DO** [general] If the location affected by Undo isn't on screen, scroll the document so the user can see the effect. (p. 113)
- **DO** [general] Add the name of the last operation to the Undo command, for example "Undo Typing". (p. 113)
- **DO** [general] If the last operation can't be undone, show "Can't Undo" dimmed. It gives the user more feedback about the current state. (p. 113)
- **DO** [general] Undo changes to Redo after the user chooses it. Include the operation name in the Redo string when possible. Choosing Redo reverses the undo. (p. 113)
- **DO** [general] Warn the user before an operation that could harm data and can't be undone. Example: before replacing every fifth word with a space, show an alert saying roughly "You are about to change a lot of your document. You can't undo this operation," with buttons labeled Replace and Cancel. (p. 114)
- **DON'T** [general] No warning is needed for changes that affect only the environment, such as moving a window. (p. 114)
- **DON'T** [mac-specific] Command-Z is reserved for Undo/Redo in the Edit menu. Don't use it for any other purpose. (p. 114)

#### Cut

- **FACT** [general] Cut removes the data the user selected before choosing it. People use Cut to delete the selection or to move it. (p. 114)
- **DO** [general] Store the cut selection on the Clipboard, replacing its previous contents. (p. 114)
- **DO** [general] Make the area where the cut selection was active. The visual indicator depends on the application: a word processor shows a blinking insertion point where the text was cut, and an array shows an empty but highlighted cell. (p. 115)
- **DO** [general] If the user chooses Paste immediately after Cut, restore the document to its state just before the cut. (p. 115)
- **DON'T** [mac-specific] Command-X is reserved for Cut in the Edit menu. Don't use it for any other purpose. (p. 115)

#### Copy

- **FACT** [general] Copy duplicates the selected data. The application puts a duplicate on the Clipboard and leaves the selection in the document. People use Copy with Paste to insert duplicate data elsewhere. (p. 115)
- **DON'T** [mac-specific] Command-C is reserved for Copy in the Edit menu. Don't use it for any other purpose. (p. 115)

#### Paste

- **FACT** [general] Paste inserts the Clipboard contents at the insertion point, replacing any current selection. The user can paste several times in a row to insert multiple copies. Paste is the last stage of a move or copy. (p. 115)
- **DO** [general] After pasting, make the pasted object the new selection. Exception: for pasted text, place an insertion point after the inserted text. In either case, leave the Clipboard contents unchanged. (p. 115)
- **DON'T** [mac-specific] Command-V is reserved for Paste in the Edit menu. Don't use it for any other purpose. (p. 115)

#### Clear

- **FACT** [general] Clear removes the data the user selected just before choosing it. Unlike Cut and Copy, it doesn't put the selection on the Clipboard, which stays unchanged. Show the new selection the same way as after a cut. (p. 117)
- **FACT** [mac-specific] Pressing Delete (Backspace) or the Clear key has the same effect as choosing Clear. The text literally says "the Clear command from the File menu", although Clear is listed under the Edit menu. Backspace and Clear keys aren't on all keyboards. (p. 117)

#### Select All

- **FACT** [general] Select All highlights every object in the document. In a word processor it selects every character and all graphics. It is useful for copying or reformatting a whole document. (p. 117)
- **DON'T** [mac-specific] Command-A is reserved for Select All in the Edit menu. Don't use it for any other purpose. (p. 117)

#### Show Clipboard/Hide Clipboard

- **DO** [mac-specific] Implement Show Clipboard in the Edit menu as a single toggled item that changes to Hide Clipboard when the Clipboard window is showing. The close box or the Close command also hides the window. (p. 117)
- **DO** [mac-specific] Hide your Clipboard window when your application isn't active. Show it again when the user reactivates your application by clicking a window or using the Application menu. (p. 117)

#### Create Publisher…

- **FACT** [mac-specific] Create Publisher creates an edition from the selected data and stores it in an edition file. The edition updates automatically when the user saves the document that contains the publisher. The full Edition Manager interface is in *Inside Macintosh: Interapplication Communication*. (p. 117)

#### Subscribe To…

- **FACT** [mac-specific] Subscribe To lets the user choose which edition to insert in the document. Show the Subscribe To dialog box. (p. 118)

#### Publisher/Subscriber Options…

- **FACT** [mac-specific] Publisher/Subscriber Options is a context-sensitive toggled command whose name reflects the selection. (p. 118)
  - With a publisher selected, it reads Publisher Options.
  - With a subscriber selected, it reads Subscriber Options.
  - With nothing selected, it appears unavailable, in whichever state it was last in.
- **FACT** [mac-specific] The Publisher Options dialog box applies to the selected publisher. (p. 119)
  - Cancel Publisher stops sending data to the edition. The data stays in the document unchanged, and the publisher border no longer appears when the data is selected.
  - The Send Editions radio buttons choose between sending a new edition automatically on save and sending it manually.
  - Choosing Manually enables Send Edition Now, which the user must click to send a new edition.
  - Information identifying the latest edition sent appears below the radio buttons.
- **DO** [mac-specific] Put any additional options in the bottom area of the Publisher Options dialog box. (p. 119)
- **FACT** [mac-specific] The Subscriber Options dialog box applies to the selected subscriber. (p. 119)
- **FACT** [mac-specific] The Edition Manager does not let users edit subscribers directly, because new editions can arrive at any time. That could be especially destructive over a network with interconnected publishers and subscribers, where a new edition could replace a subscriber that had been edited. To change a subscriber, the user changes the publisher. (p. 120)
- **FACT** [mac-specific] How Open Publisher (in Subscriber Options) works:
  - It finds the document that contains the publisher and opens it, launching the application if necessary.
  - The document scrolls automatically to show the publisher.
  - When the user saves, the new contents go to the edition file and all subscribers update.
  - Because changes are made to the original, they can't be lost in a subscriber.
  (p. 120)
- **DO** [general] Open Publisher requires access privileges to the publisher's document. If the user lacks permission to open the file on a file server or a personal Macintosh, show an alert saying the publisher couldn't be opened and why. (p. 120)
- **FACT** [mac-specific] Cancel Subscriber breaks the connection to the edition. The data stays in the document, but new editions won't arrive and the subscriber border no longer appears. (p. 120)
- **FACT** [mac-specific] The Get Editions radio buttons control when new editions arrive. (p. 120)
  - Automatically: editions arrive as they become available while the document is open, or each time the document is opened if new ones exist.
  - Manually: editions arrive when the user selects the subscriber, chooses Subscriber Options, and clicks Get Edition Now.
  - Information identifying the latest available edition appears below the radio buttons.
- **DO** [mac-specific] Put any additional options in the bottom area of the Subscriber Options dialog box. (p. 120)

#### The Font Menu

- **FACT** [general] A font is a set of typographical characters with a consistent design. All its characters share features such as the thickness of horizontal and vertical lines, the degree and position of curves, and whether they have serifs. Serifs are fine lines added to the main strokes of a letter. A font can appear in many point sizes with the same general look. (p. 120)
- **DO** [general] Include a Font menu if your application supports text. Not all applications need one, but all word processors should have one. (p. 121)
- **DO** [mac-specific] List all available fonts (those in the user's System Folder) in alphabetical order, grouped by script system when more than one script is installed. With a localized script system installed, an international font's name appears in its own script. Users install fonts by dragging the font icon onto the System Folder icon. (p. 121)
- **DO** [general] Checkmark the font currently in effect. Use dashes when more than one font applies to the current selection. (p. 121)
- **DON'T** [general] Never put the font list in the same menu as other items, because many people have very large font sets. Have a Font menu plus separate menus for attribute lists such as style and size. (pp. 121–122)
- **FACT** [mac-specific] More font considerations are in "Worldwide Compatibility," p. 16, Chapter 2. (p. 122)

#### The Size Menu

- **FACT** [general] The Size menu offers font size choices. Font sizes are measured in points; a point is a typographical unit equal to 1/72 inch. (p. 122)
- **DO** [general] Checkmark the current font size. Use dashes when more than one size applies to the selection. (p. 122)
- **FACT** [mac-specific] System 7 supports both bitmapped and TrueType fonts. (p. 123)
- **DO** [mac-specific] For basic TrueType support:
  - Support all font sizes and don't set an upper limit.
  - In the menu, outline the sizes that exist in the user's System file, and use plain type for sizes that don't.
  - If a TrueType font is present, outline every size of it shown in the menu.
  - Give users a way to choose any font size they want.
  (p. 123)
- **PROCESS** [mac-specific] One way to support any size is an "Other" command at the end of the Size menu:
  1. Choosing Other shows a dialog where the user can type any available size into a text box.
  2. If the size entered isn't on the menu, checkmark Other and show the size in parentheses after the word, for example "Other (n)".
  3. If the selection has more than one nonstandard size, show "Other (Mixed)", and leave the dialog's text box blank when the user chooses it.
  See *Inside Macintosh: Text* for more. (p. 123)
- **FACT** [general] Size and Style can be built as submenus of a hierarchical menu. The tradeoffs are covered in "Hierarchical Menus" (p. 79). (p. 123)

#### The Style Menu

- **FACT** [mac-specific] The standard Style menu items are Plain Text, Bold, Italic, Underline, Outline, Shadow, Condense, and Extend. You may display these items in their own styles to show what they do. (p. 124)
- **FACT** [mac-specific] You may add other style attributes such as Superscript, Subscript, Small Caps, and Uppercase and Lowercase. (p. 124)
- **FACT** [general] Most style attributes are accumulating: the user can choose all, none, or any combination. The exceptions are Plain Text, Uppercase and Lowercase, and Condense and Extend. Choosing Plain Text cancels all other style attributes. (p. 124)
- **DO** [general] Checkmark each attribute while it is in effect. No checkmark means the attribute isn't in effect. (p. 124)
- **DO** [general] Toggle each attribute on and off individually. This lets the user drop one of several attributes without canceling them all and starting over. Example: removing underline but keeping bold and italic (the book notes that combination isn't recommended). (p. 124)
- **FACT** [general] You can assign keyboard equivalents for the Style menu (see "Keyboard Equivalents," p. 128). (p. 124)

#### The Help Menu

- **FACT** [mac-specific] The Macintosh Operating System includes Balloon Help, an online help system for system software. You can use the Help Manager to add Balloon Help to your application. The user turns Balloon Help on from the Help menu. (p. 125)
- **DO** [general] Put any extra help commands you provide in the Help menu. It's a good idea to include your application's name in the help command, for example "WaveWriter Help". (p. 125)

#### The Keyboard Menu

- **FACT** [mac-specific] Users can install multiple script systems. A script system can have:
  - several keyboard layouts, each mapping character codes to keys on a physical keyboard;
  - input methods that act as a front-end processor for text input in 2-byte scripts;
  - support for more than one attached physical keyboard.
  Installing and enabling these is covered in *Inside Macintosh: Overview*. (p. 125)
- **FACT** [mac-specific] The Keyboard menu appears when more than one script system is present or when a localizable resource flag is set. It simplifies access to script systems, keyboard layouts, and input methods. (p. 125)
- **FACT** [mac-specific] The Keyboard menu's icon sits between the Help and Application menu icons. Each layout or input method name in the menu has a keyboard icon next to it, and the icon of the active one appears in the menu bar. The menu lists the installed layouts and input methods for each enabled script system. (p. 125)
- **FACT** [mac-specific] The Keyboard menu groups layouts by script system, separated by dotted or gray lines. Only one layout or input method and one physical keyboard are active at a time. (p. 126)
- **DO** [general] Mark the active layout or input method with a checkmark. (p. 126)
- **FACT** [mac-specific] Command–Space bar cycles through scripts. Command–Option–Space bar rotates through the layouts or input methods within a script. (p. 127)
- **DON'T** [mac-specific] Don't use Command–Space bar or Command–Option–Space bar in your application. They are reserved for the Script Manager. (p. 127)
- **FACT** [mac-specific] A keyboard icon represents a localized keyboard layout or input method. (p. 127)
- **DO** [mac-specific] If you develop keyboards or keyboard resources, provide custom icons: 16-by-16 pixels, in 1-bit, 4-bit, and 8-bit color. (p. 127)
- **DO** [mac-specific] Guidelines for a new keyboard icon:
  - Use a symbol for a layout that serves a region larger or smaller than a country or province. Example: a diamond represents the Roman Script System, used in the United States, Central America, South America, Australia, and most of Europe.
  - Use the flag of a country or province for a layout used only there, in that flag's colors. Example: the Union Jack represents the layout localized for Great Britain.
  - You may add a visual indicator to the flag to show a modification. A superscript diamond indicates a QWERTY transliteration, which maps a language's sounds to the Roman keyboard layout.
  - See Figure 8-47 and Chapter 8, "Icons" (p. 223), for examples and more detail.
  (p. 127)

#### The Application Menu

- **FACT** [mac-specific] The Application menu lists the applications that are currently running. When your application opens, its name and small icon appear there. Users switch applications by choosing from this menu, and can hide the open windows of the active application or any other open application. Chapter 5 (p. 131) covers how your application behaves when it becomes active or the user switches away. (p. 127)

### Keyboard Equivalents

- **FACT** [mac-specific] Apple reserves several standard keyboard equivalents for standard commands. Tables 4-1 and 4-2 list them. (p. 128)

**Table 4-1 — Apple-reserved keyboard equivalents for all systems** [mac-specific] (p. 128). "⌘" is the Command key, extracted as "x" in the source text.

| Menu | Keys | Command |
|---|---|---|
| File | ⌘-N | New |
| File | ⌘-O | Open… |
| File | ⌘-W | Close |
| File | ⌘-S | Save |
| File | ⌘-P | Print… |
| File | ⌘-Q | Quit |
| Edit | ⌘-Z | Undo |
| Edit | ⌘-X | Cut |
| Edit | ⌘-C | Copy |
| Edit | ⌘-V | Paste |
| Edit | ⌘-A | Select All |
| Edit | ⌘-period | Terminate an operation |

- **FACT** [mac-specific] Table 4-2 lists equivalents reserved for localized system software, localized keyboards, keyboard layouts, and input methods. They don't correspond to menu commands, so the table has no menu column. (p. 128)

**Table 4-2 — Additional reserved keyboard equivalents for worldwide systems** [mac-specific] (p. 128)

| Keys | Action |
|---|---|
| ⌘–Space bar | Rotate through enabled script systems |
| ⌘–Option–Space bar | Rotate through keyboard layouts and input methods within a script |
| ⌘–modifier key–Space bar | Apple reserved |
| ⌘–Right Arrow | Changes keyboard layout to current layout of Roman script |
| ⌘–Left Arrow | Changes keyboard layout to current layout of system script |

- **FACT** [mac-specific] Handling keyboard equivalents in other script systems is covered in *Inside Macintosh: Overview*. (p. 129)
- **DON'T** [general] The combinations in Tables 4-1 and 4-2 are reserved across all applications. Even if your application doesn't support one of the Table 4-1 commands, don't use its equivalent for another function. (p. 129)
- **FACT** [mac-specific] Table 4-3 lists other common equivalents some applications use. They are secondary to the reserved ones in Tables 4-1 and 4-2. If your product doesn't support one of these functions, you may use its equivalent as you wish. (p. 129)

**Table 4-3 — Common keyboard equivalents that are not reserved** [mac-specific] (p. 129)

| Menu | Keys | Command |
|---|---|---|
| File | ⌘-F | Find |
| File | ⌘-G | Find Again |
| Style | ⌘-T | Plain Text |
| Style | ⌘-B | Bold |
| Style | ⌘-I | Italic |
| Style | ⌘-U | Underline |

- **DON'T** [general] Don't assign keyboard equivalents to infrequently used commands. Add them only for the commands your users use most often. (p. 129)

## Coverage log

Headings encountered, in order:

1. Chapter 4 — Menus (intro; Figure 4-1, the standard order of actions) — pp. 50–52
2. The Menu Bar — pp. 52–55
3. Menu Behavior — pp. 55–57
4. Menu Elements — p. 58
   - Menu Item Names — pp. 58–60
   - Grouping Items in Menus — pp. 60–62
   - Menu Dividers — pp. 62–63
5. Standard Characters and Text Style in Menus — p. 64
   - Checkmarks and Dashes in Menus — pp. 64–67
   - The Ellipsis Character in Menus — pp. 67–71
   - A Diamond Mark in the Application Menu — pp. 71–72
   - Avoid Nonstandard Marks in Menus — p. 72
   - Text Styles in Menus — pp. 73–75
6. Toggled Menu Items — pp. 75–78
7. Scrolling Menus — pp. 78–79
8. Hierarchical Menus — pp. 79–82
9. Pop-Up Menus — pp. 82–92
   - Standard Pop-Up Menus — pp. 87–91
   - Type-In Pop-Up Menus — pp. 91–92
10. Tear-Off Menus and Palettes — p. 92
    - Tear-Off Menus — pp. 93–95
    - Palettes — pp. 96–97
11. Standard Macintosh Menus — p. 98
    - The Apple Menu — p. 98
    - About — pp. 98–99
    - File Menu — p. 99
      - New — pp. 99–100
      - Open — pp. 101–102
      - Close — pp. 102–104
      - Save — pp. 104–105
      - Save As — pp. 106–107
      - Revert — p. 107
      - Page Setup… — p. 108
      - Print… — pp. 108–109
      - Quit — p. 109
    - The Edit Menu — pp. 109–111
      - The Clipboard — pp. 111–112
      - Undo/Redo — pp. 113–114
      - Cut — pp. 114–115
      - Copy — p. 115
      - Paste — pp. 115–116
      - Clear — p. 117
      - Select All — p. 117
      - Show Clipboard/Hide Clipboard — p. 117
      - Create Publisher… — pp. 117–118
      - Subscribe To… — p. 118
      - Publisher/Subscriber Options… — pp. 118–120
    - The Font Menu — pp. 120–122
    - The Size Menu — pp. 122–123
    - The Style Menu — p. 124
    - The Help Menu — p. 125
    - The Keyboard Menu — pp. 125–127
    - The Application Menu — p. 127
12. Keyboard Equivalents (Tables 4-1, 4-2, 4-3) — pp. 128–129
13. (Trailing, out of scope) Chapter 5 — Windows title page, p. 131 (lines 3850–3880)

Final line read: **3880 of 3880** (EOF). The chunk has no Part 2 introduction text; it begins at the Chapter 4 opener.
