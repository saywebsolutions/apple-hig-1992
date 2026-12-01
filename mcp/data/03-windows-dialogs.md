# Macintosh HIG (1992) — Chapter 5 Windows & Chapter 6 Dialog Boxes (distilled)

## Chapter 5 — Windows

### (Chapter introduction)
- **FACT** [general] Document windows contain user data; utility windows "float" above other windows and provide tools or controls usable while document windows are open. Dialog and alert boxes are also windows (covered in Ch 6). (p. 132)
- **PRINCIPLE** [general] Windows have standard appearances that create a sense of perceived stability: people have a standard way to view and interact with all the different kinds of data they create and store. (p. 132)
- **FACT** [general] A window is a view into the document; if the document is larger than the window, the window shows a portion of it. An application puts one or more windows on screen, each showing a view of a document or of auxiliary information used in processing the document. (p. 132)
- **DON'T** [general] Generally have only one window per document. Multiple windows for the same document can confuse the relationship of windows to icons — users may wonder "which window do I close to close the document?" (p. 132)
- **DO** [general] Provide multiple views of a document by implementing split windows or by adding utility windows, rather than multiple document windows. (p. 132)
- **FACT** [mac-specific] Standard window types: document window, movable modal dialog box, modal dialog box, modeless dialog box (Figure 5-1). (p. 133)
- **PRINCIPLE** [general] There are conventions for opening, closing, moving, sizing, scrolling, and zooming windows, so no matter which application people use they know how to control windows and adjust them in the workspace for particular tasks or work styles. (p. 133)
- **PRINCIPLE** [general] When people manipulate windows they see immediate visual feedback (e.g., a dotted outline tracks a moving window; opening/closing shows an illusion of the action). These mechanisms emphasize that the user is in control and can directly manipulate "real" interface objects. (p. 133)

### Window Appearance
- **FACT** [general] Document windows present a view into content people create and store; if larger than the window, a portion is shown. The system (Window Manager) supports the window frame; the application determines window content and what happens in the content area. (p. 134)
- **FACT** [general] Document windows also provide a graphic representation of opening, closing, and other operations performed on documents. Windows are usually, but not necessarily, rectangles. (p. 134)

#### Document Window Controls
- **FACT** [mac-specific] Standard document windows have standard structural components: title bar, size box (lower right), close box (title bar left), zoom box (title bar right), scroll bars, and content area (Figure 5-2). (p. 134)
- **PRINCIPLE** [general] Windows are designed for visual consistency across all monitors, from black-and-white to 24-bit color displays. (p. 135)
- **FACT** [mac-specific] On color monitors, colors and shades of gray are added to window frames and user controls to emphasize the areas users interact with (scroll boxes and arrows, zoom boxes, close boxes, size boxes). (p. 135)
- **FACT** [mac-specific] The window content area remains white on all systems and contents remain black and white unless the user assigns color to the content. The design uses color capabilities but maintains interface consistency. (p. 135)

#### Use of Color in Windows
- **FACT** [general] Color distinguishes the active window from other windows and enhances the appearance of user controls on the window frame. (p. 135)
- **FACT** [mac-specific] On color screens, scroll bars and title-bar racing stripes are gray; the close box, size box, zoom box, and scroll box are colored to make them more apparent. Borders of inactive windows are gray and recede into the background, so the active window's black frame emphasizes its position in front. (p. 135)
- **DO** [mac-specific] Use the standard window definition functions and standard control definition functions (scroll bars, scroll arrows, scroll box, close box, size box, zoom box — updated to draw in color) so your windows match system windows. (p. 136)
- **DO** [mac-specific] If you create your own windows, stay compatible with system appearance by using the standard window color table. (p. 136)
- **FACT** [mac-specific] Users can change the color used in window frames and dialog box frames via the Color control panel; using the standard window color table ensures your colors are consistent with any color the user can choose there. (p. 136)
- **FACT** [mac-specific] You can use the Palette Manager to associate a color palette with a window definition. (p. 137)

#### Utility Windows
- **FACT** [general] A utility window is a small accessory window providing additional tools or controls (e.g., a tool palette or a set of text attributes). Utility windows float on top of document windows; the user can open several at a time. (p. 137)
- **FACT** [general] The user can use any utility window directly from the active document window — no need to click once to activate the utility window and again to make a choice. (p. 137)
- **DO** [general] Use utility windows to present controls or settings that affect the active window, and to keep extremely important controls or information accessible at all times in the context of a user task. (p. 138)
- **DON'T** [general] Don't use utility windows when the need can be met with a modeless dialog box (user makes settings, then closes it) or by adding controls to the window frame (where appropriate), because utility windows take up screen space — especially a factor on smaller screens. (p. 138)
- **DO** [general] Your application must create and maintain its own utility windows. (p. 138)
- **DO** [general] Hide all utility windows whenever your application is in the background. (p. 138)
- **FACT** [mac-specific] Applications sometimes implement palettes in utility windows (see Ch 4 "Tear-Off Menus and Palettes," p. 92). (p. 138)
- **FACT** [mac-specific] Most utility windows don't have titles. The standard drag region at the top of a utility window is 11 pixels high. (p. 138)
- **DO** [mac-specific] If a utility window has a title bar with a title (text), make the title bar at least 19 pixels high (the height of a document window title bar). Reason: a smaller title bar with a title can't be localized for areas where the system font is never smaller than 12 points. (p. 138)
- **DO** [mac-specific] Fill a utility window title bar with a 25 percent pattern. (p. 138)
- **DON'T** [mac-specific] Don't use racing stripes in a utility window title bar. (p. 138)
- **DO** [mac-specific] You may include a close box and zoom box on utility windows; if you do, implement them with standard behaviors. (p. 138)
- **DO** [general] When a document window and a text-accepting utility window are both open, it's hard to make clear where keyboard input will appear — implement a way to clarify this, e.g., a secondary selection technique such as outlining the text in the inactive window (or making it gray on a color monitor) to distinguish active vs. inactive input areas. Show one active selection plus an indication of the secondary selection (Figure 5-7). (p. 138)
- **DO** [general] Managing text input/editing in a utility window is very difficult; if users are confused about where text will appear, implement a modeless dialog box with the same capability instead. (p. 138)

### Window Behaviors
- **PRINCIPLE** [general] Document windows provide immediate feedback about all user actions such as opening, closing, and changing the view of a document. (p. 139)

#### The Active Window
- **FACT** [general] Users can run many applications but interact with only one at a time — the active application (its small icon represents the Application menu in the menu bar). Likewise only one window is active at a time: the one the user is working in, frontmost and visually distinct. (p. 139)
- **FACT** [mac-specific] The active window's title bar displays racing stripes and the frame controls are visible; on color screens, scroll bar controls are colored. (p. 139)
- **DO** [general] Update the controls (such as scroll bars) in your frontmost window whenever the user switches to your application. (p. 139)
- **FACT** [general] All other windows (yours or another application's) are inactive. Things can happen to documents in inactive windows, but only the active window interacts with the user — e.g., Save affects only the active window. (p. 140)
- **FACT** [general] The user makes a window active by clicking anywhere in its content area or frame; it appears to move to the frontmost plane and previously covered parts become visible. (p. 140)
- **DO** [general] A click in an inactive application window activates it but makes no other change; the user must click again to make a selection. This protects the user from losing an existing selection when the window becomes active. (p. 140)
- **DO** [general] When a deactivated window is reactivated, reinstate it exactly as it was: scroll box in the same position and the same selection (if any) still highlighted. (p. 140)
- **DON'T** [general] Try not to create a great deal of flashing or other visual disturbance when updating windows; updates should be as undistracting as possible. (p. 140)
- **FACT** [mac-specific] When your window becomes inactive, active-state visuals reverse: close box, zoom box, size box, scroll box, and title-bar stripes disappear. (p. 140)
- **DON'T** [mac-specific] Don't display scroll bars and their controls (scroll box, arrows) in an inactive window; but keep the lines that outline the scroll bar area visible. (p. 140)
- **DON'T** [general] Don't display a selection in an inactive window — users may have difficulty determining where the next keyboard or mouse action will take effect. (You can use a secondary selection technique — an outline on black-and-white or gray on color — to indicate where a selection is in an inactive window.) (p. 140–141)

#### Opening Windows
- **FACT** [mac-specific] Users open windows by double-clicking a document icon in the Finder, choosing a file from a standard file dialog box, choosing New, choosing Open, or choosing a command that displays a dialog box. (p. 141)
- **DO** [mac-specific] Title a new window "untitled" in lowercase. If the user chooses New again without saving the first, title the second "untitled 2" (space between word and number), continuing to increment while the user keeps opening new windows without saving previously numbered untitled windows. (p. 142)
- **DO** [general] Add numbers to window titles only when more than one open untitled window is on screen. If the user saves the first window, open the next new one as "untitled." (p. 142)
- **DON'T** [general] Never capitalize "untitled" in a new window title — it makes the window look like it has a name and discourages people from saving the document with a meaningful name. (p. 143)
- **DON'T** [general] Don't number the first new window with the numeral one. Usually people open only one window, use it, save and name it, and move on; numbering a single instance doesn't make sense and is distracting. (p. 143)
- **DON'T** [general] Don't add punctuation of any kind to untitled window titles. Don't leave a title blank. (p. 143)
- **DO** [general] When the user opens an existing document, display the document's name exactly as it appears in the Finder icon; the document and window name must match at all times. (p. 143)

#### Window Display Order
- **FACT** [general] Windows appear in a hierarchy of layers; each application has its own stack of windows within which window types appear in a specified order. (p. 143)
- **FACT** [general] Standard document windows and modeless dialog boxes are on the lowest level (closest to the desktop). Modeless dialog boxes follow the same ordering as document windows, typically appearing on top of an open document window as if they were new document windows; order stays the same until the user activates a different one. (p. 144)
- **FACT** [general] Floating windows (utility windows, palettes) appear on top of document windows and modeless dialog boxes. (p. 145)
- **FACT** [general] A modal or movable modal dialog box appears on top of all modeless windows and utility windows. (p. 145)
- **FACT** [mac-specific] Windows beneath a modal dialog box are frozen in place and inactive, but the user can Command-drag them (one by one) to view their contents; they remain inactive. To see windows beneath a movable modal dialog box, the user moves the movable modal dialog box itself. (p. 145)
- **FACT** [general] The user cannot switch to another application while a fixed-position modal dialog box is showing; only movable modal dialog boxes allow switching applications without first dismissing the dialog. (p. 146)

#### Window Positions
- **PROCESS** [general] Whenever you display a window, decide where to put it and how big: consider what kind of window it is, what other windows are open and where, and the relationship of its content to other windows or dialog boxes. (p. 146)
- **DO** [general] Whenever the user has changed a window's initial size or location, maintain the user's preferred size and position. (p. 146)
- **DO** [general] Compare your application to the common situations described to determine positions for windows, including dialog and alert boxes. (p. 147)

##### The Default Position on a Single Screen
- **DO** [general] Open a new document window in the upper-left corner of the screen; open each additional new window below and to the right of its predecessor. (p. 147)
- **DO** [general] Before closing a window, check whether the user changed its size or position. Save window positions and reopen windows in the size and position the user left them. (p. 147)
- **DO** [general] If a user opens, moves, and closes a document without other changes, save the new window position but don't modify the document's date stamp. If the user didn't change size or position, don't save the position on close. (p. 147)
- **DO** [general] Before reopening a window, check that the saved size and state are reasonable for the current monitor(s), which may differ from where the document was last open (e.g., full-page display at work vs. 13-inch monitor at home); open in a window sized appropriately for the smaller monitor, not necessarily the saved size. (p. 147)

##### The Default Position on Multiple Screens
- **DO** [general] With multiple monitors, display the first new window in the upper-left corner of the screen containing the menu bar. If the user doesn't move it, place each additional window below and right of its predecessor. (p. 148)
- **DO** [general] If the user moves the window, display additional windows on the screen containing the largest portion of the frontmost window — to the lower right of the frontmost window if room permits, otherwise starting in that screen's upper-left corner (continuing relative to that new position). E.g., new window dragged to second screen → subsequent new windows go on the second screen. (p. 148)
- **DO** [general] Keep placing new windows on the screen where the user is working, each below and right of its predecessor. (p. 149)
- **DON'T** [general] A window's initial position must always be contained on a single screen — don't open a window across two screens; it would be awkward to appear initially on screens of different display depths and resolutions. (The user may choose to place it that way.) (p. 149–150)

##### Dialog Box and Alert Box Positions
- **DO** [general] Open dialog and alert boxes on the screen where the user is working. (p. 150)
- **DO** [general] On a single monitor (no related window open), center the dialog/alert horizontally, with one-fifth of the vertical desktop area (excluding the menu bar) above it and the rest below. (p. 150–151)
- **DO** [general] If the dialog/alert relates to a specific document, position it relative to the document window (centered over the active window), leaving one-fifth of the document visible above the box. Reason: reinforces the relationship of the two windows and puts the box near the user's focus. (p. 151)
- **DO** [general] With multiple monitors, display the box on the screen where the user's attention is (e.g., a find-and-replace dialog on the screen holding the active text document, not necessarily the menu-bar screen), leaving one-fifth of the document visible above it. (p. 152)

#### Closing a Window
- **FACT** [mac-specific] Users close windows with the Close command in the File menu, Command-W, or by clicking the close box. (p. 152)
- **FACT** [general] Your application determines visual and logical effects of closing; the window may seem to retreat into an icon or simply disappear. (p. 153)
- **DO** [general] On close, the application must do something with user data in the window — most commonly save it to disk and display it when the document is reopened. Store the window's last position and size and use them when reopening. (p. 153)
- **DO** [general] If the user changed document contents, display the save changes alert box (Ch 4 "Close," p. 102). Besides saving contents, store the user state (size and position) and record whether the window was in the system or user state. (p. 154)
- **DO** [general] If contents are unchanged but the window was moved, resized, or zoomed, it's a good idea to save the new window state without changing the date stamp and without prompting the save changes alert box. Either way, the window should have the same content, size, and position next time the document is opened (unless the user chose not to save content changes). (p. 154)

#### Moving a Window
- **FACT** [general] The user moves a window by dragging its title bar; a dotted outline follows the pointer until release, then the full window and contents appear at the new location. Moving doesn't affect the appearance of the document within the window. (p. 154)
- **FACT** [mac-specific] Moving an inactive window makes it active. Command-dragging moves a window without activating it: it stays in the same plane (stacking order unchanged) and remains inactive. (p. 155)
- **DON'T** [general] Never allow users to move a window to a position from which they cannot reposition it — e.g., don't allow windows to be moved completely off the screen. (p. 155)

#### Changing the Size of a Window
- **DO** [general] The application determines minimum and maximum window size; base them on the physical size of the display. With multiple monitors, calculate the display size of all attached screens (the user sets the screens' spatial relationship in the Monitors control panel; physical vs. conceptual space, Figure 5-25). (p. 156)
- **FACT** [mac-specific] The user resizes via the size box in the lower-right corner (if present): pressing and dragging moves a dotted outline; the upper-left corner stays anchored, and the outline's lower-right corner follows the pointer. (p. 156)
- **DO** [general] When the user releases the mouse button, redraw the window in the shape of the dotted outline. (p. 157)
- **PRINCIPLE** [general] Resizing affects only how much of the document is visible; it doesn't affect the position of the upper-left corner or the appearance of the part of the view still showing. (p. 157)
- **DO** [general] Exception: commands that by definition change the view (e.g., Reduce to Fit, which scales the view to fit the window) — if the user chose such a command and then resizes, change the view's scale appropriately. (p. 157)

#### Scrolling a Window
- **FACT** [general] Scroll bars change which part of a document is shown; only the active window can be scrolled. (p. 158)

##### Scroll Bars
- **FACT** [mac-specific] A scroll bar is a light gray rectangle with an arrow in a box at each end. A window may have a horizontal scroll bar, a vertical one, or both; vertical on the right side, horizontal along the bottom. (p. 158)
- **FACT** [general] Inside the scroll bar is the scroll box; at each end is an arrow pointing toward the portion of the document still hidden — clicking it scrolls more into view. The rest of the bar is the gray area. (p. 158)
- **FACT** [general] A scroll bar represents one dimension of the entire document; the scroll box represents the relative location, in the whole document, of the visible portion. (p. 159)
- **FACT** [general] Clicking a scroll arrow or the gray area moves the document and the scroll box with it; dragging and releasing the scroll box moves the document along with it. (p. 159)
- **FACT** [mac-specific] If the document is no larger than the window, the scroll bars are inactive: rectangles outlined, no gray area, no scroll box, hollow (outlined) arrows. (p. 160)
- **DON'T** [mac-specific] If the document window is inactive, don't show the scroll bar elements at all — only the outline of the scroll bar as a whole. (p. 160)
- **DO** [general] If a document has a fixed size smaller than the window's maximum size and the user scrolls to its right or bottom edge, you can display a gray background between the document edge and the window frame, indicating the content area has a fixed size smaller than the window's maximum. (p. 160–161)
- **DON'T** [general] Since scroll bars are used frequently, don't add lots of additional controls to the scroll bar region. Generally minimize interface complexity and use the established graphical language. (p. 161)
- **DO** [general] It's OK to add one control, like a split bar, at the top of the vertical scroll bar. With more than one control in this area it's hard for people to distinguish controls and click exactly the desired one; also it's hard to design small symbols that effectively convey the control's action. (p. 161)
- **DO** [general] A status bar (e.g., page indicator) at the left side of the horizontal scroll bar is not too intrusive: it takes little space, provides useful information, and doesn't reduce the scroll bar's working size by too much. (p. 161–162)
- **FACT** [general] Some applications put a page number inside the scroll box to indicate position, so the user sees it change while scrolling — information without added window complexity. (p. 162)
- **DO** [general] To keep window controls easy to use and understand, place the majority of features in the menus as commands. If you really want additional access to features, consider a utility window such as a palette with buttons instead of crowding the scroll bars (Figure 5-33 shows too many controls in a scroll bar). (p. 162)

##### Scrolling With the Scroll Arrows
- **FACT** [general] Clicking or pressing a scroll arrow reveals more of the document in the arrow's direction, so the document seems to move the opposite way. Clicking means "Show me more of the document that's hidden in this direction" (e.g., bottom arrow → document moves up). Pressing causes continuous movement. (p. 163)
- **FACT** [general] The scroll box moves in the direction of the clicked arrow and continues to represent the approximate position of the visible part relative to the whole document. (p. 163)
- **DO** [general] Each arrow click moves content one unit; the application defines the unit (word processor: one line of text; spreadsheet: one row or column by direction). For smooth scrolling, usually specify units of the same size throughout a document. (p. 163)

##### Scrolling With the Gray Area
- **FACT** [general] Clicking in the gray area advances the document by a windowful; scroll box and view move toward the click location. Pressing displays consecutive windowfuls until the mouse is released or the scroll box catches up to the pointer. (p. 164)
- **DO** [general] A windowful equals the window's height or width minus at least one unit of overlap (the same unit used for scroll-arrow movement), to maintain the user's context and provide a reference point. (p. 164)
- **FACT** [mac-specific] On keyboards with function keys, Page Up and Page Down also move the view by a windowful. (p. 164)

##### Scrolling by Dragging the Scroll Box
- **FACT** [general] The scroll box shows the visible portion's position relative to the whole (halfway down the bar ≈ halfway through the document). Dragging it to top/bottom shows beginning/end; it's the fastest way to go from one end of a long document to the other. (p. 164–165)
- **FACT** [general] If, while dragging the scroll box, the user moves the pointer out of the scroll bar (by a little more than the scroll box's width), the box stops following and snaps back to its original position; releasing then causes no scrolling. Moving back into the bar with the button held resumes tracking. This tracking is standard for controls in general (buttons, checkboxes, radio buttons). (p. 165)

##### Automatic Scrolling
- **PRINCIPLE** [general] Most of the time the user should control scrolling; but there are four cases where your application must scroll the document. (p. 166)
- **DO** [general] (1) When an operation's side effect makes a new selection or moves the insertion point, scroll to show the new selection — e.g., found text not currently visible; after a paste, scroll until the selection and new insertion point are visible. (p. 166)
- **DO** [general] (2) When the user enters keyboard information at a window edge, scroll automatically to display the new information; the user's focus is on it, so don't keep the document position and record input out of view. The app determines distance: word processor one line, database/spreadsheet one field; graphics apps should scroll to display an entire object when possible. Otherwise, consider redraw speed and adjust scroll amount to reduce flashing/redrawing. Scroll fast enough to be useful but not so fast that people get lost. (p. 167)
- **DO** [general] (3) When the user drags past the window edge while making an extended selection, scroll automatically in the pointer's direction, at the same rate as pressing the corresponding scroll arrow; in some cases vary the speed to be faster as the pointer moves farther from the edge. (p. 167)
- **DO** [general] (4) If the user selects something, scrolls away, then operates on the selection, scroll so the selection is showing before performing the operation — makes clear what is being changed. (p. 167)
- **DON'T** [general] Avoid unnecessary automatic scrolling — users want to control document position, so move it only as much as necessary. If part of a selection is showing after an operation, don't scroll at all. (p. 167)
- **DO** [general] Exception: if the hidden part of the selection is more important than the visible part, scroll to show it — e.g., a large text selection with only its bottom visible: when the user types, scroll to show the newly typed characters. (p. 167)
- **DON'T** [general] If scrolling in one orientation reveals the selection, don't scroll in both. (p. 167)
- **DO** [general] When possible, show context on either side of a selection; position a selection near the middle of a window rather than against a corner. When the selection is too large to show entirely, consider showing some context next to it rather than letting the selection fill the window. (p. 167)

#### The Zoom Box and Window Behavior
- **FACT** [general] The application sets the window's initial size and position: the standard state. The user can change size/location to a more useful user state, and toggles between the two with the zoom box — quickly gaining access to other icons/windows or viewing a document larger or elsewhere. (p. 168)
- **FACT** [mac-specific] The user must drag or resize a window at least seven pixels to change the user state. (p. 168)
- **DO** [general] Base the standard state on the size and location best suited to working on the document; never simply assume the standard state should be as large as the screen — monitors are often larger (sometimes much larger) than the most useful window size. Screen real estate is valuable; use screen-sized windows only when they make sense. (p. 168)
- **DO** [general] Example (word processor): standard-state width = page width or screen width, whichever is smaller; height = screen height or page length, whichever is smaller. Leave room on the right side of larger monitors so desktop icons aren't obscured when the user switches to the Finder. (p. 170)
- **DO** [general] When zooming from user state to standard state, first determine the appropriate standard size; move the window as little as possible and keep it on the screen. (p. 170)
- **DO** [general] Multiscreen: the standard state should be on the monitor containing the largest portion of the window (not necessarily the menu-bar monitor), so it may vary as the user moves the window; it must always be fully contained on a single screen. (p. 170)
- **FACT** [general] The user can't change the standard state, but the application may when appropriate — e.g., a word processor widens/narrows it to match a document width set in Page Setup. (p. 170)
- **DO** [general] Open a window in its last state when possible, but make sure the user state fits on the current screen (recompute size/location if it was previously on a different screen). Don't open a window off the user's screen. (p. 170)

#### Splitting a Window
- **FACT** [general] A split bar lets people view different parts of a document simultaneously; users drag it to divide a document into separately scrolling window panes, visually separated by a split line. Uses: viewing opening and conclusion of a document; viewing include statements while reading routines elsewhere; copying from one part and pasting into another. (p. 170–171)
- **FACT** [mac-specific] The split bar is a control 5 pixels high by the width of the scroll bar, contained in the scroll bar. The split line has a one-pixel space between its two lines. (p. 170)
- **FACT** [mac-specific] The user drags the split bar to where the new pane should begin; to remove a pane, drags it to within 3 pixels of the top or right of the scroll bar. (p. 171)
- **DO** [general] Make the split bar large enough for users to place the pointer on it accurately, but not so large that it attracts attention. (p. 171)

##### Window Pane Behavior
- **DO** [mac-specific] Place the split bar at the top of the vertical scroll bar, or to the left of the horizontal scroll bar, or both if you support both split types. The user can drag it anywhere along the scroll bar. (p. 172)
- **DO** [general] Show an outline of the split line following the pointer so the user can tell where the new pane will appear (like a moving scroll box outline). On release, split there and divide the scroll bar into separate scroll bars per pane. (p. 172)
- **FACT** [general] After a split, panes usually scroll independently in the orientation opposite the split and remain synchronized (locked) in the split's orientation — e.g., horizontal split: separate vertical scroll bars per pane on the right; one shared horizontal scroll bar at the bottom. (p. 172)
- **DO** [general] When the user splits a window, content that would be obscured by the split line or scroll bar should move down so it stays visible (scroll down by the split line height plus some additional space). (p. 172)
- **DO** [general] Let users select in one pane and Shift-click to extend the selection where the same data appears in another pane; dragging to extend a selection should auto-scroll the pane as a whole window would. (p. 172)
- **DO** [general] Save and restore split-line locations and pane contents whenever the user closes a document divided into panes. (p. 173)

##### One Split per Orientation
- **FACT** [general] You can allow only one split in a window; usually panes are locked in the direction of the split and move independently in the opposite direction (e.g., one horizontal split in a text document: panes scroll together horizontally, independently vertically). (p. 173)

## Chapter 6 — Dialog Boxes

### (Chapter introduction)
- **FACT** [general] Dialog boxes are windows providing a standard framework in which the computer presents alternatives for the user to choose; their purpose is to elicit responses, typically several at once (e.g., Print dialog: copies, pages, title page, other options). (p. 176)
- **FACT** [mac-specific] Choosing a menu item followed by an ellipsis (…) displays a dialog box. (The appearance of a dialog box does not necessarily mean the menu item should have an ellipsis.) (p. 176)
- **DO** [general] Phrase all requests for information in dialog boxes in plain language and in a nonthreatening manner. (p. 176)
- **FACT** [general] Alert boxes appear when the system or an application needs to communicate information: messages about error conditions and warnings about potentially hazardous situations or actions. An alert box is a type of dialog box and follows many of the same guidelines. (p. 176)
- **FACT** [general] Programmatically dialog/alert boxes are windows, but in the interface they're unique elements with specific appearance and behavior. A dialog box is a rectangle that may contain text, controls, and icons. (p. 176)
- **DO** [general] Each dialog box contains text indicating which command or condition caused it and what its function is (sometimes a title). (p. 176)
- **DO** [mac-specific] Dialog box text should be in the system font size, normally 12-point; text smaller than the system font size sometimes cannot be localized. (p. 176)
- **FACT** [general] Four types: modeless dialog boxes (getting input and making changes to a document; available until the user closes them); movable modal dialog boxes (requesting input/making changes while letting the user switch to another application; also lets the user see parts of a document a modal dialog would obscure); modal dialog boxes (force the user to provide necessary information before carrying out the current operation); alert boxes (a type of modal dialog box; communicate error conditions or prevent any other activity until the user responds to the error). (p. 176–177)
- **DO** [mac-specific] Users can change standard dialog box colors via the Color control panel — important if you create custom alert, modeless, movable modal, or modal dialog boxes. Use the default window color table with custom window definitions so colors stay consistent with user choices; the Palette Manager can associate a palette with a window definition. (p. 177)

### Modeless Dialog Boxes
- **FACT** [general] A modeless dialog box looks like a window without a size box, zoom box, or scroll bars; the user can move it, deactivate/reactivate it, and close it like a document window. (p. 178)
- **PRINCIPLE** [general] Modeless dialog boxes provide the most flexibility: they preserve user control so the user can do any task at any time or in any order, and don't interrupt workflow by locking out other actions. People can change documents, act on document data, or get information about documents or applications. (p. 178)
- **FACT** [general] They let people repeat an action as many times as needed without closing and reopening — useful for find-and-replace in a word processor or spreadsheet. (p. 178)
- **DO** [general] Use a modeless dialog box instead of a movable modal dialog box whenever possible, to preserve the user's ability to perform tasks in any order. (p. 178)
- **FACT** [general] Because they're movable, people can place them out of the way of their current point of interest, and keep several open — e.g., to compare information about several documents (like Finder Info windows). (p. 178)
- **DO** [general] When displaying a modeless dialog box, preset controls to logical values; whenever possible supply appropriate text in text entry fields so users verify rather than generate information from scratch. In any case, display a selection or insertion point in one text field (usually the "first") when the box appears. (p. 179)

#### Modeless Dialog Box Appearance
- **DO** [general] A modeless dialog box looks like a basic document window with a title bar; its title should be the same as the name of the menu item that displays it — without the ellipsis character if the item has one. (p. 179)
- **FACT** [mac-specific] Essential elements: title, title bar, close box, buttons (Figure 6-4). (p. 180)
- **DO** [mac-specific] Modeless dialog boxes behave like document windows: closed with the close box or the File menu's Close command; if you support menu keyboard equivalents, support Command-W to close modeless dialog boxes as well as windows. (p. 180)
- **DO** [general] A modeless dialog box always has a close box; don't implement buttons to make the window disappear. Users expect it to stay on screen until they explicitly dismiss it with the close box, not when they click a button. (p. 180)
- **DON'T** [general] Using a button to close a modeless dialog box confuses the distinction between modeless and modal dialog boxes; a modeless dialog without a close box also looks like a movable modal dialog box, creating more confusion. (p. 180)
- **FACT** [general] If the user activates another window while a modeless dialog box is open, that window appears in front of the dialog box. (p. 181)

#### Modeless Dialog Box Behaviors
- **FACT** [general] Covers using modeless dialog boxes to change attributes in a document or application and to perform actions on a document. (p. 181)

##### Menu Bar Access
- **FACT** [mac-specific] With a modeless dialog box shown, system software leaves the Help, Keyboard, and Application menus enabled but does nothing else; your application is responsible for access to the rest of the menu bar. (p. 181)
- **DO** [general] Disable only menus containing commands invalid in the current context. If the modeless dialog has editable text items, enable Cut, Copy, Paste, Clear (and other appropriate Edit commands). E.g., a search-and-replace dialog should allow the Edit menu (for its text items) and the File menu (to open another file to search); disable other menus whose commands can't be used inside the active modeless dialog. (p. 181)
- **DO** [general] After removing a modeless dialog box, always restore the menus to their previous states. (p. 181)

##### Accepting Changes in a Modeless Dialog Box
- **FACT** [general] One purpose of a modeless dialog box is to let the user change something in the active document or application (e.g., find and replace), by setting controls or typing in text entry boxes. (p. 182)
- **PRINCIPLE** [general] In general, all changes a user enters in a dialog box should appear to take effect immediately whenever possible. (p. 182)
- **DO** [general] There are three stages of action — keyboard input entered, data accepted/checked by the application, data takes effect; make these three states as clear as possible to the user. (p. 182)
- **DO** [general] Usually update controls like checkboxes and radio buttons immediately, displaying results as the user clicks; this feedback shows the information is accurate. If the application doesn't respond immediately, it's less clear when input goes into effect. (p. 182)
- **PRINCIPLE** [general] Deciding when input takes effect is a significant issue; reinforce interface consistency. People usually expect an action (clicking a button, closing a window) to make input take effect. Close box usually means "I'm done with this task"; Revert means "Go back to the previous state"; an action button such as Apply means "Do this task now." People expect pending changes entered and implemented with an action button to take effect when they switch to another application. (p. 182)
- **DO** [general] The actions the user performs to dismiss a modeless dialog box should signify they're finished with the task; implement modeless dialogs to respond to user expectations about the results of their actions. (p. 182)
- **PROCESS** [general] Decide when to error-check input. Approach 1: implement input as the user tabs between fields — drawback: it isn't clear changes are taking effect (no button click, no sense of completion), and if the user goes back to change a value the app must re-process input. (p. 182)
- **PROCESS** [general] Approach 2: queue input and activate it when the user clicks a button, closes the dialog, or switches applications — complication: if error checking waits until dismissal, you may have to present a modal dialog about an input error and force the user to start over. Checking as input is entered takes more time up front but warns the user immediately. (p. 183)
- **DO** [general] Also decide when to activate input. A pending intermediate state can cause security problems — e.g., changing file-server permissions via checkboxes: with immediate error checking there's a delay during which the user can't finish setting all permissions and the system may be temporarily less secure. Weigh the danger of a less-secure period against the inconvenience of waiting to error-check until all values are set. (p. 183)
- **FACT** [general] Apps differ in checking order: as numerals are entered, when the user clicks another field or presses Tab, or when an action button is clicked. Each can work if you provide appropriate feedback so users know what to expect and how to handle errors. (p. 183)
- **DO** [general] Decide whether to launch an operation automatically from input or require the user to launch it (button or close box): estimate its duration. Probably OK to run automatically if it returns control within a couple of seconds; the user should initiate any long operation, and you can warn that it will take a while, estimating the time when possible. (p. 183)
- **FACT** [mac-specific] Example — Finder Info window: the Locked checkbox takes effect immediately on click (checkbox reflects the action, which is immediately in effect). The application-memory-size text box displays input immediately but is verified/accepted when the window is closed — not dangerous to wait, and the user feels it's immediate because the field updates (accurate unless the user enters 0, in which case the previous value is used). (p. 183–184)
- **PROCESS** [general] Carefully evaluate each situation in each modeless dialog and choose the approach closest to users' needs and expectations; do usability testing to verify choices (see Ch 3 "Involving Users in the Design Process," p. 41). (p. 184)

##### Completing Commands
- **FACT** [general] Another purpose: complete an action begun with a menu command, where the user supplies additional parameters ("Do the task … in this way") or specific information the operation needs — e.g., a place to type the word being searched for. (p. 184)
- **DO** [general] Modeless dialog boxes should be dynamic, updating the document continuously while open; if a feature's dialog isn't designed to interact dynamically with the user, consider implementing it as a modal dialog box. (p. 184)

### Movable Modal Dialog Boxes
- **FACT** [general] A movable modal dialog box is a modal dialog with a title bar allowing it to be moved — borrowing movability from modeless dialogs. It suspends other actions within your application but lets the user switch to another application. (p. 185)
- **DO** [mac-specific] If the user clicks another window of the current application, play the system alert sound. If the user clicks another application's window or the desktop, that application's windows (or the Finder's) come to the front. (p. 185)
- **FACT** [general] Movable modal dialogs typically have no close box; the user closes them by clicking a button (see Ch 7 "Button Names," p. 206). (p. 185)
- **DO** [general] Use a movable modal dialog when the user may need to see document contents a modal dialog would obscure — e.g., a dialog making style changes to a selection the user wants to see. (p. 185)
- **DO** [general] Also use one when the application needs more information but it's not imperative to get it before the user acts in another application (it's still modal to the application); and to display the status of a long operation that can run in the background. (p. 186)

#### Movable Modal Dialog Box Appearance
- **FACT** [mac-specific] Design: a standard modal dialog box window plus a title bar with racing stripes; no close box or zoom box. This signals the box is modal (must be responded to before other actions in the active application) but movable. Essential elements: title, title bar, buttons to dismiss (Figure 6-8). (p. 186)
- **DON'T** [general] Don't put a close box in a movable modal dialog box — the only way to close it is a button. A close box confuses its appearance with a modeless dialog and leaves users unsure what to expect: would it mean "accept the changes I've made" or "close without using the input"? (p. 186)

#### Movable Modal Dialog Box Behaviors
- **DO** [general] Movable modal dialogs should respond like modal dialogs in most ways; ensure the dialog is modal within your application — the user must not be able to switch to another of your application's windows while it's active. (p. 187)
- **DO** [mac-specific] Allow your application to run in the background while a movable modal dialog is displayed (e.g., System 7 uses them to show an app busy with a time-consuming operation, such as the Finder copying files, while the user can still switch it to the background). (p. 187)

##### Menu Bar Access
- **FACT** [mac-specific] System software enables the Application, Help, and Keyboard menus and does nothing else; your application allows/disallows access to the rest as appropriate. (p. 187)
- **DO** [mac-specific] Leave the Apple menu enabled so the user can open other applications while the movable modal dialog is on screen. If it contains editable text items, enable Cut, Copy, and Paste plus other context-appropriate commands in the Edit and other menus. (p. 187–188)
- **DO** [general] Always restore menus to their previous states after removing a movable modal dialog box. (p. 188)

### Modal Dialog Boxes
- **FACT** [general] A modal dialog box puts the user in a mode of working only inside the dialog, temporarily suspending all other actions in the application and computer, forcing decisions before other actions (working on a document, switching applications). Users can cancel it, respond to a message, or set parameters/assign values to content in the active document. (p. 188)
- **FACT** [general] Modal dialogs are restrictive: they require the user to stop other activity. The user can't move one and can dismiss it only by clicking its buttons; clicking any other window or the desktop makes the system beep but nothing else happens. (p. 188)
- **FACT** [general] An alert box is a special case of modal dialog. Use alert boxes to get the user's attention to respond to an immediate need, warn of an impending situation, or force a necessary decision — e.g., the unsaved-changes dialog is an alert warning that unsaved changes will be lost. (p. 188–189)
- **PRINCIPLE** [general] Modal dialogs allow unambiguous state changes: action buttons confirm the action and indicate when changes take effect, avoiding the intermediate states of modeless dialogs where changes take effect without the user being aware. (p. 189)
- **DO** [general] Use modal dialogs when it's appropriate to restrict input to a certain order — when the application needs information before it can continue. (p. 189)
- **DON'T** [general] Though simple to implement, don't use modal dialogs too freely; you should rarely restrict the user's actions by forcing a mode. (p. 189)
- **DO** [general] Use a modal dialog when the application needs to preserve a user selection to act on it; this should be a task-specific, limited interaction affecting only the current task. (p. 189)
- **DO** [general] Modal dialogs suit short, simple tasks: the user typically completes the action and dismisses the dialog with a single button click, without a separate close step as sometimes needed with modeless dialogs. (p. 189)
- **DO** [general] Use a modal dialog for infrequent actions — e.g., Page Setup, set about once per document with no need for constant access; a modeless dialog would add no flexibility, and modal dialogs are typically easier to implement. (p. 189)
- **DO** [general] Modal dialogs are useful for temporal status — e.g., informing that a document was created with a different application version, or a status dialog showing progress converting a document to a new format. (p. 190)

#### Modal Dialog Box Appearance
- **FACT** [mac-specific] Modal dialogs have a double-outline border with no drag region: outer line 1 pixel thick, inner line 2 pixels thick. They cannot be moved or resized. Essential elements: double-outline frame, buttons to dismiss (Figure 6-14). (p. 190)

#### Modal Dialog Box Behaviors
- **FACT** [general] Covers menu bar access during a modal dialog and why to avoid more than one modal dialog at a time. (p. 191)

##### Menu Bar Access
- **FACT** [general] During a modal dialog most menus are inaccessible, but access to certain menus is sometimes useful; Help and Edit menus are usually active. You can enable some commands in some application menus. (p. 191)
- **FACT** [mac-specific] For modal dialogs without editable text items, system software (Dialog Manager/Menu Manager) can automatically provide appropriate menu access. (p. 191)
- **DO** [mac-specific] For modal dialogs with editable text items, handle menu access yourself: disable the Apple menu (or its first item) to take control, disable all application menus except Edit, and disable inappropriate Edit commands. Edit access helps users who prefer copy/paste between text fields over retyping. (p. 191)
- **DO** [mac-specific] On dismissal the Menu Manager restores menus to their prior state — unless your application handles its own menu access, in which case you must restore them. (p. 192)

##### Stacking Modal Dialog Boxes
- **DO** [general] Ideally a user sees only one modal dialog box at a time; never more than two on screen at once. (p. 192)
- **FACT** [mac-specific] Example: saving with the same name as an existing file shows an alert over the standard file dialog asking whether to replace. Replace → both disappear and the action completes; Cancel → only the alert disappears, leaving the save dialog so the user can, e.g., save under a different name. (p. 192)
- **DO** [general] If a second modal dialog is unavoidable, obscure as little of the first as possible (so users keep context), and dim the first (background) dialog — dim its border and buttons and unhighlight any text selection, storing the selection to restore when the second is dismissed. Dimming focuses attention on the active dialog where the user must click. (p. 192)
- **DON'T** [general] Avoid closing a modal dialog and displaying another in response to a user action — a "tunneling modal dialog box" syndrome that is hard to recover from: without the previous dialog for context the user can't predict what will happen next or get back to the last place. Don't trap users in a maze of dialog boxes. (p. 193)

### Alert Boxes
- **FACT** [general] Alert boxes are a special case of modal dialog, displaying messages about situations ranging from interesting to dangerous; each alert type has a corresponding icon. (p. 193)
- **DON'T** [general] An alert box contains only an icon, text, and buttons — no other controls. (p. 193)
- **FACT** [general] Alert boxes are modal to the application and don't allow switching applications; the only way to close one is to click a button. Use the same guidelines as for modal dialogs in deciding when to use them. (p. 194)

#### Alert Box Appearance
- **FACT** [mac-specific] Alerts have the standard modal dialog frame (double-outline) plus an icon signifying the severity of the message, and buttons to dismiss (Figure 6-17). See Ch 11 "Dialog Box Messages" (p. 310) for writing alert messages. (p. 194)

##### Note Alert Boxes
- **FACT** [mac-specific] First level; uses the talking-face icon; provides nonthreatening information. Usually only one button, OK — the user can only acknowledge. (p. 194)
- **DO** [general] Use a note alert to convey useful information that presents no threat such as loss of data. (p. 195)

##### Caution Alert Boxes
- **FACT** [mac-specific] Second level, more severe; icon is a triangle with an exclamation point. Warns in advance of a potentially dangerous action — a safety net. (p. 195)
- **DO** [mac-specific] Caution alerts always contain two buttons: OK or Continue, and Cancel — letting the user continue the dangerous action or cancel and do something else. (p. 195)
- **DO** [general] Make OK/Continue the default button, unless the user has to perform some other task to prevent the loss of data. (p. 195)
- **DO** [general] Use a caution alert whenever users are about to complete an action causing irretrievable data loss or any other potentially dangerous situation. (p. 195)

##### Stop Alert Boxes
- **FACT** [mac-specific] Third and most severe level; icon is a hexagon with an open hand (resembles a stop sign in some locales). Notifies the user that an action cannot be completed. Typically one button, OK — the user can only acknowledge and dismiss. (p. 196)
- **DO** [general] If the stop icon is offensive in a region where you market your application, replace it with a more appropriate stop icon when localizing. (p. 196)
- **DO** [general] Use stop alerts when the user tries to complete an action that is impossible in the current context. (p. 196)

### Basic Dialog Box Layout
- **DO** [general] Place buttons in functional and consistent locations — consistent within your application and across your other applications. Alert boxes follow the same layout guidelines. (p. 196)
- **DO** [general] Place the action button in the lower-right corner with Cancel to its left. (p. 196)
- **DO** [general] The default button is not necessarily the lower-right button; it should be the action the user is most likely to want. Reason: keeps action and Cancel buttons consistently placed — if the default were always lower-right, buttons would move depending on which was default. (See Ch 7 "Button Behavior," p. 205.) (p. 196)
- **DO** [general] Use a consistent amount of white space between the dialog border and its elements, for a balanced appearance. (p. 196)
- **FACT** [mac-specific] Recommended spacing of buttons and text in dialog and alert boxes, including placement of the alert icon (Figure 6-21): A = 13 white pixels; B = 23 white pixels. The figure marks these distances around the box edges, buttons, text, and icon, but which gap each label applies to is not recoverable from the extracted text. Measurements reflect visual on-screen appearance, not resource-editor (ResEdit) settings. (p. 197)
- **PRINCIPLE** [general] The Western reader's eye tends to move from upper left to lower right: put the initial impression (e.g., the alert icon) in the upper-left area and the buttons the user clicks in the lower right — makes it easier to identify what's important. (p. 197)
- **DO** [general] Plan for localization: dialog text may grow or shrink and alignment may vary — e.g., Arabic and Hebrew read right to left, so items in such dialogs should be right-aligned (toolbox routines handle component alignment). Create dialog items of the same size so they align properly with right-to-left scripts (see Ch 2 "Worldwide Compatibility," p. 16). (p. 197)

### Keyboard Navigation in Dialog Boxes
- **FACT** [general] Users navigate keyboard-accepting elements (text boxes, scrolling lists) by clicking the element, pressing Tab to cycle forward, or Shift-Tab to move backward. (p. 198)
- **FACT** [general] Some scrolling lists accept keyboard navigation: arrow keys move one item at a time; typing the beginning character(s) of a name selects it (type selection). [mac-specific: before System 7 type selection worked only in the standard file Open dialog; System 7 extended it to other lists such as Finder window file lists and the Chooser device list.] (p. 198)
- **DO** [general] When a dialog has more than one element that can accept keyboard input, indicate which element is currently accepting it. For text entry boxes, a blinking insertion point or selected text range is the standard indicator. (p. 198)
- **FACT** [mac-specific] An active scrolling list's indicator is a rectangular border 2 black pixels thick, separated from the list by 1 pixel of white space (e.g., AppleTalk Zones list in the Chooser). (p. 198)
- **DO** [general] Since all typing goes to the active window, have only one active area and only one indicator at any time. (p. 199)
- **DON'T** [general] If a dialog has only one scrolling list and no other keyboard-accepting elements, it's not necessary to outline the list (e.g., standard file Open dialog: type selection works but the list has no border). (p. 199)

### Dialog Box Messages
- **DO** [general] Write messages in dialog and alert boxes that make sense to the user; use simple, nontechnical language; don't provide system-oriented information the user can't respond to. (p. 199)
- **DO** [general] When possible, give information that helps explain how to correct the problem (Figure 6-23 replaces the old message "The application is busy or missing."). (p. 199)
- **DO** [general] Use the name of the document or application in the message — e.g., "Save changes to the TeachText document "Annual Report" before quitting?" rather than "Save changes before quitting?" — helping users working with several documents/applications decide about each individually. (See Ch 11 "Dialog Box Messages," p. 310; Ch 7 "Button Names," p. 206.) (p. 199)

### Standard File Dialog Boxes
- **FACT** [mac-specific] Standard file dialog boxes (called "directory dialog boxes" in user documentation) let users operate on files on storage media (hard disk, floppy, file server): view files, open and save documents, view desktop elements; navigate folder levels and other media. They show a file's position relative to its disk; the desktop is the top level of the hierarchy, reached via the Desktop button to see mounted media. The user can view and select storage media; the text says the user "can see other desktop entities such as the Trash folder" (as printed). The Save As dialog includes a New Folder button for creating a folder to store the document. (p. 200)
- **DO** [general] If you don't use the system's default Open/Save dialogs, at least replicate the organization and appearance of the standard file dialog boxes. (p. 200)

### Save Changes Alert Box
- **FACT** [general] The standard alert shown when a user closes a document with unsaved changes or quits with an open document with unsaved changes. Its standardized appearance and button placement let users quickly identify a potentially dangerous situation. (p. 201)
- **DO** [mac-specific] Use the caution alert box with the caution icon in the upper-left corner, signaling users to carefully consider the message before clicking the default button or pressing Return. Keep the icon always in the same predictable location so users recognize it as a warning. (p. 201)
- **DO** [general] Button names correlate to the action performed: Save, Don't Save, Cancel. Verbs reinforce each action's identity — "Don't Save" gives much more context than "No." (p. 201)
- **DO** [general] To prevent accidental clicks, always keep safe buttons apart from buttons that could cause data loss; standardized safe button locations add a further safeguard. (p. 201)
- **DO** [mac-specific] Place Save in the lower-right corner with Cancel to its left; place Don't Save left-aligned with the message text. Make Save the default button (linked to Return or Enter), so the user is less likely to accidentally click or keystroke Don't Save and cause irretrievable data loss. (p. 201)
- **DO** [general] Include the application name and document name in the message; at shutdown several save-changes alerts may appear for several open documents, and this context identifies which application and document each refers to. (p. 202)

## Coverage log
Headings encountered, in order (file lines 1–3738):
- Chapter 5 Windows (intro) — pp. 132–133
- Window Appearance
  - Document Window Controls
  - Use of Color in Windows
  - Utility Windows
- Window Behaviors
  - The Active Window
  - Opening Windows
  - Window Display Order
  - Window Positions
    - The Default Position on a Single Screen
    - The Default Position on Multiple Screens
    - Dialog Box and Alert Box Positions
  - Closing a Window
  - Moving a Window
  - Changing the Size of a Window
  - Scrolling a Window
    - Scroll Bars
    - Scrolling With the Scroll Arrows
    - Scrolling With the Gray Area
    - Scrolling by Dragging the Scroll Box
    - Automatic Scrolling
  - The Zoom Box and Window Behavior
  - Splitting a Window
    - Window Pane Behavior
    - One Split per Orientation
- Chapter 6 Dialog Boxes (title p. 175; intro pp. 176–177)
- Modeless Dialog Boxes
  - Modeless Dialog Box Appearance
  - Modeless Dialog Box Behaviors
    - Menu Bar Access
    - Accepting Changes in a Modeless Dialog Box
    - Completing Commands
- Movable Modal Dialog Boxes
  - Movable Modal Dialog Box Appearance
  - Movable Modal Dialog Box Behaviors
    - Menu Bar Access
- Modal Dialog Boxes
  - Modal Dialog Box Appearance
  - Modal Dialog Box Behaviors
    - Menu Bar Access
    - Stacking Modal Dialog Boxes
- Alert Boxes
  - Alert Box Appearance
    - Note Alert Boxes
    - Caution Alert Boxes
    - Stop Alert Boxes
- Basic Dialog Box Layout
- Keyboard Navigation in Dialog Boxes
- Dialog Box Messages
- Standard File Dialog Boxes
- Save Changes Alert Box
- (Chapter 7 Controls title page, p. 203 — start of next chunk; no content)

Final line read: 3738 of 3738 (EOF).
