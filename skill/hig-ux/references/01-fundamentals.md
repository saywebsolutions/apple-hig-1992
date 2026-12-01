# Macintosh Human Interface Guidelines (1992): Front Matter Tail, Preface, Part One "Fundamentals"

Source: chunks/A_fundamentals.txt (lines 1–2826). Page numbers are the printed book pages, taken from the running footers.

## Front Matter (tail of List of Figures and Tables)

- **FACT** [mac-specific] The chunk opens with the end of the List of Figures and Tables (Table 11-1 through Figure 11-17, pp. 307–325, covering user-documentation translation, capitalization, button names, alert box messages, colons, help-system question categories, and help balloons for buttons, menu titles, menu items, radio buttons, checkboxes, tool palettes, icons, and text entry boxes). These are index entries only, with no guidance. (pp. xix–xx)

## Preface

### About This Book
- **FACT** [general] The book explains the whys and hows of the Macintosh interface, both in general terms and in specific detail. It links the philosophy behind the interface to how interface elements are actually implemented. (p. xxi)
- **FACT** [general] It uses examples of good design, including individual and iterative examples, along with discussion of why to follow the guidelines. It also includes marked examples of what not to do, each discussed to show what's inappropriate and how to fix it. (p. xxi)

### Who Should Read This Book
- **FACT** [general] The audience is designers, human interface professionals, and engineers who build products for Macintosh, plus managers, planners, and anyone interested in human interface design in general. The book assumes the reader knows Macintosh concepts, terminology, and applications. (p. xxi)

### What's New in Macintosh Human Interface From Apple
- **FACT** [mac-specific] The guidelines were previously spread across *Inside Macintosh*, *Human Interface Guidelines: The Apple Desktop Interface*, and *Human Interface Notes*. This book collects all current guidelines. (p. xxii)
- **FACT** [mac-specific] *Inside Macintosh* has topic-specific HI information (for example, Edition Manager and Dialog Manager) and technical implementation details, but not the philosophy or the rationale for using elements properly. You need both books. (p. xxii)

### About Making It Macintosh
- **FACT** [mac-specific] *Making It Macintosh* is a companion CD-ROM. It has animated examples of common implementation problems, solutions to them, and discussion of how to approach similar problems. It can be used with this book or on its own. (p. xxii)

### What's in This Book
- **FACT** [general] There are three major sections, and the book can be read straight through or used as a reference. (p. xxii)
- **FACT** [general] The Basic Philosophy (Part One) covers key design principles and considerations, how to build human interface work into design and decision-making, and how to involve users to make sure the product serves them and conforms to the guidelines. (pp. xxii–xxiii)
- **FACT** [general] The Interface Elements (Part Two) defines interface parts with right and wrong examples, gives implementation information, and shows how to combine elements with behaviors, aesthetics, and language. (p. xxiii)
- **FACT** [general] The appendixes are: A, Resources (societies, conferences); B, Bibliography; C, an evaluation checklist to check a product against the intent of the guidelines. A glossary and an index follow. (p. xxiii)

### Visual Cues Used in This Book
- **FACT** [general] The book uses three example markers: correct usage; OK or improved (still worth improving further); and wrong usage, which calls out common mistakes. Boldface marks a newly defined term that appears in the glossary. (p. xxiii)

## Part One — Fundamentals

- **FACT** [general] Part One presents the philosophy and psychology behind the interface: design principles and considerations, how to build good HI into design and decision processes, how to involve users throughout design, and how to work with and go beyond the guidelines while keeping their spirit and intent. Its chapters are Human Interface Principles, General Design Considerations, and Human Interface Design and the Development Process. (p. 1)

## Chapter 1 — Human Interface Principles

- **FACT** [general] Apple designs products around basic principles of human-computer interaction. Technical knowledge of the interface is key, but understanding the theory behind it helps you create an excellent product. This chapter is the theoretical base for the practical material in Part Two. (p. 4)

### The Human Interface Design Principles
- **FACT** [general] The principles exist to help products meet the Macintosh standard, and to base design on what is known about people and how they operate in the world. (p. 4)
- **PRINCIPLE** [general] You can't satisfy every principle all the time. When they conflict, decide which principle or set of principles matters most in the context of the task you're solving. (p. 4)

### Metaphors
- **PRINCIPLE** [general] Use metaphors to draw on people's knowledge of the world when conveying concepts and features. (p. 4)
- **DO** [general] Use metaphors that involve concrete, familiar ideas, and make them plain, so users have a set of expectations to apply to the computer environment. (p. 4)
- **FACT** [mac-specific] Example: people store paper documents in file folders, so storing computer documents in folders that look like file folders makes sense. People can organize hard disks the way they organize file cabinets. (p. 4)
- **FACT** [mac-specific] The desktop is the primary Macintosh metaphor: a surface for keeping tools and documents. Other metaphors are integrated into it, such as folders and the trash can (which makes sense on a desktop even though most trash cans don't sit on desks). Menus extend the metaphor: choosing from a computer menu is like choosing from a restaurant menu, and the term "menu" reinforces that idea. (p. 5)
- **PRINCIPLE** [general] A metaphor suggests a use but doesn't define or limit the implementation. A paper folder has limited capacity, but a computer folder can hold files up to the hardware's capacity. This is an advantage the computer offers. (p. 5)
- **DO** [general] Strike a balance between the metaphor's suggested use and the computer's ability to support and extend it. (p. 5)

### Direct Manipulation
- **PRINCIPLE** [general] Direct manipulation lets people feel they directly control the objects the computer represents. An on-screen object stays visible while the user performs physical actions on it, and the effect of each operation is immediately visible. (p. 5)
- **FACT** [mac-specific] Examples: moving a file by dragging its icon; placing the cursor in a text field by clicking at the spot (Figure 1-1: dragging a folder icon across the desktop). (pp. 5–6)
- **PRINCIPLE** [general] Users expect physical results from their actions, and they want their tools to give feedback. Example: moving a drawing tool makes a line appear. (p. 6)
- **DO** [general] Meet what users want:
  - show what actions are available at any moment;
  - warn of grave consequences *before* any damage is done, while they can still change their minds;
  - give clues that a command is being carried out, or, if it can't be, say why not and what they can do instead;
  - highlight topics of interest.
  (p. 6)
- **DO** [general] Use animation sparingly. Used that way, it is one of the best ways to show that a requested action is being carried out. Example: animated pointers during a long process such as saving a large document reassure users the task is going without problems. (p. 6)

### See-and-Point
- **PRINCIPLE** [general] Users act by choosing from alternatives shown on the screen, selecting objects and performing activities by pointing with a pointing device (typically a mouse). (p. 7)
- **FACT** [general] Two paradigms share two assumptions: users can see on the screen what they're doing, and they can point at what they see. Both are based on noun-then-verb. (p. 7)
- **FACT** [general] Paradigm 1 (select, then choose): the user selects an object (noun), then chooses an action (verb). All actions available for the selection are listed in menus, so unsure users can refresh their memory by scanning the menus and can choose any action without remembering a command or name. (p. 7)
- **FACT** [mac-specific] Paradigm 1 example: click a document icon, then choose Print from the File menu. (p. 7)
- **FACT** [general] Paradigm 2 (drag onto): the user drags an object (noun) onto another object that has an action (verb) associated with it. No menu choice is involved, but it's clear what happens when one object is placed on another. (p. 7)
- **FACT** [mac-specific] Paradigm 2 example: dragging icons to the Trash, to folders, or to disks. Dragging a document to the Trash means discard it. (p. 7)
- **DO** [general] For drag-onto to work, users must recognize what a target object is for. Make objects look like what they do in the real world. If the document icon didn't look like paper with text, or the Trash didn't look like a place to discard things, the interface would be harder to use. (p. 7)

### Consistency
- **PRINCIPLE** [general] Consistency lets people transfer knowledge and skills from one application to another. (p. 7)
- **DO** [mac-specific] Use the standard Macintosh interface elements to get consistency within your application and benefit from consistency across applications. (p. 7)
- **FACT** [general] Visual consistency helps people learn and then recognize the interface's graphic language. Example: once users know what a checkbox looks like, they don't need another symbol for making choices. (p. 7)
- **FACT** [general] Behavioral consistency means people learn actions like clicking and pointing only once, then explore new applications or features with skills they already have. (pp. 7–8)
- **FACT** [general] Consistency benefits typical users, who split their time among several applications. It also benefits developers, because users build on prior experience when learning a new application. (p. 8)
- **PROCESS** [general] Ask whether your product is consistent:
  - within itself;
  - with earlier versions of your product;
  - with Macintosh interface standards;
  - in its use of metaphors;
  - with people's expectations.
  (p. 8)
- **FACT** [general] Matching people's expectations is the hardest kind of consistency, because the audience is wide and expertise varies. Address it by weighing consistency issues against your target audience and their needs. (p. 8)

### WYSIWYG (What You See Is What You Get)
- **DON'T** [general] Hide features behind abstract commands. People should be able to see what they need when they need it. Example: menus list commands so people see their choices instead of remembering and typing command names. (p. 8)
- **DO** [general] Make all available features findable. If you need to "hide" features at first, give people information about where to find more choices. (p. 8)
- **FACT** [general] A stepped interface reveals relevant information in steps. It shows the choice most users want most of the time and provides a way to get more choices (see Using Progressive Disclosure, p. 35). (p. 8)
- **DO** [general] Make sure there's no significant difference between what the user sees on screen and what they get after printing. (p. 9)
- **DO** [general] Let the user control both content and format (spatial layout and font choices) of the document. (p. 9)
- **DO** [general] Show the results of changes quickly and directly. The user shouldn't have to wait for a printout or mentally calculate how the screen will look on the printed page. (p. 9)

### User Control
- **PRINCIPLE** [general] The user, not the computer, should initiate and control actions. People learn best when they're actively engaged. (p. 9)
- **DON'T** [general] Have the computer act while the user only reacts within a limited set of options. Don't have it "take care" of the user by offering only alternatives judged "good" for them, or by "protecting" them from detailed decisions. Both approaches mistakenly put the computer in control. (p. 9)
- **PRINCIPLE** [general] Balance giving users the capabilities they need with preventing them from destroying data. (p. 9)
- **DO** [general] Where data could be destroyed accidentally, warn the user (usually with an alert box) about the potentially undesirable situation, and still let them proceed if they confirm. This "protects" users while leaving them in control. (p. 9)

### Feedback and Dialog
- **PRINCIPLE** [general] Keep users informed about what's happening. Give feedback as they do tasks, and make it as immediate as possible. (p. 9)
- **DO** [general] When the user starts an action, give a visual or auditory indicator (or both) that input was received and is being processed. (p. 9)
- **DO** [general] Give as much information as possible about how long operations take. (p. 9)
- **DO** [general] When the app can't respond because it's processing another task, tell the user what to expect: describe any delays, why they occur, and how long they'll take. Whenever possible, tell the user how to get out of the current situation. (p. 9)
- **DO** [general] Give direct, simple feedback people can understand. (p. 9)
- **DON'T** [general] Write messages like "The computer unexpectedly crashed. ID = 13." Most people wouldn't know what to do. Spell out the exact situation that caused the error (for example, not enough memory to complete the task) so the user knows how to avoid it in the future. (p. 9)
- **FACT** [general] Figure 1-2 contrasts an unhelpful message with one that gives useful, helpful information. (p. 10)

### Forgiveness
- **PRINCIPLE** [general] Build in forgiveness to encourage exploration. Forgiveness means actions are generally reversible. People need to feel they can try things without damaging the system, so create safety nets that make them comfortable learning and using the product. (p. 10)
- **DO** [general] Always warn people before they start a task that will cause irretrievable data loss. Alert boxes are a good way to do this. (p. 10)
- **PRINCIPLE** [general] When options are presented clearly and feedback is appropriate and timely, learning should be relatively error-free. Frequent alert boxes are therefore a good sign that something is wrong with the program design. (p. 10)

### Perceived Stability
- **PRINCIPLE** [general] Computers add complexity, so people need stable reference points to cope. The interface should be understandable, familiar, and predictable. (p. 11)
- **FACT** [mac-specific] Visual stability comes from the desktop (a 2-D space on which objects are placed) and from consistent graphic elements (menu bar, window border, and so on) that maintain the illusion of stability. (p. 11)
- **PRINCIPLE** [general] What you preserve is the *perception* of stability, not stability in any strict physical sense. (p. 11)
- **PRINCIPLE** [general] Conceptual stability comes from a clear, finite set of objects and a clear, finite set of actions on them. (p. 11)
- **DO** [general] When actions are unavailable, dim them rather than removing them from the display. (p. 11)

### Aesthetic Integrity
- **PRINCIPLE** [general] Aesthetic integrity means information is well organized and consistent with visual design principles: things look good on screen and the display technology is high quality. (p. 11)
- **DO** [general] People spend a lot of time looking at the screen, so make products pleasant to look at for a long time. Consider investing in a graphic designer; the text says the skills are well worth the expense. (p. 11)
- **DO** [general] Keep display graphics simple. Limit the number of elements and their behaviors to improve usability. (p. 11)
- **FACT** [general] Graphics (icons, windows, dialog boxes, and so on) are the basis of effective human-computer interaction and must be designed with that in mind. (p. 11)
- **DON'T** [general] Clutter the screen with too many windows, overload the user with complex icons, or put dozens of buttons in dialog boxes. (p. 11)
- **DON'T** [general] Change the meaning of standard items; follow the interface's graphic language. Example: using checkboxes sometimes for multiple choices and sometimes for exclusive choices dilutes the element's meaning. (p. 11)
- **DON'T** [general] Use arbitrary graphic images to represent concepts. Nonstandard symbols in menus, dialog boxes, and other elements may be clear to you but look different and distracting to others. (p. 11)
- **DO** [general] If you need nonstandard symbols, use images that convey meaning through representation, analogy, or metaphor (see Extending the Interface, p. 38). (p. 11)
- **FACT** [general] Figure 1-3 shows how confusing arbitrary symbols are, compared with a simple menu using standard symbols. (p. 12)
- **DO** [general] Match each graphic element to users' expectations of its behavior. Push buttons look like they push in rather than slide sideways, and slider indicators slide to change values. (p. 12)
- **DO** [general] Give users some control over the look of their environment. This lets them express their style and individuality, and it reduces the designer's burden of appealing to every user. (p. 12)
- **DO** [general] When a user sets up their environment in a certain layout, keep it that way until the user changes it. (p. 12)

### Modelessness
- **PRINCIPLE** [general] Where possible, make features modeless so people can do what they want when they want. (p. 12)
- **DON'T** [general] Avoid modes. A mode typically restricts what the user can do while it's in effect and locks them into one operation until it's finished. Modelessness allows more than one operation at a time and gives the user more control. Preserve the user's control of the task and the order of operations. (p. 12)
- **PRINCIPLE** [general] Modes aren't forbidden; sometimes a mode is the best solution. Most acceptable modes fall into these categories:
  - Long-term modes, such as word processing versus graphics editing; in this sense each application is a mode. (p. 12)
  - Short-term "spring-loaded" modes, where the user must keep doing something to maintain the mode, such as holding the mouse button to scroll text or holding Shift to extend a text selection. (p. 13)
  - Alert modes, where the user must fix an unusual situation before continuing. Keep these to a minimum. (p. 13)
- **PRINCIPLE** [general] Other modes are acceptable if they do one of the following:
  - emulate a familiar real-life situation that is itself modal (choosing tools in a graphics application, like choosing physical drawing tools);
  - change only attributes of something, not its behavior (boldface and underline modes of text entry);
  - block most other normal operation to emphasize the modality, as with error conditions the software can't cure (for example, a dialog box that disables all menu items except Close).
  (p. 13)
- **DO** [general] If you use modes, give a clear visual indicator of the current mode, placed near the object the mode affects most. Example: the pointer in graphics apps changes to a pencil, paintbrush, spray can, or eraser. (p. 13)
- **DO** [general] Make it very easy to get into and out of a mode (for example, by clicking a different palette symbol). (p. 13)

### Additional Issues to Consider
- **FACT** [general] These are several more issues worth thinking about during design. (p. 13)

### Knowledge of Your Audience
- **PRINCIPLE** [general] Identifying and understanding your target audience are among the most important first steps. Study the people in your target audience to create a product they can and will use. (p. 13)
- **PROCESS** [general] Write scenarios describing a typical day for a person who uses this type of product. Consider their work spaces, tools, constraints, and limitations. You can also visit actual workplaces and study how people do their jobs. (p. 13)
- **PROCESS** [general] Analyze the steps needed for each task you expect people to want to do. Then design to support those tasks step by step, thinking about how a person would move logically from one place to the next. (p. 13)
- **DO** [general] Involve users throughout the design process and observe them in their environment. Test prototypes and development products with people who fit your audience description. Listen to their feedback and address their needs. (p. 14)
- **PRINCIPLE** [general] Develop with people and their capabilities in mind, not computers and their capabilities (see Involving Users in the Design Process, p. 41). (p. 14)

### Accessibility
- **PRINCIPLE** [general] The computer should be accessible to everyone who chooses to use it. Your audience will likely include people who differ from the "average" user you picture, in age, style, and ability, and possibly with physical or cognitive limitations or linguistic differences. Identify how individuals differ and what special needs they have. (p. 14)
- **DO** [general] Make it easy to interact with your product through different input and output devices. (p. 14)
- **DO** [general] If you build specialized hardware or software for people with physical limitations, work with application developers so their software supports your products. (p. 14)
- **DO** [general] Build worldwide support into designs from the start, and take stock of your audiences' cultural and linguistic needs and expectations (see Worldwide Compatibility, p. 16, and Universal Access, p. 24). (p. 14)

## Chapter 2 — General Design Considerations

- **FACT** [general] This chapter covers three areas: worldwide compatibility (support for multiple script systems and multicultural sensitivity), universal access (alternative input and output devices for people with disabilities), and collaborative computing (groups on local networks, and users of remote networks). (p. 16)
- **PRINCIPLE** [general] Plan for all three from the beginning of development. This saves time, money, and development problems, and gives you a product that is immediately useful to a wide range of people. (p. 16)

### Worldwide Compatibility
- **FACT** [mac-specific] The script management system (one or more script systems, the Script Manager, and other text-handling managers) lets applications handle text in many languages. (p. 16)
- **PRINCIPLE** [general] It is much easier to include worldwide compatibility from the start than to add script-system support after the product is complete. This may mean designing the app to be easy to localize. (p. 16)
- **FACT** [general] Localizing means adapting for a specific area by translating menus, dialog boxes, alert boxes, and content areas into a language or regional dialect. (p. 16)
- **FACT** [mac-specific] References: *Inside Macintosh: Text*, *Inside Macintosh: Overview*, *Guide to Macintosh Software Localization* (APDA). (p. 16)

### Cultural Values
- **DO** [general] Make sure visible interface elements can be localized. Regions differ in their use of color, graphics, calendars, text, and representation of time. (p. 17)
- **FACT** [general] Example: US file folders are flat with tabs, while European ones are more like narrow cardboard boxes. You may want to localize graphics or text colors for different regions. (p. 17)
- **DON'T** [general] Graphics can enhance an app but can also offend. Cultures assign different values to colors, living creatures, plants, and objects. Example: the owl means wisdom in the US but witchcraft and black magic in Central America. (p. 17)
- **DON'T** [general] Avoid seasons, holidays, and calendar events in software distributed worldwide, and avoid graphics of holidays or seasons (Christmas trees, pumpkins, snow), or make sure such symbols can be localized. (p. 17)
- **FACT** [general] Calendars differ. The US and most of Europe use the Gregorian calendar. Traditional Arabic, Jewish, and Chinese calendars are lunar. Often one calendar is used for business and government and another for religious events. (p. 17)
- **DO** [general] Handle dates flexibly. You may want to let the user change how time is represented. (p. 17)
- **DO** [mac-specific] Use the text utilities to handle numbers, dates, and sorting. (p. 17)

### Resources
- **DO** [mac-specific] Store region-dependent information in resources so user-visible text can be translated during localization without changing code. (p. 17)
- **DO** [general] When creating resources, consider text size, location, and direction. Text size varies by language, direction may change by script (most Middle Eastern languages read right to left), and text location within a window should be easy to change. (p. 17)
- **DO** [mac-specific] Use the script management system to handle these situations (see *Inside Macintosh: Overview* and *More Macintosh Toolbox*). (p. 18)

### Language Differences
- **DON'T** [general] Translation is delicate and can cause confusion. Be wary of colloquial phrases and nonstandard usage or syntax. Choose words carefully for menu command names and for messages in dialog boxes, alert boxes, and help balloons. (p. 18)
- **FACT** [general] Translated text can be up to 50 percent larger than US English. Text needs room to grow up, down, and sideways. Figure 2-1 shows Finder menu bars in several languages with differing title lengths. (p. 18)
- **FACT** [general] Grammar problems can arise in error messages and in user programming structures of languages such as HyperTalk. (p. 19)
- **DO** [general] Use complete sentences whenever possible. (p. 19)
- **DON'T** [general] Concatenate phrases to build sentences. Word order can change completely in translation and make the result nonsensical. Example: German usually puts the verb at the end. (p. 19)

### Text Display and Text Editing
- **FACT** [mac-specific] Users can display different scripts at once. A script system is a set of resources supporting a writing system for a human language. Writing systems differ in character and line direction, character-set size, and context-dependent characters. With a non-Roman script installed, at least two scripts are available: Roman (always present) and the non-Roman one. (p. 19)
- **DON'T** [general] Whatever level of worldwide text support you provide, avoid four common assumptions:
  - Characters aren't necessarily 1 byte; they can be 2 bytes.
  - Text isn't always left-aligned and read left to right.
  - Text isn't always read by a person; it may be spoken by a text-to-speech converter.
  - System and application fonts aren't always Chicago and Geneva. [mac-specific]
  (p. 19)
- **FACT** [mac-specific] For 2-byte character codes, cursor controls, multiple sets of numerals, tokens, and highlighting mixed-direction text, see *Inside Macintosh: Text* and *Overview*. (p. 19)

### Default Alignment of Interface Elements
- **FACT** [general] Localized dialog text may get longer or shorter, and control alignment may change. Arabic and Hebrew dialogs are generally aligned right to left; English and Russian left to right (Figure 2-2). (p. 20)
- **DO** [general] When alignment is reversed, elements must still line up vertically, so make dialog items' display rectangles the same size (Figure 2-3). (p. 20)
- **FACT** [general] Figure 2-4: with different-sized display rectangles, reversed controls don't align; with same-sized ones, they do. (p. 21)
- **DO** [general] Make dialog items shorter than the dialog box width. Otherwise, when text direction is reversed, text appears outside the box and isn't visible. (p. 22)

### Keyboards
- **FACT** [mac-specific] Users can install multiple script systems, and the Operating System enables one when all conditions are met. A script system can contain multiple keyboard layouts (mapping character codes to keys) and support more than one attached physical keyboard. Double-byte scripts contain input methods (for entering double-byte characters) as well as keyboard layouts. (p. 22)
- **FACT** [mac-specific] The OS adds a Keyboard menu when more than one script system is present or a localizable resource flag is set. Its icon sits between the Help menu and Application menu icons. Each layout name has a small keyboard icon next to it, and the active layout's icon appears in the menu bar. It lists installed layouts per enabled script (input methods for double-byte scripts). (p. 22)
- **DO** [mac-specific] If you develop keyboards, keyboard resources, or input methods, you must provide customized keyboard icons (see "Keyboard Icons," p. 252, Ch 8). (p. 22)
- **FACT** [mac-specific] The Keyboard menu groups layouts and input methods by script system, separated by dotted lines (black-and-white screens) or gray lines (color screens). Only one layout or input method and one physical keyboard are active at a time, shown by a checkmark (Figure 2-5). (pp. 22–23)

### Fonts
- **DON'T** [general] When supporting non-Roman scripts, don't assume font sizes; let the user choose them. System or application fonts may be preset to 12 or 18 points. (p. 23)
- **DON'T** [mac-specific] Don't assume font resource ID 0 is Chicago, or that system fonts are always Chicago and Geneva. Use system and application fonts when the user can't choose the font, but don't hard-code Roman values. (p. 23)
- **DO** [mac-specific] If you must assign font sizes, use the Script Manager to get a script system's appropriate fonts and sizes. Use proper font names as defined by worldwide system software. Where possible, show font names in their proper script and font in the Font menu. (p. 23)
- **DO** [general] Leave room between lines of text and between the top and bottom lines and any enclosing rectangle. Some scripts and fonts have diacritical marks that extend above the ascent line, and some fonts (such as Japanese) have glyphs reaching the boundaries of the font rectangle or the min-y and max-y lines (Figure 2-6: maximum y, ascent line, baseline, descent line, minimum y). (p. 24)

### Universal Access
- **FACT** [general] Universal access means creating products all people can use, including people with a disability. About forty-three million people in the US have some disability. Computers can have a far greater impact on productivity and mobility for people with a disability than for other users. (p. 24)
- **FACT** [general] The text gives two reasons to build it in: (1) US law requires computer manufacturers supplying office equipment to their organizations and agencies to provide access for users with a disability; (2) it's better to plan for it from the start than to add it after the product is done. (p. 24)
- **DO** [general] Aim to increase productivity for the whole audience, without overcompensating for some members' special needs. (p. 25)
- **DON'T** [general] Don't add disability-access features that get in the way of able users. They should be *additional* ways to access hardware and software, not primary input/output methods that make things harder for others. (p. 25)
- **FACT** [general] Following the Chapter 1 principles meets the needs of most users. For more, contact Apple's Worldwide Disability Solutions Group [mac-specific]. (p. 25)

### People With a Physical Disability
- **FACT** [general] This group includes people with congenital anomalies, spinal cord injuries, or progressive diseases, and people without the use of a hand or arm. Their main difficulties are with input devices (mouse, keyboard) and handling storage media. (p. 25)
- **DON'T** [general] In hardware, don't put physical barriers on storage media. Example: a disk drive with a latch is hard to open for someone using a pencil held in the mouth. (p. 25)
- **DO** [general] Provide both a mouse method and an alternative keyboard method for tasks, in hardware or software. This accommodates most physical needs. (p. 25)
- **DON'T** [general] This does not mean you should give every menu item a keyboard equivalent. (p. 25)

### People With a Visual Disability
- **FACT** [general] The main difficulty is with the screen. Software that handles different text sizes makes support easier. (p. 25)
- **DO** [general] Consider a "zoom" feature that enlarges characters or graphics. (p. 25)
- **DON'T** [general] Many people have color-vision deficiencies, so don't use only color coding to convey important information. Color coding should always be redundant with other cues such as text, position, or highlighting. (p. 25)
- **DO** [general] Let users choose the colors used to convey information, so they can pick colors suited to their needs. (p. 25)

### People With a Hearing Disability
- **DON'T** [general] Never rely only on sound for important information. Important audio cues must also be available visually. (p. 26)
- **DO** [general] If you don't automatically pair every audible message with a visual cue, let the user choose visible messages instead of audible ones. (p. 26)
- **FACT** [mac-specific] Example: setting Speaker Volume to 0 in the Sound control panel makes the system beep flash the menu bar instead of playing a sound (Figure 2-7). (p. 26)
- **DO** [general] Hardware should show activity with visible lights in addition to mechanism sounds. Sound-producing hardware should support external amplification, such as a jack for external speakers or headphones. (p. 26)

### People With a Speech or Language Disability
- **FACT** [general] These users may have normal to above-average cognitive ability but no capacity for oral communication (for example, after an injury or stroke). They use computers for augmentative and assistive communication, such as generating speech. Many also can't use a standard keyboard and mouse because of a related physical disability. (p. 27)
- **FACT** [general] Augmentative and assistive software works with alternative input devices and drives applications, windows, dialogs, and the desktop by emulating keyboard and mouse input. (p. 27)
- **DON'T** [general] Don't create barriers to this kind of software, such as having your app communicate directly with the hardware (especially keyboard and mouse). If you do, assistive software won't work with your product. (p. 27)

### People With a Seizure Disorder
- **DON'T** [general] Some people are sensitive to certain flicker frequencies, which can trigger seizures. Avoid refresh rates from 10 to 50 Hz; 15 to 30 Hz is the most problematic range. (p. 27)

### Collaborative Computing
- **FACT** [general] Collaborative computing is a shared computing environment or application that supports communication and teamwork among groups. Group users have specific needs that may affect your software. (p. 27)
- **DO** [general] Products for groups should follow all the standard desktop guidelines and principles. The main concern is a good experience for groups of people. (p. 27)

### Concern for Other Users
- **FACT** [general] In networked group work, usually one person controls a resource (a document with data, an application, a storage medium, and so on) that others are using at the same time. (p. 28)
- **DO** [general] Make the controlling user aware of the consequences for other current users, especially when stopping sharing or disconnecting others. Provide a structure for clear communication about the shared resource among group members. (p. 28)
- **FACT** [mac-specific] Figure 2-8: a shutdown message warns users connected to a file server that is closing, so they can finish their work and disconnect without losing data. (p. 28)

### User Identification
- **DO** [general] Make it possible to identify everyone participating. Let the owner of a shared resource get as much information as possible (name, location, access privileges) about the people using it. (p. 28)
- **DON'T** [general] Knowing only that someone is a "guest" gives no useful information and prevents the owner from following up if a problem comes up. (p. 28)

### Access Privileges
- **FACT** [general] Collaborative products typically give different people different access rights: some can change a document, some can only read it, and some can't see it at all. (p. 28)
- **DO** [general] Provide a simple, clear way to assign access privileges, and clearly show users what privileges are assigned. (p. 29)
- **DON'T** [general] A common problem with multi-user programs is an interface that makes it easy to grant access unintentionally without the mistake being apparent. Avoid this compromised security state by making clear what information is shared and available to others. (p. 29)

### Passwords
- **DO** [general] Password schemes often protect shared resources such as collective data, so make the password interface as clear as possible. Follow these guidelines:
  1. Allow passwords to contain both alphabetic and numeric characters.
  2. Allow passwords to be as long as is practical.
  3. Never display the password in clear text, not even while the user types it. A common method is to show a bullet for each character typed. When the user edits, Delete erases one character in a system that shows a character per character typed.
  4. Provide a way to verify the password when it's entered or changed. Requiring it twice minimizes typing errors; without verification, a typo means the user is later denied access to the data.
  (p. 29)
- **FACT** [mac-specific] Figure 2-9 shows the AppleShare connect dialog box, with bullets in the password field. (p. 29)

### Data Encryption for Security
- **DO** [general] Users must be able to trust that shared information is safe from intruders. Data on a communal file server or sent across a network can easily be inspected by unauthorized users, so encrypt sensitive data such as passwords. (p. 30)
- **DO** [general] Tell users whether their data has been encrypted; they need to know if it's protected from other users. (p. 30)

### Clear Communications
- **FACT** [general] Collaborative computing extends the interface from human-to-computer to human-to-human communication. Voice inflection, gesture, facial expression, and body language are lost over a network. (p. 30)
- **DO** [general] Help people communicate clearly by supporting contextual clues: font styles and sizes, punctuation, colors, graphics, sounds, and animation. (p. 30)

### Displaying the Current State of Data
- **DO** [general] When many people work on the same data, make it clear to everyone what is happening at all times. Data may be visible to several people but editable by only one, so give a visual clue to its current state. Make sure that clue is accessible to users with a visual disability, especially those using special devices or software. (p. 30)
- **FACT** [general] The state of the data can vary from moment to moment or session to session. (p. 30)
- **DON'T** [general] If one person is editing data, others should not be able to edit it at the same time. (p. 30)
- **DO** [general] Make very clear to all users which information they can change and which they can't. Explain why something is currently unavailable for change if you can; it saves users time wasted trying to change it. (p. 30)
- **DO** [general] When data visible to several users changes, show the change immediately. Example: on an AppleShare volume [mac-specific], when one user creates a document, its icon appears at once in everyone's open windows on that volume. Such feedback is very important to people working cooperatively. (p. 31)

### Communicating With Other Environments
- **FACT** [general] Collaborators may be using other computers and environments, often with very different interfaces that work in vastly different ways. (p. 31)
- **DO** [mac-specific] As far as possible, Macintosh software should follow the guidelines and stay consistent with other Macintosh apps. (p. 31)
- **FACT** [general] Messages crossing environments may lose contextual clues. Example: if the recipient lacks the sender's fonts, the message may look quite different. (p. 31)
- **DO** [general] Preserve the integrity of communication as much as possible, so collaborators see messages that are as similar as possible. If you know data will be lost when it moves between systems, notify the user on the receiving end. (p. 31)

### Network Transparency
- **DO** [general] Networking and data-transport details can be complicated, technical, and arcane. Ideally, make the product as self-configuring as possible so users don't have to deal with network details. (p. 31)
- **DO** [general] Make interacting with remote resources as simple as using local ones. (p. 31)

## Chapter 3 — Human Interface Design and the Development Process

- **FACT** [general] The chapter covers deciding on features, keeping products simple and easy to use, extending the interface when no existing element fits, and involving users throughout development. Users are too often confused by unnecessary complexity. (p. 34)
- **FACT** [general] The chapter opener graphic depicts a cycle of Design, Prototype, Usability Testing. (p. 33)

### Design Decisions
- **PRINCIPLE** [general] Weigh each feature's costs, which are not all financial, against its potential benefits. Every time you add a feature:
  - the application gets larger;
  - the application gets slower;
  - the human interface gets more complex;
  - you spend time on development instead of refining existing features;
  - the application becomes harder to document;
  - the number of possible user errors increases;
  - the new feature can affect existing features.
  (pp. 34–35)

### Features Inspired by Market Pressures
- **DO** [general] Keep users' interests foremost in design decisions. (p. 34)
- **FACT** [general] Market pressure can push developers to add features they lack the resources to develop fully. Good press reviews can make an application successful, and reviews often check for certain features and the "right number" of new ones. Competitive pressure is intense, and developers may feel they must decide based on market pressures. (p. 34)

### Feature Cascade
- **PROCESS** [general] Before adding a feature, ask whether the benefit to users outweighs the extra development effort, larger size, and slower speed it costs. (p. 35)
- **DON'T** [general] Watch out for feature cascade. In a simple app it's tempting to add features users say they want, and it takes restraint to stick to the app's original intent. Feature cascade often reduces overall effectiveness and adds unwanted complexity. (p. 35)

### The 80 Percent Solution
- **PRINCIPLE** [general] Use the 80 percent solution to resolve design problems: the design meets the needs of at least 80 percent of users. (p. 35)
- **DON'T** [general] Don't design for the 20 percent of your audience who are power users, or the majority won't be able to use the design. Those 20 percent probably have good ideas and think a lot like you, but most people may not be like them. (p. 35)
- **DO** [general] Involve a broad range of users in design to help you find the 80 percent solution. (p. 35)

### Managing Complexity
- **PRINCIPLE** [general] The best way to make software easy to use is to keep the design as simple as possible; simple design is good design. Users want the challenge to be solving their own problems with your tools. The more you simplify the interface and product, the more likely it meets their needs and expectations. (p. 35)

### Using Progressive Disclosure
- **FACT** [general] Progressive disclosure reduces complexity by presenting the most common choices first and initially hiding more complex choices or extra information. It makes the interface easy for novices to learn while still giving advanced users the features and power they want. (p. 35)
- **DO** [general] For dialog boxes, show only the most common options in the dialog that first appears. (p. 36)
- **DO** [mac-specific] The most standard method is a button named More Choices in the lower-left corner. Clicking it expands the dialog to show more and renames the button Fewer Choices. The text calls this very clear and predictable: people know how to use buttons, and the label tells them more is available if they don't see what they want (Figure 3-1). (p. 36)
- **DO** [general] When expanding, extend the bottom of the window. Moving one side is possible without much change to perceived stability. (p. 36)
- **DON'T** [general] Don't expand the window symmetrically in all directions. That destroys the user's initial sense of the window as one object with part of it not visible (Figure 3-2: OK directions versus "Don't do this"). (pp. 36–37)
- **DO** [general] In general, keep all controls visible at all times. (p. 36)
- **DO** [general] If the expanded dialog won't fit on screen, move it the minimal amount needed to fit. When the user clicks Fewer Choices, leave it in the new position; don't move it back. (p. 36)

### Implementing Preferences
- **FACT** [general] Preferences are user-defined parameters the software remembers from session to session. They offer choices about how the app runs and often affect app behavior or attributes of content created with it. (p. 37)
- **DO** [general] To reduce complexity, choose which features become preferences based on what users really need, and make preferences only of features users find useful. (p. 38)
- **DON'T** [general] Don't create one large dialog box with every preference you can think of. Eliminate settings that are special cases of a behavior or attribute, and build flexible features into the app instead. (p. 38)
- **PRINCIPLE** [general] A preference should be a setting the user changes infrequently. Choices changed many times in a session belong in a menu or other element with easy, modeless access. Choosing the right way to implement a feature lets users pick their preferred way of working, in their own language. (p. 38)

### Extending the Interface
- **FACT** [general] When standard elements can't meet a need, extend the interface by combining standard elements or creating new ones. This section covers when to go beyond the guidelines, how to build new elements from existing ones, and pitfalls to avoid. (p. 38)

### When to Go Beyond the Guidelines
- **DON'T** [general] People rely on the standard interface for consistency. Don't copy other platforms' elements or behaviors into the Macintosh; they may confuse users unfamiliar with them. (p. 38)
- **FACT** [general] The standard interface falls short in two situations:
  - You're creating a new feature for which no element or behavior exists. Extend the interface in a prescribed way.
  - An existing element does almost everything you need, and a small modification that improves its function makes the difference.
  (p. 38)

### Build on the Existing Interface
- **DO** [general] Start extensions from the already-defined visual and behavioral language. Study the elements defined in the book: what the appearance means to people (the look) and how they expect it to behave (the feel). (p. 39)
- **FACT** [mac-specific] Visual cues such as the drop shadow and arrow on a pop-up menu trigger recognition of usable elements. People recognize push buttons by their rounded-rectangle shape and look for a label naming the action. They expect a clicked button to highlight to show the action takes effect, and may expect related behaviors such as dismissing a dialog or changing the active document's content area. (p. 39)
- **DON'T** [general] Don't mix visual cues; it confuses users. Example: a drop shadow on a push button makes it look like a pop-up menu. (p. 39)

### Don't Assign New Behaviors to Existing Objects
- **DO** [general] Use existing building blocks in the standard way, and don't change standard elements' behavior. When you need a new behavior, design a new element for it. (p. 39)
- **PRINCIPLE** [general] If elements behave differently in different situations, the interface becomes unpredictable and harder to figure out. (p. 39)
- **DON'T** [mac-specific] Don't use the ellipsis character (…) to indicate a subpalette. In menus, an ellipsis means the user must provide more information before the command operates, not that more choices appear when the item is chosen (Figure 3-3, incorrect). (p. 39)
- **DO** [mac-specific] Use a right-pointing triangle to indicate a subpalette, by analogy with its use for submenus (Figure 3-4). (p. 40)

### Create a New Interface Element Cautiously
- **DON'T** [general] Be cautious about creating new elements; you may add unnecessary complexity. (p. 40)
- **PROCESS** [general] Before creating a new element, make sure existing elements can't achieve the result. Involve users in designing it, because they can help tell whether it's intuitive. (p. 40)

### Involving Users in the Design Process
- **PRINCIPLE** [general] The best way to meet your audience's needs is to expose designs to users' scrutiny. You can do this in every phase of design to reveal what works and what needs improvement. (p. 41)
- **FACT** [general] Users given the product or a mock-up will inevitably find undiscovered flaws. Making significant changes during the product's evolution saves time, money, and user frustration. Focusing on users' needs and experiences produces products that are easier to assemble, learn, and use, which can mean competitive advantage, more sales, and better customer satisfaction. (p. 41)

### Define Your Audience
- **PROCESS** [general] Step 1, at the start of a project: define the users and analyze the target audience. Find out what they're like, how they might use a product like yours, whether they have similar products, and what features they'd want. This research tells you whether what you're adding is desirable and useful. (p. 41)

### Analyze Tasks
- **PROCESS** [general] Step 2: do a task analysis for each task you expect users to do. Look at how they do similar tasks without a computer, then at how the computer can help. (p. 41)
- **PROCESS** [general] To plan a task analysis: imagine a scenario of a user using your product; list each task in that scenario; break each task into component steps; order the steps the way people do them; then read the list to someone and see if they can complete the task from it. (p. 41)

### Build Prototypes
- **PROCESS** [general] Step 3: use what you've learned about users, their skills, and their tasks to build a prototype. Prototyping means developing preliminary versions of the design to verify that it works. (p. 42)
- **PROCESS** [general] Techniques include storyboards (drawing the steps users go through to do a task) and simulations in prototyping software that animate some features or show how the product will work. (p. 42)

### Observe Users
- **PROCESS** [general] Step 4, user observation: show the prototype to people and test whether the design works by watching and listening carefully as they use it. Far more elaborate data is possible, but observation is a quick way to get an objective view. (p. 42)
- **DO** [general] Before testing, decide what you are and aren't testing. Limiting scope makes it more likely you'll get information that solves a specific problem. (p. 42)
- **DO** [general] Choose participants with the same demographic background and experience level as typical target users. (p. 42)
- **DO** [general] Base the tasks on earlier task analyses, and write them as short, simple instructions that are clear and complete but don't explain how to do the things you're testing. (p. 42)
- **PROCESS** [general] Record what you learn and use it to revise the prototype. Then run another observation to test the changes. Repeat prototyping and observation until you're confident the audience's needs are fully addressed. (p. 42)

### Ten Steps for Conducting a User Observation
- **FACT** [general] This is not an experiment and won't produce statistically analyzable quantitative data. It shows where people have difficulty so you can improve the product. Sample statements are provided and can be modified. (p. 43)
- **PROCESS** [general] The ten steps:
  1. **Introduce yourself and describe the purpose of the observation in very general terms.** Usually don't mention what you'll be observing. Put the participant at ease by stressing that you're looking for problems in the product. Sample statements: "You're helping us by trying out this product in its early stages." "We're looking for places where the product may be difficult to use." "If you have trouble with some of the tasks, it's the product's fault, not yours. Don't feel bad; that's exactly what we're looking for." "If we can locate the trouble spots, then we can go back and improve the product." "Remember, we're testing the product, not you." (p. 43)
  2. **Tell the participant it's OK to quit at any time.** Never leave this step out. Participants shouldn't feel locked into completing tasks. Sample: "Although I don't know of any reason for this to happen, if you should become uncomfortable or find this test objectionable in any way, you are free to quit at any time." (p. 43)
  3. **Talk about the equipment in the room.** Explain the purpose of each piece (hardware, software, video camera, tape recorder, microphones, and so on) and how it will be used. (p. 43)
  4. **Explain how to think aloud.** Ask participants to say what comes to mind as they work. Listening to them think and plan reveals their expectations, intentions, and problem-solving strategies, and gives a great deal of information you can get no other way. Some people feel awkward, so explain why and demonstrate. Samples: "We have found that we get a great deal of information from these informal tests if we ask people to think aloud as they work through the exercises." "It may be a bit awkward at first, but it's really very easy once you get used to it. All you have to do is speak your thoughts as you work. If you forget to think aloud, I'll remind you to keep talking. Would you like me to demonstrate?" (pp. 43–44)
  5. **Explain that you will not provide help.** Let participants work without interference; it's the best way to see real interaction. Answering immediately loses the most valuable information: where users have trouble and how they figure out what to do. Decide before testing when you'll step in (for example, after at least three minutes of struggle, or for a set of specific problems). If a participant gets very frustrated, intervene rather than let them give up completely. As a rule of thumb, give participants no more information than real users will have. Samples: "As you're working through the exercises, I won't be able to provide help or answer questions. This is because we want to create the most realistic situation possible." "Even though I won't be able to answer your questions, please ask them anyway. It's very important that I capture all your questions and comments. When you've finished all the exercises, I'll answer any questions you still have." (p. 44)
  6. **Describe in general terms what the participant will be doing.** Explain the materials (set of tasks, disks, questionnaire) and the order they'll be used in, and give written task instructions. If you must demo the product first, don't demo anything you're testing. For example, don't show how to use tools whose learnability you're testing. Rather than showing the final design and asking for an opinion, show before-and-after screenshots and ask what the participant observes about each. (pp. 44–45)
  7. **Ask if there are any questions before you start, then begin the observation.** (p. 45)
  8. **During the observation, remember several pointers.** *Stay alert*: it's easy to drift by the seventh hour of sessions, and much of the information is subtle. *Ask questions or prompt the participant*: have a tester protocol that sets how often you prompt and what you say; interruptions should be infrequent, but when a participant hesitates or says "Hmmm," ask what they're thinking. *Be patient*: the participant is doing you a favor and is probably nervous, and putting them at ease gives much richer data. (p. 45)
  9. **Conclude the observation.** Explain what you were trying to find out, answer remaining questions, discuss interesting behaviors you'd like explained, and ask for suggestions to improve the product. (p. 45)
  10. **Use the results.** Users will do unexpected things. Don't blame mistakes on the participant's inexperience or lack of intelligence; that's the wrong focus. The purpose is to find what's difficult or ineffective, so attribute struggles and mistakes to faulty product design, not to the participant. (p. 45)
- **DO** [general] Schedule time between sessions to make notes and review. Jot down significant points, and mark the specific parts of any video or audio tape you may want to review. (p. 46)
- **PROCESS** [general] Review all data carefully and thoroughly (notes, tapes, tasks, and so on). Find where participants had trouble and work out how to change the product to fix it. Look for behavior patterns that show whether the product was understood correctly. (p. 46)
- **DO** [general] Keep an objective, factual record of each session to refer to later. Elaborate equipment isn't needed: a hand-held video camera or just a tape recorder works. The record documents your design decisions and shows trends in user behavior. Consider writing a report on the process and results. (p. 46)
- **PROCESS** [general] After examining and summarizing the results, fix the problems and test again. Testing more than once shows how your changes affect users' performance. (p. 46)

## Part Two — The Interface Elements (intro only; chapter content is in later chunks)

- **FACT** [general] Part Two defines the interface's elements and behaviors, with examples of each and of right and wrong usage. It is for finding specific implementation information, and it shows how to combine elements with behaviors, aesthetics, and language. Its chapters are Menus, Windows, Dialog Boxes, Controls, Icons, Color, Behaviors, and Language. (p. ?, the Part Two intro page, which has no printed page number in the text; it falls between p. 46 and the Chapter 4 opener on p. 49)
- **FACT** [mac-specific] The chunk ends on the Chapter 4 "Menus" opener page (p. 49), which has no guideline content.

## Coverage log

Headings encountered, in order:
1. List of Figures and Tables (tail: Table 11-1 to Figure 11-17), pp. xix–xx
2. Preface: About This Book; Who Should Read This Book; What's New in Macintosh Human Interface From Apple; About Making It Macintosh; What's in This Book (The Basic Philosophy; The Interface Elements; Appendixes); Visual Cues Used in This Book
3. Part One: Fundamentals (intro)
4. Chapter 1, Human Interface Principles (intro)
   - The Human Interface Design Principles: Metaphors; Direct Manipulation (Figure 1-1); See-and-Point; Consistency; WYSIWYG (What You See Is What You Get); User Control; Feedback and Dialog (Figure 1-2); Forgiveness; Perceived Stability; Aesthetic Integrity (Figure 1-3); Modelessness
   - Additional Issues to Consider: Knowledge of Your Audience; Accessibility
5. Chapter 2, General Design Considerations (intro)
   - Worldwide Compatibility: Cultural Values; Resources; Language Differences (Figure 2-1); Text Display and Text Editing; Default Alignment of Interface Elements (Figures 2-2, 2-3, 2-4); Keyboards (Figure 2-5); Fonts (Figure 2-6)
   - Universal Access: People With a Physical Disability; People With a Visual Disability; People With a Hearing Disability (Figure 2-7); People With a Speech or Language Disability; People With a Seizure Disorder
   - Collaborative Computing: Concern for Other Users (Figure 2-8); User Identification; Access Privileges; Passwords (Figure 2-9); Data Encryption for Security; Clear Communications; Displaying the Current State of Data; Communicating With Other Environments; Network Transparency
6. Chapter 3, Human Interface Design and the Development Process (opener graphic: Design / Prototype / Usability Testing; intro)
   - Design Decisions: Features Inspired by Market Pressures; Feature Cascade; The 80 Percent Solution
   - Managing Complexity: Using Progressive Disclosure (Figures 3-1, 3-2); Implementing Preferences
   - Extending the Interface: When to Go Beyond the Guidelines; Build on the Existing Interface; Don't Assign New Behaviors to Existing Objects (Figures 3-3, 3-4); Create a New Interface Element Cautiously
   - Involving Users in the Design Process: Define Your Audience; Analyze Tasks; Build Prototypes; Observe Users; Ten Steps for Conducting a User Observation
7. Part Two: The Interface Elements (intro)
8. Chapter 4, Menus (opener page only, p. 49)

Final line read: 2826 of 2826 (EOF; `wc -l` = 2826). The file was read in consecutive windows covering lines 1–500, 500–999, 1000–1499, 1500–1999, 2000–2449, and 2450–2826.
