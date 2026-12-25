/**
 * App changelog — update this file whenever a feature or fix ships.
 *
 * Format per release:
 *   { date: "Month D, YYYY", version?: "X.Y.Z", changes: [{ type, text }] }
 *
 * `version` is the LAST version published on that date. Leave it OFF the
 * current (top) block — Recent Updates shows the live APP_VERSION there, so
 * same-day releases don't each need a re-stamp. When a NEW date block is
 * added on top, stamp the previous top block with the version it ended on.
 *
 * types:
 *   "feature"  — new capability worth describing
 *   "improve"  — enhancement to something existing
 *   "fix"      — bug fix worth calling out
 *   "hotfix"   — minor/internal fix, keep text brief
 */

export const CHANGELOG = [
  {
    date: "December 25, 2026",
    changes: [
      { type: "improve", text: "New house: a greyed-out row in Edit page now says why when you tap it. Drawing, for Full pixel buttons, has a button that turns it on." },
      { type: "feature", text: "New house: adding someone new has its own sheet, for one person or several at once, and what you typed is kept if you close it." },
      { type: "improve", text: "New house: every page of a profile (notes, fronting, links, board, messages, options and Info) is redrawn to match the rest." },
      { type: "feature", text: "New house: Home shows how long each person has been in front, adds someone in one tap, and lists earlier statuses you can fix." },
      { type: "improve", text: "New house: journal entries are written on a clean page, with the folder, writer, day and lock beside it." },
      { type: "fix", text: "New house: while writing a journal entry, Info no longer shows the details of a different entry." },
      { type: "fix", text: "Pixel font: ~ now has its own wavy shape, so ~commands no longer look like -signposts." },
      { type: "feature", text: "New house: every bar, button, panel and widget now has the same edit menu. Content sets what it shows, Appearance sets how it looks." },
      { type: "feature", text: "New house: choose which buttons sit on the tools and the side bar, in what order, with your own names and drawings, and add any page as a button." },
      { type: "feature", text: "New house: Edit page also changes the panels on a page: their name, look and contents, and which panels Home shows." },
      { type: "feature", text: "New house: save a look as a preset, choose which parts of it to use, and change several elements at once." },
      { type: "feature", text: "New house: page tabs now work on the phone too. Hide them in Edit page → Top bar → Content." },
      { type: "improve", text: "New house: the header wave follows your theme's colours, and all its settings now sit with the top bar in Edit page." },
      { type: "fix", text: "New house: the edit pencil, the tab close buttons and the icons in the edit menu are no longer oversized." },
      { type: "feature", text: "New house: a welcome for the first time you open the app each day. Write down sleep, see where things were, add what's missing, then look at today." },
      { type: "feature", text: "New house: a draft of the new setup to click through, in Settings → Setup. Nothing in it is saved." },
      { type: "improve", text: "New house: the Timeline's Add can log something you did, at the time it happened." },
    ],
  },
  {
    date: "December 23, 2026",
    version: "0.406.0",
    changes: [
      { type: "feature", text: "New house: pick your own colours for the header wave, its sky and the logo, in Edit page → Top bar." },
      { type: "fix", text: "New house: popups on a phone no longer hang off the bottom of the screen, so you can reach their last buttons." },
      { type: "feature", text: "New house: buttons can be \"Full pixel\", with big visible pixels in small, medium or large. It's in Edit page → Buttons." },
      { type: "improve", text: "New house: the bottom bar is slimmer and shows the app's version. You can make it slimmer still, or hide the version, in Edit page → Bottom bar." },
    ],
  },
  {
    date: "December 22, 2026",
    version: "0.404.0",
    changes: [
      { type: "feature", text: "New house: the timeline can run down the page, like the old one. The button beside + switches between across and down." },
      { type: "fix", text: "New house: in the planner, pressing and dragging can now run across several days, and so can dragging the end of a plan." },
      { type: "improve", text: "New house: every button, tab, field and arrow now uses the hand-drawn pixel buttons, with their stepped corners and shadow." },
      { type: "improve", text: "New house: the Night colours are now the blues from the hand-drawn design. The amber is gone." },
      { type: "feature", text: "New house: a \"Tiles\" icon set, hand-drawn by the maker of the app. The earlier sets are still in Display options → Look → Icons." },
      { type: "feature", text: "New house: \"Edit page\" lets you drag the edges of the top bar, tools, side bar and bottom bar to resize them, move bars to another side, and style each one." },
      { type: "feature", text: "New house: tool buttons have their own size, spacing, corners, outline and shadow." },
      { type: "improve", text: "New house: Display options and the timeline's options are one folding list instead of tabs." },
    ],
  },
  {
    date: "December 19, 2026",
    changes: [
      { type: "fix", text: "Phone apps: importing a backup with lots of pictures no longer runs out of memory, which on iPhone lost the pictures and kept reloading the app." },
      { type: "improve", text: "Settings → About has a link to join the iPhone and iPad beta on TestFlight." },
    ],
  },
  {
    date: "December 6, 2026",
    version: "0.376.5",
    changes: [
      { type: "fix", text: "iPhone and iPad: taking a photo (for example a new profile picture) no longer closes the app." },
    ],
  },
  {
    date: "December 6, 2026",
    changes: [
      { type: "improve", text: "New house: Night is now the default colours; the Resprite cream stays a theme you can pick." },
      { type: "feature", text: "\"Try the new house\" is now in the ⚙ menu, so switching in and out takes one tap." },
      { type: "improve", text: "New house: brighter sprite icons and a night-blue header wave." },
    ],
  },
  {
    date: "December 4, 2026",
    version: "0.401.3",
    changes: [
      { type: "improve", text: "New house: headings now use the VT323 pixel font and page text uses Pixelify. A font you picked yourself still wins." },
    ],
  },
  {
    date: "November 28, 2026",
    version: "0.401.1",
    changes: [
      { type: "improve", text: "New house: page text now uses a pixel font too (DotGothic16 under the Pixelify headings). A font you picked yourself still wins." },
      { type: "feature", text: "New house on a computer: the same Resprite layout as the phone, with the wave header, the logo as the File menu, a row of quick tools and your pages down the left." },
      { type: "feature", text: "New house on a phone: the Resprite layout, with your animated wave header (tap the logo for every page), a row of quick tools, the pages down the left with Support always there, and Edit page at the bottom left." },
      { type: "improve", text: "New house: example systems no longer change your colours or fonts, so testing shows your own look." },
      { type: "feature", text: "New house: the Resprite cream is the new look's default colours, and Display options → Look has a Theme choice to keep the dark Night look instead." },
    ],
  },
  {
    date: "November 26, 2026",
    version: "0.398.0",
    changes: [
      { type: "feature", text: "New house: Polls is redrawn as cards you vote on right there, with an anonymous tally box and one sheet to change a poll or who's voting." },
      { type: "fix", text: "New house on a phone: the header no longer slides sideways after closing a sheet." },
      { type: "feature", text: "New house: Groups is redrawn, with your group tree down the side (drag one onto another to nest it) and each group's page with its {{alters}}, nested groups and notes." },
      { type: "feature", text: "New house: Friends is redrawn, with your friends, what each one sees of you (with a live preview) and how sharing works on one screen." },
      { type: "improve", text: "New house: Analytics, Reminders and Notebook drop the title that repeated the page tab, and the Analytics toolbar is slimmer." },
      { type: "feature", text: "New house: Reminders is redrawn, with Due now and your reminders side by side and a full reminder editor on phone and computer." },
      { type: "feature", text: "New house: Analytics is a board of panels for any week, month, year or dates you pick, with the full views one tap away under Look closer." },
      { type: "feature", text: "New house: Display options opens on a Look tab like the mockup, where you can change any colour, the fonts, border, bevel, corners, icons, header wave and Penumblob's size." },
      { type: "feature", text: "New house: the System map is now a map editor, with tools down the side, your maps as tabs, and Layers and Info beside the map. Deleting a place can be undone." },
      { type: "improve", text: "The pixel look's default colours swap the bright teal for the mockups' warm amber and soft periwinkle." },
      { type: "feature", text: "New house: Settings is redrawn as the approved design, with every page listed beside it, Find, and a live preview of your look." },
      { type: "feature", text: "New house: the Notebook is rebuilt as the approved design, with page balances, a ledger of what moved each page (tap By to change who did it), and weekly targets with a pace tick." },
      { type: "improve", text: "New house: Set front is easier to use, with slim rows for who's in front, a tighter footer and the pixel back button and title." },
      { type: "improve", text: "Preview Mode now shows the house's own colours and pixel font." },
      { type: "improve", text: "New house: edges and bevels are thinner and lighter everywhere, closer to the approved design." },
      { type: "improve", text: "Pixel look: tick boxes have thinner, flatter edges." },
      { type: "feature", text: "New house: Quick check-in, \"Who feels it?\" and Set front open as the approved design's sheets on phones and computers." },
      { type: "feature", text: "New house: Journals and System chat are redrawn as the approved design, with folders, the entry and its info side by side, and chat tabs above a tidy message box on phones." },
      { type: "feature", text: "New house: the Alters page and profiles are redrawn as the approved design, with groups, cards and Info side by side, and your own profile layout still one tap away." },
      { type: "feature", text: "New house: the Planner is rebuilt as the approved design: one row of views, a week grid where you drag to plan, move or resize, and This week, Goals and Needs a decision beside it." },
    ],
  },
  {
    date: "November 25, 2026",
    changes: [
      { type: "feature", text: "New house: the Timeline is rebuilt as the approved design: see a day, six hours or a week layer by layer, and fix a fronting record right from Info." },
      { type: "fix", text: "New house on phones: the header wave shows properly, and the Support pages no longer have odd coloured strips down the sides." },
      { type: "feature", text: "New house: Support, Help me unblend, Safety plan and Emergency info are rebuilt as the approved designs, with crisis help one tap away." },
      { type: "improve", text: "Choosing Unsure for front now goes straight to noting a colour, vibe or note for how it feels, with a \"Just clear front\" button for when you'd rather not." },
      { type: "improve", text: "Penumblob is bigger and sits on a small light tile so they show up on dark themes." },
      { type: "improve", text: "The pixel look's default colours now follow Penumblob's deep-sea blues, with an ocean teal for buttons." },
      { type: "improve", text: "Penumblob is now the guide on the Tour, \"Show me around\" and each page's help, too." },
      { type: "improve", text: "New house: every panel's title bar is the same slim height, even with a button in it." },
      { type: "improve", text: "New house: Penumblob now has their real sprite, and only waves when there's something new to say or you tap them." },
      { type: "feature", text: "New house: the Home screen and the desktop and phone frames now follow the approved pixel mockups: who's fronting, status, plans, routines, the guide, and a layered timeline." },
      { type: "improve", text: "Pixel look: tapping an area name at the top opens its first page (Support opens Support & Learn); the arrow beside it shows the list." },
      { type: "fix", text: "A new, empty system no longer warns that your data might be missing." },
    ],
  },
  {
    date: "November 24, 2026",
    version: "0.382.2",
    changes: [
      { type: "improve", text: "Edits to check-ins, symptoms, sleep, places and diary cards can now be undone from Recent changes." },
      { type: "fix", text: "Recent changes no longer shows the hidden text of a whisper." },
      { type: "fix", text: "New house: Support stays one tap away even with a check-in, journal or Set front open, and Write opens the journal editor every time." },
      { type: "feature", text: "Try the new house now works on phones: one page at a time, with Support always one tap away in the bottom bar." },
      { type: "feature", text: "New: try the new house on desktop and tablets (Settings → Look → Try the new house). Same data, and you can switch back any time." },
      { type: "hotfix", text: "Hotfix: screen readers now name the search list and colour code box in pickers." },
      { type: "fix", text: "Whisper previews stay hidden in notifications, and a saved meeting no longer comes back as a draft." },
      { type: "fix", text: "Two quick look changes in a row now both stick; one could undo the other before." },
      { type: "improve", text: "The app opens a little lighter: big sheets and the full update history now load only when you open them." },
      { type: "fix", text: "The privacy page opens inside the app again, and a broken link now shows a calm page with Home and Support." },
      { type: "fix", text: "Pixel look: the top bar no longer shows twice, and a new profile's name and buttons no longer pile up at the top." },
      { type: "improve", text: "The floating Support bubble is now off unless you turn it on in Settings → Accessibility. Support is still in the menu." },
      { type: "improve", text: "Pixel look: reminders like \"Drink water\" now show as one slim pixel strip instead of a big card." },
      { type: "improve", text: "Pixel look: the check-in log, therapy report, location history, recent changes and mods pages follow their new designs; the check-in log keeps its daily summary." },
      { type: "fix", text: "Check-in log: the display menu's per-person heading now uses your own words." },
      { type: "improve", text: "Pixel look: the Notebook opens on an overview of time, words and study with a ledger of what moved each page, and pages get a three-pane desk." },
      { type: "improve", text: "Pixel look: Bulletins is a three-column board with an always-open post box, polls vote right on the card, and Friends shows your friends beside what they can see." },
      { type: "feature", text: "Pixel look: \"Use the pixel layout\" in the home screen's edit menu adds a page arranged like the new design, leaving your pages as they are." },
      { type: "fix", text: "Polls whose options were saved in an older format no longer crash the poll view." },
      { type: "improve", text: "Pixel look: the set-front sheet, search results, unlock screen and Quick jump settings follow their new designs, and the unlock screen now opens in your look." },
      { type: "improve", text: "Pixel look: To-do is a table with an edit panel beside it, Activities shows the tree with each activity's details, and Routines has a level panel with square ticks." },
      { type: "improve", text: "Pixel look: Groups, Contacts and Assets open as desks with a list on the left and the chosen group, person or file beside it." },
      { type: "improve", text: "Pixel look: Needs, Sleep, Help me unblend, Safety plan and Emergency info follow their new designs; ending a night logs right on the Sleep page." },
      { type: "improve", text: "Pixel look: System meeting, presences, Get to know me and history follow their new designs, with a side list on a computer." },
      { type: "improve", text: "Pixel look: the alters page is a workspace with the groups tree, cards and an Info panel; profiles get a title bar, an action bar and windowed sections." },
      { type: "improve", text: "Pixel look: Reminders shows Due now and Your reminders panels, and the reminder editor sits beside the list on a computer." },
      { type: "improve", text: "Pixel look: the Planner on a computer has a month and categories on the left, the week in the middle, and this week, goals and plans needing a decision on the right." },
      { type: "feature", text: "Timeline widget: a new Layers option shows or hides each kind of record." },
      { type: "improve", text: "Pixel look: Support opens with a \"Need help right now?\" panel, grounding tiles and your Learn progress." },
      { type: "improve", text: "Pixel look: medications show today's doses with Take and Skip, and refills with a bar of what's left." },
      { type: "improve", text: "Pixel look: quick check-in sections fold under title bars with a summary, and feelings stay grouped as square chips." },
      { type: "improve", text: "Pixel look: chat has channel folder tabs on a phone and a channel panel on a computer, with name marks in each alter's colour and a new message box." },
      { type: "improve", text: "Pixel look: Settings on a computer has a side list, the page in the middle and a live preview; Display options opens right in the page." },
      { type: "improve", text: "Pixel look: Journals is a three-pane desk with folders and entries on the left, the entry in the middle and its info on the right." },
      { type: "improve", text: "Pixel look: Analytics opens on a board of panels (fronting time, feelings by day, who fronts together, symptoms, sleep) with range buttons and a Whose picker." },
      { type: "improve", text: "Pixel look: home widgets get framed panels, edge-to-edge title bars and plain list rows." },
      { type: "improve", text: "Pixel look: the inner world map is rebuilt like the design, with a tool rail, Layers and Info panels, an overview and a status bar; phones get a tool bar and a place sheet." },
      { type: "fix", text: "Quick check-in: the rating's name beside the feelings wraps instead of being cut off." },
      { type: "fix", text: "Pixel look on a phone: the chat message box keeps the full width instead of squeezing beside who's speaking." },
      { type: "improve", text: "Pixel look: inner world places get square boxes with a title bar, and maps sit as folder tabs." },
      { type: "improve", text: "Pixel look on a computer: every settings page is listed in a side panel, so you can hop between them." },
      { type: "improve", text: "Pixel look on a computer: a month beside the Planner jumps the calendar to any day you click." },
      { type: "improve", text: "Pixel look: the tabs of Planner, Analytics, Journals, Support, Reminders and System map sit as subtabs at the top too." },
      { type: "improve", text: "Pixel look on a computer: Journals shows every folder in a side panel, one click to open." },
      { type: "improve", text: "Pixel look on a computer: the alters page shows your groups as a tree in a side panel; click one to show just its members." },
      { type: "feature", text: "Pixel look on a computer: an optional timeline dock along the bottom of Home shows the day as layers; click anything for its details in an Info panel." },
      { type: "improve", text: "Pixel look: Home's pages sit as subtabs beside the Home tab (phones too), and on a computer the page starts closer to the top." },
      { type: "improve", text: "Pixel look: page tabs across the app, like Analytics' views, are drawn as folder tabs." },
    ],
  },
  {
    date: "November 23, 2026",
    version: "0.379.3",
    changes: [
      { type: "improve", text: "Pixel look: home pages show as named tabs, with Home screen and Widget board tabs so you can switch without swiping." },
      { type: "improve", text: "Pixel look on phones: square bottom tabs with the open page raised, bevelled quick action keys, and the menu drawer grouped under title bars." },
      { type: "feature", text: "Pixel look on a computer: the pinned bar sits in the frame as a strip, under the page tabs or above the status bar." },
      { type: "improve", text: "Pixel look: bars are solid so the page no longer shows through them, and the \"Pull down to refresh\" tip is gone from the tour." },
      { type: "feature", text: "Pixel look on a computer: a tool rail down the left holds your quick actions and this page's tools. Move it right or turn it off in Display options → Bars → Tool rail." },
      { type: "feature", text: "Pixel look on a computer: a status bar along the bottom shows saving, last sync, the next plan and the next medication. Turn it or its items off in Display options → Bars." },
      { type: "feature", text: "New alters: add just the basics, then their profile opens with a short guide to Info for the rest." },
      { type: "improve", text: "Add several: type names with commas, like \"mark, amy, susan, carol\", to add them all at once." },
      { type: "improve", text: "Pixel look: the header can show your system name, who's fronting, the time and what's running, arranged in Display options → Bars → Top bar." },
      { type: "improve", text: "Pixel look: change its corners, edge depth, lettering, outline, title bars and page floor in Display options." },
      { type: "feature", text: "Widgets: round each corner on its own, and set the space between items inside a widget." },
      { type: "fix", text: "Pixel look: a widget's own corners and text colour now show instead of being squared and recoloured." },
      { type: "feature", text: "Pixel look on phones: search, page tabs and a \"How this page works\" sheet in the header (a dot means new tips)." },
      { type: "improve", text: "Pixel look: a soft gradient behind pages instead of the grid. Your own background still shows on top." },
      { type: "fix", text: "Tour: the Accessibility button sits on the tour card now, so it no longer covers the logo." },
    ],
  },
  {
    date: "November 22, 2026",
    version: "0.377.3",
    changes: [
      { type: "feature", text: "New Pixel look: Display options → Shape → Look draws panels, buttons, fields and headings in an old-school pixel style. Nothing moves, and Smooth is one tap away." },
      { type: "feature", text: "New \"pixel\" colours in Styles, and Pixelify Sans in the font lists." },
      { type: "improve", text: "Pixel look: widgets are solid panels with a title bar, and the Tour explains the new menus, page tabs and search." },
      { type: "feature", text: "Pixel look: a \"How this page works\" panel on the right holds each page's tips and Show me around." },
      { type: "improve", text: "Pixel look: square chips and tick boxes, folder-style tabs, panel title bars, and bulletin authors' names in their own colour." },
      { type: "fix", text: "Emotion colours and a new alter's colour in Record a change now use the app's colour picker." },
      { type: "fix", text: "Pop-up notices now use your chosen font, and the font list shows the font you actually see." },
      { type: "feature", text: "Pixel look: a new header with area menus, Ctrl+K search and page tabs on desktop, a pixel phone header, and the pixel font by default unless you picked another." },
      { type: "fix", text: "Desktop app: backups saved with \"Save to device\" no longer come out as an empty 0-byte file." },
    ],
  },
  {
    date: "November 21, 2026",
    version: "0.376.3",
    changes: [
      { type: "fix", text: "Backups never save as an empty file now. If a backup can't be written, you see an error instead of \"saved\"." },
    ],
  },
  {
    date: "November 20, 2026",
    version: "0.376.2",
    changes: [
      { type: "feature", text: "New dyslexia-friendly font: turn on OpenDyslexic from Display options → Text, Settings → Accessibility, or the ♿ button on the welcome screen." },
      { type: "feature", text: "File a note, list or flash-card deck inside any Notebook page from its ⋯ menu. It shows in that page and under it in the Pages menu." },
      { type: "improve", text: "Notes & lists are part of the Notebook now, under Notes & lists in its Pages menu. Nothing you wrote moved, and old links still work." },
      { type: "improve", text: "Desktop app: \"Check for updates\" is now in the ⚙ menu on every page, and .deb installs get a \"Get the newest version\" button in Settings instead of nothing." },
      { type: "fix", text: "Notebook pages: the Outline, Board and Map switch is back on the page, and you can rename a page, pick its icon, status and day, and add tags right where they are again." },
      { type: "fix", text: "Notebook notes open at the top of their box with room to write, and grow downwards when you drag them bigger." },
      { type: "feature", text: "Tap \"Add to this page\" under a Notebook, Needs or Notes page to add a widget without opening Edit page." },
      { type: "improve", text: "The widget library opens on the widgets that belong to the page you're on, with See more for the rest, and can sort widgets by page." },
    ],
  },
  {
    date: "November 19, 2026",
    version: "0.374.9",
    changes: [
      { type: "fix", text: "Custom fields that hold only a photo now show on the new profile, like they did on the old one." },
      { type: "fix", text: "Picking feelings in the fronting panel no longer makes the page jump to the bottom while you scroll (#634)." },
    ],
  },
  {
    date: "November 18, 2026",
    version: "0.374.7",
    changes: [
      { type: "fix", text: "Fronting levels: joining at a level no longer also logs a moment of Co-fronting in the timeline, and sessions that already show one are fixed. Editing a session can now set its level for the whole session." },
      { type: "fix", text: "Terminology: a custom switching form (like \"Changing over\") now shows and sticks instead of being replaced by an automatic \"-ing\" word." },
      { type: "fix", text: "System map: names, legend and labels now use your own words instead of \"alter\" and \"co-fronting\"." },
    ],
  },
  {
    date: "November 16, 2026",
    version: "0.374.5",
    changes: [
      { type: "feature", text: "Activity commands: ~activity:new:name makes a new activity, and ~activity:new: lets you pick where it goes, one level at a time. Logging an activity you don't have yet now asks to create it instead of failing." },
      { type: "fix", text: "Nature sounds: Up next now moves on when a sound ends with the screen off, and pressing play on a finished sound plays the next one instead of starting it over." },
      { type: "fix", text: "Pictures no longer all disappear after using the app for a while; any that stop showing now load again on their own." },
      { type: "improve", text: "Nature sounds: report a startling noise in a recording (the flag on the player), and sounds known to have barking or sirens now say so." },
      { type: "feature", text: "Template commands: type ~template:load: to pick a template and paste it in place, or ~template:new:title:text to save what you wrote as a template." },
      { type: "feature", text: "Text templates: save any text as a template, formatting and all, and paste it into any box from the new templates button on the formatting bar. Keep them in folders under Settings → Text templates (they're in backups too)." },
      { type: "feature", text: "Nature sounds: a sleep timer, an Up next queue (tap + beside a sound), and pause, skip and stop from the notification and lock screen." },
      { type: "improve", text: "Friends: privacy levels now decide {{fronting}} too, like buckets. A friend you've given levels sees only the {{alters}} in those levels when they're {{fronting}}, with only the details those levels share." },
      { type: "improve", text: "Custom fields: \"Add a custom field\" is now at the top of the list, and a field's title can have fancy text and pictures, just like its answers." },
      { type: "fix", text: "Friends page: says who's {{fronting}} but hidden from friends and why, with a one-tap way to share them. Sharing levels and \"Show when {{fronting}}\" are now explained side by side." },
      { type: "fix", text: "{{Alters}} in a group hidden from friends could briefly show in your {{front}} status after opening the Friends page; a {{front}} update that failed to send now retries." },
      { type: "feature", text: "Import from Florality: its OpenPlural .json and its data-export .html page, with {{alters}}, folders, custom fields, {{front}} history and notes. Imported {{alters}} stay hidden from friends until you choose which privacy buckets to share." },
      { type: "improve", text: "{{Alter}} profiles can hold more than one role: separate them with commas and each shows as its own tag, and the role filter lists each one." },
    ],
  },
  {
    date: "November 15, 2026",
    version: "0.371.12",
    changes: [
      { type: "fix", text: "iPhone and iPad (Safari): {{alter}} profiles no longer jump up and down below the name, on every tab." },
      { type: "improve", text: "The phone apps now ask for your screen's fastest refresh rate, so scrolling is as smooth as the rest of your phone on 90 and 120 Hz screens (iPhone ProMotion too)." },
      { type: "fix", text: "The panels for who's in front and the session editor list symptoms in your order, pinned ones first." },
      { type: "fix", text: "A diary Text field now works as a quick action." },
      { type: "fix", text: "Colour pickers and other pop-up lists stay beside their button when the page scrolls or the keyboard opens." },
      { type: "fix", text: "Bulletin and comment boxes no longer cut off their last lines after the screen rotates or a font loads." },
      { type: "fix", text: "A widget you gave its own background now stays on the home screen even when it has nothing written in it." },
      { type: "hotfix", text: "Hotfix: Chat's channel list is hidden from screen readers while closed; widget Name hint says where the name shows." },
      { type: "fix", text: "Accessibility mode: the support bubble no longer sits under the bottom bar's handle, and timeline markers no longer cover the session bar beside them." },
      { type: "fix", text: "Lists no longer change order or miss older entries depending on which page you opened first." },
      { type: "fix", text: "Phone app: moving widgets around no longer freezes the screen for a second while your data's safety copy is saved." },
      { type: "fix", text: "Diary fields you added yourself, Text answers included, now show in the Check-in log and the therapy report." },
      { type: "fix", text: "Custom fields on profiles keep the order you set, whichever page you opened first." },
      { type: "fix", text: "A widget in Minimal display now shows the name you gave it." },
      { type: "fix", text: "Profiles: a long bio no longer catches your swipe and stops the page scrolling after a font loads." },
      { type: "improve", text: "Smoother scrolling on phones and tablets: the bars drop their frosted-glass blur, and the header wave pauses while you scroll." },
    ],
  },
  {
    date: "November 14, 2026",
    version: "0.371.5",
    changes: [
      { type: "fix", text: "Check-ins: text boxes you add to the diary now show up, so you can write in them." },
      { type: "fix", text: "Manage check-in: the arrows reorder symptoms and habits again, check-ins list them in that order, and diary groups can be dragged into a new order." },
      { type: "fix", text: "Home screen and widget boards: Spacers and Dividers no longer disappear once you save, so you can put space between widgets again." },
      { type: "fix", text: "Home screen: an App shortcut now shows the icon you pick for it in its options." },
      { type: "fix", text: "Display options no longer crashes when you open the pinned bar's settings under Bars." },
      { type: "fix", text: "iPhone and iPad: {{Alter}} profiles no longer flicker while scrolling, with the bio jumping up over the header." },
      { type: "fix", text: "A grocery cart and an X no longer get stuck at the top left of the screen with wider fonts." },
      { type: "fix", text: "Profile tabs no longer pile on top of each other with Accessibility mode on; they scroll sideways instead." },
      { type: "fix", text: "New {{alter}}: the close button no longer covers Redo." },
    ],
  },
  {
    date: "November 12, 2026",
    version: "0.371.1",
    changes: [
      { type: "fix", text: "Friends: making a Friends profile in the iPhone and iPad app no longer fails with \"Load failed\"." },
      { type: "feature", text: "Setup's \"Who's here?\" step is now a quick list: type or paste several names at once, or give someone just a colour or an emoji." },
      { type: "feature", text: "\"Not sure yet\": anyone you can't pin down is kept as a presence, now listed on the {{Alters}} page with one tap to give them a full profile. \"Add several\" works there and on New Presences too." },
    ],
  },
  {
    date: "November 7, 2026",
    version: "0.370.4",
    changes: [
      { type: "improve", text: "Finishing setup now lands straight on your home screen; the short \"About the app\" pages open the Tour instead." },
      { type: "fix", text: "\"a\" and \"an\" now fit your own words (\"a part\", \"an alter\") instead of always saying \"an\"." },
      { type: "improve", text: "Page tips and the web app's offline download wait until setup is done, and the download never runs on Data Saver." },
      { type: "improve", text: "Help is called the same thing everywhere: Setup (what's set up, Start over), Tour (the whole app) and \"Show me around this page\"." },
      { type: "improve", text: "A shorter first welcome screen: Start, \"Need support right now?\" (breathing and crisis lines, no setup needed) and \"Been here before?\" for finding your data or importing." },
      { type: "feature", text: "New welcome steps: keep it safe, one short notice, your words, how you are right now, and who's here. Five steps, and you can close them any time." },
      { type: "improve", text: "A \"Not sure yet: plain words\" choice for the words the app uses, and a \"Need support right now?\" link on every welcome step." },
      { type: "feature", text: "Activity packs now have their own page in Settings → Tracking." },
      { type: "improve", text: "The feedback survey card now waits until you've used the app for a few days, instead of appearing right after setup." },
      { type: "feature", text: "New \"What we've set up so far\" card shows your words, who's here, backups and the safety basics, marked from what's really saved. New systems start with it on the home screen." },
      { type: "feature", text: "Settings → Setup shows the same list, with Start over and Show me around. The old \"Continue setup\" pop-up is gone." },
      { type: "improve", text: "Setup progress is now kept with your data, so it's the same for everyone who fronts, survives a cleared cache and comes back with a restored backup." },
      { type: "improve", text: "The bulletin board is much lighter: posts no longer redraw on every front change, and searching it no longer lags while you type." },
      { type: "improve", text: "First open: the loading screen now stays up until the welcome screen is ready, instead of flashing a blank page, and the welcome screen loads less." },
      { type: "improve", text: "Opening the app does a little less work once you've read the latest \"What's new\"." },
      { type: "improve", text: "Editing a page: \"Close gaps\" is now a button on the edit bar instead of hidden in the Save / exit menu." },
      { type: "fix", text: "Welcome screen privacy notes now say exactly what a storage wipe keeps and what can leave your device." },
      { type: "fix", text: "Setup guide: the words step waits for your saved words before showing, Back has a name for screen readers, and each new step moves focus to its title." },
      { type: "fix", text: "If your phone clears the app's browser storage, an already set-up system no longer gets the first-run setup guide again." },
      { type: "fix", text: "Finishing the setup guide no longer adds or removes tracked symptoms unless you changed them yourself." },
      { type: "fix", text: "The feature tour no longer creates a \"Tour Demo\" profile when there are no profiles yet." },
      { type: "fix", text: "Choosing to track no starter symptoms is now kept in backups, so the starter list doesn't come back after storage is cleared." },
      { type: "feature", text: "A short, optional feedback survey from the app's creator: answer a few questions about using the app and email them in. Find it on the home screen or in Settings → About → Share feedback." },
    ],
  },
  {
    date: "November 6, 2026",
    version: "0.368.0",
    changes: [
      { type: "feature", text: "New Emergency info card: how to talk with you, allergies, medications, who to call and your safety plan, shown full screen in big text for someone helping you. Open it from Quick Support, the Safety Plan or Contacts." },
      { type: "feature", text: "With a password set, you can choose parts of your emergency card to show on the unlock screen. It's off until you turn it on." },
      { type: "feature", text: "New Medications page: add your medications with their dose, purpose and times, mark today's doses taken or skipped, and see when each runs out. Optional refill reminders never name the medicine." },
      { type: "improve", text: "Routines: a routine can now tick itself once all of today's scheduled medications are marked taken. Backups include medications under a new Health checkbox." },
      { type: "fix", text: "Profiles and pages: widgets no longer overlap each other after the new layout; boards that already did are tidied up when opened." },
      { type: "improve", text: "Profiles and pages: widgets now stay exactly where you put them (like with \"Overlap other widgets\" on), and ones you haven't resized still grow to fit what they show." },
      { type: "improve", text: "Opening the app: the loading screen now stays up until your home screen is fully ready, instead of showing a half-loaded page, and startup does a little less work." },
      { type: "feature", text: "The guided tour now opens by showing how the app fits together, and every page's ⚙ menu has \"Show me around this page\" to replay its walk-through any time. Sleep, Groups, History, Location History, the bulletin board and Help me unblend got walk-throughs too." },
      { type: "fix", text: "Get to know me answers can now be added, not just removed: tap an answer or type your own in the widget's options or in Info." },
      { type: "feature", text: "Fill in fields right from a widget's options: \"Every other field\" lists each custom field to fill in, and group, location and contact widgets edit their name, description and details." },
      { type: "fix", text: "Editing a page: swiping over a resized widget scrolls the page again instead of nudging the widget a few pixels." },
      { type: "improve", text: "Widget options and edit sheets slide open and closed more smoothly, especially on busy pages." },
      { type: "fix", text: "Profiles and the home screen: a widget let go in empty space now stays where you put it instead of jumping back." },
      { type: "improve", text: "Coloured chips and labels are easier to read on dark themes, Planner block names no longer fade with the block, and the small handle above the bottom bar is easier to tap." },
      { type: "improve", text: "Reduce motion now also stops sheets, pages and drill-ins from sliding. New in Accessibility: show option menus as one list you scroll instead of tabs." },
      { type: "fix", text: "Display options no longer crashes when you open the Bars tab." },
      { type: "improve", text: "A calmer first run: one short welcome, a plain note that the app is in early testing, and the not-a-medical-product box visible straight away. The guide counts \"Step 1 of 3\"." },
      { type: "improve", text: "Switching views looks the same everywhere: Analytics, the Planner, Journals, Reminders, the map, Support and every profile or board page use one underlined strip you can swipe." },
      { type: "improve", text: "Routines: no more streaks to break. You see the days you showed up this month, and points and levels are your choice (on for anyone already using them, asked once otherwise)." },
      { type: "improve", text: "Deleting in the Check-In Log and {{System}} Meetings no longer asks \"Are you sure?\": it goes to the trash with an Undo. Edit and Delete moved into each row's ⋯ menu, so a slip can't hit them." },
      { type: "improve", text: "Quick Check-In is quicker: pick a feeling and save. Everything else is a list of optional rows below, and guided or one-list feelings is now a setting in the check-in manager." },
      { type: "improve", text: "Every page has one name everywhere, and the menu is grouped by what you're doing: Today, your system, Plan & do, Write, Support and Look back. \"Tasks\" is now called Routines." },
      { type: "improve", text: "Buttons say what they do: the Alters page has View, Sort and Filter menus with words, and the Timeline and Check-In Log buttons are labelled. Keyboard users see where they are on every screen." },
      { type: "fix", text: "Largest text sizes: the tab bar and Preview banner are readable, reminder cards give their words the full width, and the planner's Today button no longer squeezes." },
      { type: "improve", text: "Small labels are bigger and easier to read across the app. At the largest text sizes the top and bottom bars stay a readable size, so the page itself gets the room." },
      { type: "improve", text: "Calmer screens: only one notice or tip asks for your attention at a time, the rest wait their turn. A reminder folds into a small pill after a few seconds and hides while you type." },
      { type: "improve", text: "\"New to this page?\" tips have a \"Stop showing these\" button." },
      { type: "fix", text: "Button and chip text is now easy to read on every theme colour: it turns dark on light colours like amber, green and sky instead of staying white." },
      { type: "fix", text: "The classic edit form switch is now clearly one setting for every profile, and the form itself has buttons back to the Info tabs and the new profile." },
      { type: "feature", text: "Pictures in your writing: add several at once and show them one after another, as a carousel or as a slideshow. Drag any picture into place, and tap it later to change it." },
      { type: "improve", text: "The Image widget can show several pictures as a carousel you swipe through." },
      { type: "improve", text: "Notes & lists is now a widget page like Needs and the Notebook: your notes, lists and decks are listed newest first, and each opens in a sheet. The pencil adds List, Note or Deck widgets beside them." },
      { type: "feature", text: "New \"Notes & lists\" widget for home or a profile, with New note." },
      { type: "fix", text: "The Notes & lists \"What's this?\" card now explains quick jump as it works today, with a button to its settings; the hand button there opens them too." },
      { type: "feature", text: "Lists, flash-card decks, notes and whole Notebook pages can now go on your home screen and any profile, not only on Notebook pages: add them from Widgets and pick which one." },
      { type: "improve", text: "Needs balance, Taking turns and Goals on a profile can show just that alter's (or that group's) under Whose; ones already placed keep showing everyone's." },
      { type: "improve", text: "The new profile's first page is back in the familiar order: picture and name banner, boundaries, bio, groups, answers, tags, then custom fields." },
      { type: "improve", text: "Holding a profile no longer starts editing it; tap Edit page instead. Settings → Profile layouts can turn holding back on." },
      { type: "feature", text: "New switch: make Info open the classic one-page edit form (Settings → Profile layouts, or Info → Profile page)." },
      { type: "improve", text: "A one-time card explains how profiles work, and the edit bar now says when you're editing a page." },
      { type: "improve", text: "Needs, the Notebook and Notebook pages share one header, with the pencil for Edit page like profiles. The extra Notebook button on Needs is gone; Notebook is in your menus." },
      { type: "improve", text: "Custom fields: dates use searchable month and day pickers, and Yes / No fields are a simple switch-style choice." },
      { type: "hotfix", text: "Hotfix: tidier picture-link prompts in your profile settings and the Quick jump lock row." },
      { type: "feature", text: "New \"Add a turn\" widget: make a turn agreement from any widget board. On Needs it sits above Taking turns." },
      { type: "improve", text: "Notebook pages have an Info button, like profiles: title, icon, status, tags, word target and chapters all in one sheet that saves as you go. Outline, Board or Map is now the Page widget's option." },
      { type: "feature", text: "The Notebook's front page is now a widget board: tap the grid button to move Add a goal and your goal cards, or add pictures and notes beside them." },
      { type: "fix", text: "Moving widgets is smooth again on profiles and home: they follow your finger without stutter." },
      { type: "hotfix", text: "Hotfix: Friends server moved off a retired storage library (no change to your data)." },
    ],
  },
  {
    date: "November 5, 2026",
    version: "0.357.2",
    changes: [
      { type: "fix", text: "Phone app: saving its sync file no longer risks the same crash on big databases." },
      { type: "fix", text: "Phone app no longer keeps closing after syncing with a desktop that has lots of pictures, songs or videos." },
      { type: "improve", text: "The app opens faster and stays smoother with lots of data, and quick runs of changes now save together." },
      { type: "fix", text: "Tapping the screen while the app is still opening no longer counts as a press-and-hold, so the home screen doesn't open in edit mode by itself." },
      { type: "hotfix", text: "Hotfix: updated desktop build tools to clear security warnings." },
      { type: "improve", text: "Custom emotions settings tidied up: tap an emotion to open its own page for name, group, colour and distressing, with built-in marks and group names on their own pages." },
      { type: "feature", text: "Notes and lists are now one thing: every note can have tick-off items under it, and every list has room for writing on top." },
      { type: "improve", text: "The Notes & lists page has a link to the quick taps and privacy screen settings." },
      { type: "improve", text: "Settings search now finds the privacy screen (Quick jump) when you search \"privacy screen\" or \"quick tap\"." },
      { type: "improve", text: "The app is snappier: the home screen, Timeline and Journals open faster, and saving no longer rebuilds the search index in the background." },
      { type: "improve", text: "Settings: coming back from a page now returns you to where you were in the list, search included." },
      { type: "improve", text: "Custom fields can be searched, filtered by type and sorted, and each one shows how many profiles fill it in." },
      { type: "improve", text: "The \"labels in lists\" choice (name, alias or both) moved onto the Order page in Settings." },
      { type: "feature", text: "Settings → Profile songs is now a sound manager: see every song and which profiles play it, add a song to a profile, and open your song library." },
      { type: "feature", text: "Songs can have a default volume, quiet hours stop songs starting on their own, and a profile can play a different song in the morning, at night or any time of day you name." },
      { type: "improve", text: "Settings → Language is no longer empty: it's marked as in progress, and a translation check shows which text is ready to translate." },
      { type: "feature", text: "Settings → Terminology → Commands: choose the symbol that starts a command (~ at first) and your own word for each command, like ~mood for a feeling, ~therapy, or /w for whispers. The built-in words keep working too." },
      { type: "improve", text: "Profiles and the home screen now move widgets like the widget board: hold, drag, and drop on another widget's edge to put them side by side." },
      { type: "fix", text: "A widget that opens up, like What's new set as a thin strip, now grows and moves the widgets below it down instead of being cut off." },
      { type: "improve", text: "Tidier edit menus: grid width is gone, Close gaps and Reset live under Save / exit, bars are set in Display options, and \"Home opens on\" moved into the home screen's Display options." },
      { type: "feature", text: "Wishes now link to the real thing: activity wishes pick or create an activity, goal wishes link or make a goal, and item wishes go on a list (like a wishlist) or come from one." },
      { type: "improve", text: "A to-do's Goal option can now put it on a goal in your Notebook, where it shows as a to-do." },
      { type: "improve", text: "Goals is now called Notebook, since it holds projects and stories as well as goals. Everything inside stays where it was." },
      { type: "feature", text: "Profiles' Connections page has a new Linked widget: the theme an {{alter}} switches the app to, plus their goals and dates. Link, change or unlink their theme right there." },
      { type: "fix", text: "A theme linked to an {{alter}} now stays linked after the app restarts." },
    ],
  },
  {
    date: "November 4, 2026",
    version: "0.351.0",
    changes: [
      { type: "fix", text: "Older pinned bulletins now stay pinned on the home bulletin board, and the board's search finds every bulletin, not just recent ones." },
      { type: "improve", text: "Search everything now looks through all your records, however old. Words can be in any order, best matches come first, and each kind has \"Show more\"." },
      { type: "improve", text: "Search now also finds app pages, front notes and triggers, group and contact notes, relationships, chat channels and archived contacts. Private messages only show while their sender or recipient is in front." },
      { type: "feature", text: "Planner events can remind you: on the day, the day before or a week before, at a time you pick. Event dates are also marked on the Year view." },
      { type: "feature", text: "Planner events: paydays, birthdays and anniversaries as a date with no time and nothing to mark done. They can repeat every week, 2 weeks, month or year, and show on the calendars, timeline and Coming up." },
      { type: "feature", text: "Every text box now has the formatting toolbar: sleep, contacts, relationships, lineage, check-ins, activities, statuses, Learn reflections and more. Saved notes show their formatting wherever they appear." },
      { type: "improve", text: "Flash cards now have the full text tools too: formatting, @mentions and ~commands on both sides, and studied cards show the formatting." },
      { type: "fix", text: "Mention lists and text-tool pop-ups no longer hide behind the quick-jump lists screen." },
      { type: "improve", text: "Notes now have the full text tools: formatting, @mentions, ~commands and signposts. Tap Done to finish a note; it still saves as you type." },
    ],
  },
  {
    date: "November 3, 2026",
    version: "0.347.0",
    changes: [
      { type: "feature", text: "Notes & lists is now its own page, in your app's colours, from the sidebar and the dashboard. Search finds your notes, lists and cards, and goals open them there." },
      { type: "feature", text: "Goals can count your lists and flash cards: \"finish this list\", \"make 10 cards\" or \"study this deck for 20 minutes\", with study time on the activity timer." },
      { type: "feature", text: "Goal pages can show one of your own notes (the same copy, edit it anywhere), plus new List and Flash-card deck widgets." },
      { type: "feature", text: "Quick jump: the quick-taps gesture can now open any page, an exact spot or a full-screen picture instead of your lists. Turn on \"Lock behind it\" to need your password once you leave (Settings → Quick jump)." },
      { type: "improve", text: "Widget board: choosing who sees a page now opens a sheet with the usual {{alter}} picker, with search, groups and select all." },
      { type: "fix", text: "Drawing on the Scratch pad (and the drawing pad in text boxes) now follows your finger: no more stalls that ended in a straight line." },
      { type: "improve", text: "A plan's resolve sheet now looks and works like the activity editor: the same outcome buttons first, and Reschedule offers the same quick times wherever you open it." },
    ],
  },
  {
    date: "November 2, 2026",
    version: "0.344.1",
    changes: [
      { type: "fix", text: "Soundscape focused mode: Particles no longer traps you, its settings are a page inside Focus settings, and you can pick a nature sound or your own from there too." },
      { type: "improve", text: "Goals, Needs and wishes are out of Experimental features: they now show for everyone. Only Mods still need the switch." },
      { type: "improve", text: "Widget options → Text: body and heading settings now show together under their own headings, no more switching between them." },
      { type: "fix", text: "Widget options → Styles: Ready-made, Your styles and Themes open again; each is now its own page with a back button." },
      { type: "feature", text: "Soundscape, Nature sounds and the Scratch pad are now one Soundscape: play a sound made from math and a recording together, and the visuals follow both." },
      { type: "feature", text: "Shape the sound now works on recordings too: low and high cut, movement, a soft room and speed. Saved and your own sounds can be fully shaped." },
      { type: "fix", text: "Sharing a home screen layout works again: picture links that can't travel are left out instead of the import refusing the whole pack, and it now says what was taken out." },
      { type: "feature", text: "New Scratchboard mod (Mods → library): a small drawing space with raster and vector layers, a lasso, fill bucket and brushes you shape yourself. Save drawings to Assets and credit the {{alter}} who made them." },
      { type: "fix", text: "Mods' saved data is no longer changed by the app's start-up picture clean-up." },
      { type: "feature", text: "Nature sounds: add your own recordings from your device or Assets, kept as they are or made smaller. They're in Assets and backups, and Auto-backup can leave them out." },
      { type: "fix", text: "Nature sounds: saving a sound to your phone works again." },
      { type: "fix", text: "Nature sounds no longer stop after a while with a connection error; they pick up from the same spot, and Try again resumes instead of starting over." },
      { type: "improve", text: "\"Space between widgets\" now lives in Display options → Shape when you edit a home screen." },
      { type: "fix", text: "Bulletin comments and replies: the writing box is full width and grows as you type, like the post box, instead of a thin one-line strip." },
      { type: "fix", text: "Pinned {{alters}} widget no longer says \"This widget couldn't show\" on profiles and widget pages." },
      { type: "fix", text: "What's new opens again in a widget sized by hand; its list scrolls inside the widget." },
      { type: "feature", text: "Goals: \"Start a story\" makes a page with chapters, characters, places and lore. Set a word target, and \"Work on it\" counts the words each session adds." },
      { type: "feature", text: "Goals for writing: a section can be a chapter, part or scene, numbered with a word count. Tag pages and sections, then tap a tag to see them all." },
      { type: "feature", text: "Goals: \"Work on it\" times the goal itself like an activity, no activity needed. The time shows on your timeline and adds up on the page." },
      { type: "feature", text: "Goal pages are made of widgets now: tap the grid button on a page to move or resize them, or add pictures, GIFs and videos with the Image widget." },
      { type: "fix", text: "The Pinned {{alters}} widget's cog now opens that widget's own options, where you pick who's pinned, their order and how they look." },
      { type: "improve", text: "Widget options: Content now holds each widget's own settings. Pinned tasks moved there from their cog, Chat channels can show just the channels you pick, and the Inner world map shows which view it opens on." },
      { type: "feature", text: "Goals now earn XP for your Tasks level: ticking points, doing tracked activities and reaching a goal. Turn it off in Tasks → Edit." },
      { type: "fix", text: "Quick note's \"New board post\" now opens the New post popup straight away instead of sending you to the Boards page." },
      { type: "improve", text: "Picking a board for a new post is now a menu with submenus for group, subsystem and {{alter}} boards, and you can post to an {{alter}}'s own board from it." },
      { type: "feature", text: "Draw instead of type: the brush on the text toolbar opens a drawing pad. Ink drawings sit in your text like writing; Picture drawings add colour and go in as an image." },
      { type: "improve", text: "Needs is now made of widgets, like a profile page: move, resize or add them with the grid button, and put the same widgets on your home screen." },
      { type: "feature", text: "New Add a wish widget: a wish goes to whoever is {{fronting}} when you tap Add, or pick the whole {{system}} or other {{alters}}." },
      { type: "feature", text: "New Taking turns widget: open turn agreements with Kept and Let go right there; expanded makes new ones." },
      { type: "fix", text: "Needs: choosing whose wish or whose turn it is now uses the usual searchable {{alter}} picker." },
      { type: "feature", text: "Mods can ask to read your records (journals, check-ins and more). Nothing is shared until you read what it means and tick each kind yourself on the mod's card." },
      { type: "feature", text: "Mods can offer to save files to your device; the app asks you every time." },
      { type: "fix", text: "New activity: starting several activities at once now starts a timer for each one, and the button says \"Start activity\"." },
      { type: "improve", text: "New activity: the title is its own optional field, \"What is it?\" is where you pick activities, and Who stays closed until you open it." },
      { type: "improve", text: "New activity: the time shortcuts are now Now, Before/After the last one + Set, and Line up with. The to-do section can make a new to-do." },
      { type: "fix", text: "The colour tag uses the app's normal colour picker, and saved colours can no longer be deleted by one stray tap." },
      { type: "feature", text: "Choose a 12-hour or 24-hour clock in Settings → Time & clock." },
      { type: "feature", text: "Contacts: edit a relationship to change who it's with, its type, whether you've met and its notes." },
      { type: "fix", text: "Month and year calendars: colour-tagged plans show their colour, untagged days use their activity's colour, and each event is a dot." },
      { type: "improve", text: "Year calendar: tapping a day opens that month. Plan times far away read as years, months and days." },
      { type: "fix", text: "A repeating plan can no longer be longer than the time before it repeats, and the colour tag's Use and Save buttons no longer squash." },
      { type: "feature", text: "Mods: save an installed mod as its .osmod file, to keep it or share it." },
      { type: "fix", text: "Goals now count activities done earlier in the week: the week follows your \"week starts on\" setting, and entries saved with just a typed name or as \"some time that day\" count too." },
      { type: "feature", text: "Accessibility: new \"Play inside the app only\" option stops songs, audio and videos as soon as you leave the app." },
      { type: "fix", text: "Android: songs and audio now come back after a call, alarm or ringtone, and keep playing when the phone is low on memory (a quiet \"Playing\" notification shows)." },
      { type: "improve", text: "Tempo & pitch: changing them separately sounds much less robotic and no longer gets quieter." },
      { type: "improve", text: "Song widget: an \"Automatic\" song can carry on around the app, a new \"Play on every page\" option, and changing the volume no longer restarts it." },
      { type: "fix", text: "Android: the bottom bar no longer stays stuck halfway up after closing or switching the keyboard." },
      { type: "improve", text: "Thank you to ShineSpark330, whose Apeiron Zetta fork brought today's audio, keyboard, clock, calendar, contact and mod changes." },
    ],
  },
  {
    date: "October 31, 2026",
    version: "0.330.0",
    changes: [
      { type: "feature", text: "Nature sounds in Quick Support: over 70 recordings of rain, storms, waves, birds and forests. Favourite, filter, shuffle or jump to a random spot; they stream, so the app stays small." },
      { type: "fix", text: "Fixed a profile page breaking when you opened the options of an Image widget showing a profile picture, pinned bar picture or someone's Pictures." },
      { type: "feature", text: "Profile widgets can show another profile: in a widget's options, pick \"Another {{alter}}\" (or group, contact, location) under Whose. Image widgets can show any {{alter}}'s pictures on any page." },
      { type: "fix", text: "Fixed the app opening to an error screen (\"dashboardGrid is not iterable\") after the bottom bar was customised. The error screen now also has a way into Settings." },
      { type: "feature", text: "Choose the space between widgets: on the home screen in edit mode → Display, and on a profile in Profile style → Shape." },
    ],
  },
  {
    date: "October 30, 2026",
    version: "0.327.0",
    changes: [
      { type: "feature", text: "Coming up widget: pick plans, recurring tasks or both, which recurring tasks, and how many plans or how many days ahead to show." },
      { type: "fix", text: "Widgets you'd already placed keep looking the way they did after an update: older Feelings and Symptom analytics widgets show the full analytics again, and older Reminders widgets their four rows of everything coming up." },
      { type: "improve", text: "Editing a profile page (or the home screen) no longer rearranges it: the page keeps looking exactly as it does, and widgets with nothing to show get a light dashed outline." },
      { type: "feature", text: "Snap to grid can be turned off with Snap in the edit bar, so widgets move and size in small steps — or just for one widget in its options → Shape → Arrange." },
      { type: "feature", text: "The Bio and Field widgets can show their text as pages: tabs you swipe between. \"Add a page\" in the widget's options offers ready pages like Backstory or Likes & dislikes, saved in Info." },
      { type: "feature", text: "A Field widget can show another {{alter}}'s or a group's bio and fields, and works on group profiles too." },
      { type: "improve", text: "Feelings and Symptom analytics widgets: your most-logged ones as bars, with how much each changed since the days before. Expanded keeps the full analytics." },
      { type: "improve", text: "Feelings and Symptom analytics widgets on a profile count only that profile's entries." },
      { type: "improve", text: "{{Fronting}} leaders widget: choose 7, 30 or 90 days, how many to show and whether to show pairs; tap someone to open their profile." },
      { type: "feature", text: "Reminders widget: answer each reminder right there — Done, Snooze (your snooze options) or Dismiss. Expanded shows the inbox's full cards." },
      { type: "feature", text: "Polls widget: tap a poll to unfold its options and vote on the spot; the results widget's bars can be tapped to vote too." },
      { type: "improve", text: "Sleep widget: the start / wake button sits on the same card as last night, and expanded shows the last seven nights as bars." },
      { type: "improve", text: "Goals widget: the next step has a checkbox you can tick right there; expanded lists every open step." },
      { type: "improve", text: "Recent activities widget: a Log again button logs the same activity now." },
      { type: "improve", text: "Journal widget: New opens the editor on the page, and expanded shows each entry's first lines." },
      { type: "improve", text: "Check-in log widget: tap a feeling to edit it right there." },
      { type: "improve", text: "Learn widget: tap a module and its next topic opens in a sheet." },
      { type: "feature", text: "Every picture can now be framed: drag and zoom group, contact, location and system pictures, the banner, profile header and background pictures, and each picture in a rotating pool." },
      { type: "improve", text: "A picture's framing shows wherever it appears — cards, lists, pickers, headers, maps and widgets." },
      { type: "improve", text: "The bio in {{Alter}} info (and the Bio widget's options) is the full editor itself — Plain, Simple, Blocks and Raw HTML, templates and import — no small box with a \"Full editor\" button in front of it." },
      { type: "fix", text: "Typing into the bio from a widget's options sheet no longer fights the sheet's drag gesture." },
      { type: "improve", text: "Info is reachable while editing the page layout: it opens over the page, so your unsaved layout stays put." },
      { type: "improve", text: "{{Alter}} cards in lists and on the {{alters}} page now show the profile header's look — its picture, colour, text colour and font. The picture button on the list turns it off." },
      { type: "improve", text: "Preferences & boundaries: \"hate\" is an angry face now (the broken heart looked like the filled heart), and each level's icon can be any emoji — under Pronouns in {{Alter}} info, shared by every profile." },
      { type: "fix", text: "Switching between the old and the new profile is a visible Profile layout row in Info → Profile page, both ways, instead of a ⋯ entry — so a reverted profile can always switch back. \"Lay the bio out as widgets\" only shows on the old profile." },
      { type: "feature", text: "The \"New {{alter}}\" sheet is rebuilt on the {{Alter}} info pieces: Info, Custom fields and Links tabs plus a Profile style page, with undo. Nothing about the {{alter}} is saved until you tap Add." },
      { type: "fix", text: "Group picker: the hint now uses your own term instead of \"alter\"." },
      { type: "feature", text: "New Scratch pad widget (Add widget → Calm): draw on the particle pad on your page, with Clear and Full screen. Give it its own rules in its options, or follow the Support page." },
      { type: "feature", text: "New Soundscape widget: play or stop the Soundscape from any page, with the visual, countdown and volume. Expanded adds presets and the timer." },
    ],
  },
  {
    date: "October 29, 2026",
    version: "0.320.0",
    changes: [
      { type: "feature", text: "Settings is one flat list with a search box: type what you want to change and tap the row. Pages are grouped into You, General, Look, Alters, Tracking, Notifications, Data & privacy and About; older links and tour steps land on the right page." },
      { type: "improve", text: "Profile, Analytics & attribution and the banner options are laid out as rows; the Privacy & Data Notice is its own page under Data & privacy; the Backup menu gained \"Back up now\"." },
      { type: "feature", text: "The Today and Coming up widgets now list today's recurring tasks too, every kind: tick a once task, tap +1 on a target or tally task, open a steps task's checklist." },
      { type: "improve", text: "The \"Upcoming plans surfaces\" list is gone: place the Coming up widget where you want it, and set how many plans or which time window in the widget's own options. The soft in-app banner switch moved to Notifications → Reminders. (The old per-surface switches no longer apply, so plans show in the fronting panel again.)" },
      { type: "feature", text: "Settings → Appearance now opens Display options, the one editor for fonts, sizes, bars, colours, themes and presets. The light/dark chip is gone: every theme is a light row and a dark row under Styles." },
      { type: "improve", text: "Display options took in what only Appearance had: the extra font pack and your uploaded fonts (Text), the apps button and the classic top bar, bottom bar and sidebar (Bars), and every part a preset can keep (Styles)." },
      { type: "improve", text: "Accessibility links out to Display options for text size, tap targets and bar height instead of keeping its own copy." },
      { type: "improve", text: "With the classic look, the corner slider and bottom bar height in Display options now change the classic corners and bar too." },
      { type: "fix", text: "Every settings screen, widget and importer now reads and saves the same settings record, so a stray empty record can no longer hide your profile, look or notification choices." },
      { type: "fix", text: "System map: saving a location's description from its details window works again." },
      { type: "improve", text: "\"Show me around\" on each page is now a short step-by-step walk-through, one thing at a time, instead of long walls of text. {{Alter}} profiles have their own." },
      { type: "improve", text: "The setup guide is refreshed for profiles and the home screen as they work now, with shorter pages." },
      { type: "fix", text: "Tours now highlight the right button on every step, including inside the Set {{Fronters}} window and closed Settings sections." },
      { type: "improve", text: "Add widget is tidier: it opens on groups you pick from, every widget shows a small live preview, and versions of the same widget (a profile's whole tab and its compact widget, the planner's views) are one card with a Version choice." },
      { type: "feature", text: "Profile widgets can go on the home screen: add one from Alter, Group, Contact or Location profiles in Add widget and pick whose it shows." },
      { type: "feature", text: "Every home-screen widget can now be added to a profile page, and one kind of profile can show another's widgets (a group's on an {{alter}}'s page)." },
      { type: "feature", text: "Frame any picture: drag it to choose what stays in view and zoom in. A profile picture framed once shows that way on cards, bars and widgets." },
      { type: "feature", text: "Pictures can fade with a Picture opacity slider, and the Identity widget's colour behind the picture can be turned off for see-through pictures." },
      { type: "feature", text: "Widgets can overlap and be rotated: Shape → Arrange has \"Overlap other widgets\", layer buttons (To back, Back, Forward, To front) and Rotate." },
      { type: "fix", text: "A circle Image widget now fits its box instead of being cut off at the bottom." },
      { type: "fix", text: "{{Alter}} profiles no longer show the pinned bar twice." },
      { type: "improve", text: "\"Profile style\" (was Profile display options) is now a Style button on the profile's Edit page bar, and Save and Exit there are one Save / exit button." },
      { type: "improve", text: "The profile cog menu is shorter: Display options and the setup links, without the home-screen and appearance links." },
      { type: "feature", text: "Display options on a profile has \"New profiles\": the look every new or empty {{alter}}, group or location profile starts with. A profile's own Profile style always wins." },
      { type: "fix", text: "Undo in Display options now covers text size, fonts and touch spacing." },
      { type: "feature", text: "{{Alter}} profiles have a Custom fields page listing every field that's switched on." },
      { type: "improve", text: "Text on a profile page no longer opens an editor when tapped; change it in Info or Edit page, which is now just a pencil." },
      { type: "improve", text: "A profile's look now has its own sheet, \"Profile display options\", from the cog menu or {{Alter}} info — not a row inside Display options." },
      { type: "fix", text: "Activity sheet: a start or end time picked on the phone's clock now sticks instead of snapping back, and a cleared time no longer jumps to midnight." },
      { type: "improve", text: "Custom fields are called custom fields again, on profiles and in Settings." },
      { type: "feature", text: "Display options now has an Editing row: Everywhere, this page, or the profile you're on. A page can have its own background and song (the planner's needn't match the journal's)." },
      { type: "improve", text: "A profile's look — colours, pictures, fonts, song, header — is now edited in Display options on that profile, in the same tabs as everything else. The old Profile style section and the Look tab of {{Alter}} info are gone; \"Page look\" opens the new one." },
      { type: "feature", text: "The formatting toolbar now appears in {{Alter}} info text entries, the Heading widget, and note, message, to-do, wish and goal boxes." },
      { type: "improve", text: "Layout editing: drop a widget on the left or right edge of another to put them side by side — the row shares the width, no resizing needed." },
      { type: "fix", text: "The Down alignment (top, middle, bottom) now works on profile widgets and when viewing a profile." },
      { type: "feature", text: "The new group profile: Profile, {{Fronting}}, Board, Notes and Journal pages built from group widgets. New groups start on it, and older ones can switch or revert any time." },
      { type: "improve", text: "Group notes can now be edited, and the profile's {{Fronting}} page name follows your terms." },
      { type: "feature", text: "The new contact profile: About, Relationships, Boundaries, Notes and Options built from contact widgets, with your time together on About. New contacts start on it; Options can switch or revert." },
      { type: "feature", text: "The new inner-world location profile: what the place is, its description, the {{alters}} there and the places inside it, as widgets. New locations start on it; the pencil can switch or revert." },
      { type: "improve", text: "{{Alter}} profiles: the top buttons now say what they do — {{Front}}, Info and Edit page — and {{Front}} works like everywhere else, hold included for the level rail." },
      { type: "improve", text: "Preferences & boundaries now sit in Info, just under pronouns." },
      { type: "improve", text: "Each custom field's ⋯ on a profile can rename it, change its kind, hide it or delete it." },
      { type: "improve", text: "New {{alters}} are hidden from friends until you choose to share them." },
    ],
  },
  {
    date: "October 28, 2026",
    version: "0.305.0",
    changes: [
      { type: "feature", text: "The new {{alter}} profile: seven pages built from profile widgets. New {{alters}} start on it, older profiles offer a switch, and Revert to the old profile brings back the old layout exactly." },
      { type: "improve", text: "Settings → Profile layouts can move every {{alter}} to the new profile, or all of them back." },
      { type: "improve", text: "On a profile, Wishes now shows private and finished wishes with a quick add, and Journal's New signs the entry as that {{alter}}." },
      { type: "feature", text: "New profile widgets: Relationships (with a small map), Lineage and Activity links." },
      { type: "improve", text: "Relationships are edited in one editor everywhere, with a searchable type picker, and deleting a lineage event now asks first." },
      { type: "feature", text: "New profile widgets: Inbox (unread count, messages, leave a message) and Board feed (the {{alter}}'s board, with kinds to show and search)." },
      { type: "improve", text: "Deleting a message or board message now asks first and goes to the trash, and a board message no longer shows up twice on the Board." },
      { type: "feature", text: "New profile widgets: {{Fronting}} stats (with a 30-day chart), {{Fronting}} sessions and Notes, each with Minimal, Normal and Expanded looks." },
      { type: "feature", text: "New profile widgets: Identity, Belongs to, Tags, Preferences and Get to know me, each with Minimal, Normal and Expanded looks. Tap Identity's name, pronouns or role to edit them." },
      { type: "feature", text: "The {{Alter}} info widget is now the Field widget: tap its text to edit it in place, pick Minimal, Normal or Expanded, and make a new field (for one {{alter}} or everyone) right from its options." },
      { type: "feature", text: "The Media widget is now the Image widget, and can show an {{alter}}'s profile picture (with its rotation) or pinned bar picture, and set them. It can also be a circle." },
      { type: "feature", text: "{{Alter}} info is split into pages like a widget's options: Info, Entries, Pictures, Links and Look." },
      { type: "fix", text: "A blank name in {{Alter}} info no longer holds back the other changes; they save, and only the name waits." },
      { type: "improve", text: "{{Alter}} info entries: Yes/No can go back to Not set, two entries can't share a name, short text is one line, and the move buttons are easier to tap." },
      { type: "improve", text: "{{Alter}} info now holds the page look and header options, with Archive and Delete in its ⋯ menu; the old edit form is tucked away there too." },
      { type: "improve", text: "In {{Alter}} info, the bio is a simple writing box, and its Full editor button brings back Plain / Simple / Blocks / Raw for any bio." },
      { type: "feature", text: "Turn a classic bio into widgets you can move and style, with a preview and an Undo; nothing is deleted. It's on the pencil → Look, or Settings → {{Alter}} setup → Profile layouts for everyone." },
      { type: "improve", text: "New {{alters}} start on the widget layout: their header, Pictures, bio and the rest of their info." },
      { type: "feature", text: "Profile widgets now edit what they show: open a widget's options to change the bio, groups, tags, basics and more, saved straight to the {{alter}}'s info." },
      { type: "feature", text: "New {{Alter}} info widget: show any entries from an {{alter}}'s info on their profile, and edit them right in its options. New entries you add there are saved to their info." },
      { type: "feature", text: "New Media widget: a picture, GIF or YouTube/Vimeo video, which you can rotate, flip, fill or fit, or show several as a slideshow or grid. Videos only load when you tap play." },
      { type: "feature", text: "{{Alter}} info: the pencil on a profile opens one simple list of everything about the {{alter}}: basics, bio, your own entries, pictures, groups, preferences and tags. It saves as you type, with undo, so there's no Save button to miss." },
      { type: "improve", text: "The bio's \"Paste from another app\" takes PluralKit, Simply Plural, Octocon, Plural Star, PluralSpace or HTML and adds it to the end, never over what's there." },
      { type: "fix", text: "Closing a widget's options always keeps your changes now, with an Undo (and Redo) on the toast, so one mis-tap can no longer throw away a customisation." },
    ],
  },
  {
    date: "October 27, 2026",
    version: "0.293.0",
    changes: [
      { type: "improve", text: "The example walkthrough (Settings → Preview mode → Wiki) has a new \"Profile layouts\" page and its profile pages describe the widget boards." },
      { type: "hotfix", text: "Hotfix: the classic stacked profile view is retired now that profiles are boards; the pencil form is unchanged." },
      { type: "feature", text: "Profile layouts: the layout editor's Save menu can use this layout for all your {{alters}} (or groups, contacts, locations), save it as the default for unedited profiles, or reset this one. Each asks first, and Recent changes keeps every layout it replaces." },
      { type: "feature", text: "Home-screen widgets on profile pages: journal, wishes, bulletin board, inner-world locations, timeline days and the {{fronting}} panel can be added to a profile and show only that {{alter}}'s (or group's) things, with a \"Whose\" option to show everyone's." },
      { type: "improve", text: "Settings → {{Alter}} setup → Profile layouts shows which profile types have a default layout and lets you clear it." },
      { type: "feature", text: "Group, contact and inner-world location profiles are widget boards too: the same grid button lets you move, resize, restyle and add widgets, page by page. Deleting one takes its layout along, and a restore brings both back." },
      { type: "improve", text: "Group and location profiles say \"{{alters}}\" in your own words where they said \"members\"." },
      { type: "feature", text: "{{Alter}} profiles are widget boards now: every tab is a page and every section a widget. Tap the new grid button next to Edit to move, resize, restyle or add widgets, exactly like the home screen. Profiles look the same until you change them." },
      { type: "fix", text: "Analytics: the \"Board\" link on a {{fronting}} row opens the {{alter}}'s Board page again." },
      { type: "hotfix", text: "Hotfix: groundwork for profile pages as widget boards. Backups now include profile page layouts (under Alters & Profiles); nothing changes on screen yet." },
      { type: "improve", text: "Display options: the defunct \"Back to classic\" button is gone." },
      { type: "feature", text: "Display options is now the same five-tab inspector as widget options: Text, Shape, Bars, Colour and Styles, with a slider for every size and one bar at a time under Bars." },
      { type: "improve", text: "Add-widget library: search and the group strip stay at the top, every widget has a labelled Add button, and the preview page uses the same rows as the inspector." },
      { type: "improve", text: "Widget options: Row height and \"how many\" counts are sliders now, and the ⋯ menu can duplicate a widget." },
      { type: "fix", text: "Widgets no longer grow a name tag while editing, so they look the same in and out of edit mode." },
      { type: "fix", text: "Android: dragging a slider near the edge of the screen no longer triggers the back gesture." },
      { type: "feature", text: "Widget options are rebuilt as five tabs: Content, Text, Shape, Colour and Styles. One tab on screen at a time, so no more long scroll." },
      { type: "improve", text: "Widget options: every size is a slider with its number beside it (tap the number to type), and inherited values show their real number greyed instead of \"app default\"." },
      { type: "improve", text: "Widget options: a × next to a setting clears just that one; each tab has its own Reset; Reset and Remove moved under ⋯ in the header." },
      { type: "improve", text: "Widget options open at half height so you can watch the widget change while you adjust it." },
    ],
  },
  {
    date: "October 26, 2026",
    version: "0.286.0",
    changes: [
      { type: "feature", text: "Mods: the Mods page now has a library of mods that come with the app: sun dial, moon phases, cycle tracker, astrology, tarot guide, comfort box and letters to later." },
      { type: "feature", text: "Goals is now a notebook: each goal is a page with sections inside sections, notes, to-dos, checkboxes, [[links]] between pages, and Board and Map views." },
      { type: "feature", text: "Goals: start a page's activities, or Planning, from a strip under its title without leaving it; the time adds up on the page, and its to-dos show where they came from on the To-Do list." },
      { type: "feature", text: "Widget options are reorganised into Text, Layout, Box, Colours & fill, Styles and Your own CSS, and each part has its own Reset. Nothing was removed." },
      { type: "improve", text: "Widget text: headings now have their own size, colour and style, and body text styles no longer change them." },
      { type: "improve", text: "A name you give a widget now shows as its heading." },
      { type: "improve", text: "\"Apply this look to…\" can copy just some parts, like only the colours." },
      { type: "feature", text: "A running activity now shows as a small bubble above the bottom bar on every screen, with a stop button, so it's harder to forget to end it." },
      { type: "improve", text: "Widgets: turn off a widget's name in its options to give the room to what it shows." },
      { type: "improve", text: "Level rail: sliding sideways now lights an options bubble and the menu opens when you let go, so a wobble no longer opens it by accident. The slide distance can be set in Fronting levels." },
      { type: "fix", text: "Timeline: when someone's fronting level changes during a session, the part before the change keeps its old level, and the session card lists each change." },
      { type: "improve", text: "Check-In Log: every day has its own + to add a note on that day." },
      { type: "fix", text: "The \"Expected your data to be here?\" row now stays hidden after you close it, even after reopening the app." },
      { type: "hotfix", text: "Hotfix: updated build tools and libraries to clear all known security warnings." },
    ],
  },
  {
    date: "October 25, 2026",
    version: "0.282.0",
    changes: [
      { type: "feature", text: "Activity sheet: the Who group view now shows groups and subsystems nested as you arranged them, lets you add a whole group with one tap, filter to groups or subsystems, and search group names." },
      { type: "feature", text: "Activity sheet: \"Line up with…\" opens the planner's day (or week) so you can start right after, end right before, or start with another activity." },
      { type: "improve", text: "Activity sheet: \"After the one just added\" chains plans you enter in a row, and Still going can start \"20 minutes ago\"." },
      { type: "fix", text: "Activity sheet: the For how long / Until switch no longer looks like the length chips, and the Ends date and time fields are the same width." },
      { type: "feature", text: "Scratch pad: tilt your phone and the particles slide with it (or let them always fall to the lowest edge)." },
      { type: "improve", text: "Full-screen Scratch pad and Soundscape Focus: tap the screen for a Settings button to change the sound, visual, breathing guide or rules without leaving." },
      { type: "fix", text: "Full-screen Leave buttons no longer sit up in the notification bar." },
      { type: "improve", text: "The Add widget menu is sorted by what widgets are for (Right now, Log, Plan & track and more), one row each with a quick + to add." },
      { type: "improve", text: "Widget options start with the display mode and what the widget shows; size, colours and styles open from + chips like the planner." },
      { type: "improve", text: "More look-alike widgets are folded together: Today can show to-dos, plans or Coming up, and Sleep, Polls and Bulletin board let you pick their view. Widgets you already placed stay put." },
      { type: "improve", text: "Widgets that did the same job are folded together: Status can be a ticker, Check-in log can show feelings only, and Active and Page buttons let you pick what they show. Widgets you already placed stay put." },
      { type: "fix", text: "The \"Theme color changed\" daily task ticks again when you pick a colour preset or save a colour." },
      { type: "hotfix", text: "Hotfix: removed a batch of unused old screens." },
      { type: "fix", text: "Home screen: the clock, current focus, frequently opened pages and a few more widgets now follow their Text size option." },
      { type: "feature", text: "Settings → Terminology can now spell plurals your way (child → children), not only during setup." },
      { type: "feature", text: "Settings → {{Alter}} setup has a screen for showing {{alters}} by name, alias or both." },
      { type: "fix", text: "Backups now keep the planner's last view, each Upcoming plans panel's limit and your open grocery list." },
      { type: "fix", text: "The notebook widget runs ~commands and signs entries with who's in {{front}}, like the journal editor." },
      { type: "fix", text: "The \"running now\" widget updates as soon as an activity starts or ends, and ending a contact visit there updates the contacts screens." },
      { type: "fix", text: "Widget options: you can type a colour code into the colour picker again." },
      { type: "fix", text: "Tapping \"+\" or \"−\" quickly in a sheet no longer opens the privacy cover." },
      { type: "fix", text: "Mentions no longer drop out of notifications after a busy day of writing notes." },
      { type: "fix", text: "Pop-ups, the notification history, the home banner and both bells now agree on what's unread, including older mentions." },
      { type: "fix", text: "Deleting a to-do now puts its subtasks and board card in the trash with it, so restoring brings the whole list back." },
      { type: "fix", text: "Notes on to-dos made from the planner now show on the to-do and can be found in search." },
      { type: "fix", text: "Finishing a plan partly now completes its to-do from every screen, and unticking a to-do no longer leaves it done in the planner." },
      { type: "fix", text: "To-dos added to today from a widget now show on the right day everywhere, and widgets show due days instead of odd times." },
      { type: "fix", text: "Ticking a daily task from a widget, shortcut or quick action now counts for \"any daily task done\"." },
      { type: "fix", text: "Privacy: whispers no longer show up in search, therapy reports or notification previews." },
      { type: "fix", text: "Privacy: messages in a private chat channel only show up in search while one of its {{alters}} is in {{front}}." },
      { type: "fix", text: "Therapy reports no longer print the scrambled text of locked journal entries." },
      { type: "fix", text: "Co-signers of a {{switch}} journal now show on the entry and in journal filters." },
      { type: "fix", text: "{{Switch}} journals are no longer counted twice in authorship analytics." },
      { type: "fix", text: "Back-dated and imported journals now show on their own day in the timeline and analytics." },
      { type: "fix", text: "Journals made with ~journal are now signed by whoever is in {{front}}." },
      { type: "fix", text: "Saving an {{alter}}'s profile no longer undoes changes made elsewhere while it was open, like custom field values from the Info tab or Get to know me answers." },
      { type: "improve", text: "Choosing a group's {{alters}} from Groups now uses the same picker as everywhere else, with search, sort, grid view and subgroups." },
      { type: "fix", text: "The group {{alters}} picker now shows everyone already in an imported group, and uses your name/alias choice and your own words." },
      { type: "fix", text: "Imported groups now nest in the right place everywhere, including Groups and the group pickers." },
      { type: "fix", text: "A group whose folder was deleted, or that ended up inside itself, now shows at the top level in every list instead of disappearing." },
      { type: "fix", text: "Deleting an {{alter}} now puts their notes, board messages and relationships in the trash with them, so restoring brings everything back." },
      { type: "fix", text: "Group changes from an {{alter}}'s profile, a new {{alter}} or a new presence now stick, including for imported groups." },
      { type: "fix", text: "Merging duplicate {{alters}} now moves everything recorded for a copy onto the one you keep." },
      { type: "fix", text: "Custom field edits on a profile now show up across the app straight away." },
      { type: "improve", text: "The {{alters}} page no longer repeats the {{fronters}} panel — who's in {{front}} lives on the Dashboard." },
      { type: "fix", text: "Deleting one {{alter}}'s part of an older shared session no longer deletes everyone else's part too." },
      { type: "fix", text: "Session edits and splits now check the end comes after the start, and adding a past session for someone already in {{front}} no longer doubles them up." },
      { type: "fix", text: "Your own trigger types now show in Quick Check-In, and analytics show their names instead of a code." },
      { type: "fix", text: "A triggered {{switch}} saved without picking a category is now kept (as Unknown) and counted in analytics." },
      { type: "fix", text: "Trigger analytics now use your own word for {{switches}}." },
      { type: "fix", text: "Changing who's primary in Get to know me no longer resets their \"{{fronting}} since\" time." },
      { type: "fix", text: "Swipes, holds, the level slider and quick actions now update {{front}} the same way as the {{front}} sheet, so friends see the change and old or duplicate entries get tidied up." },
      { type: "feature", text: "New in Manage Check-In → Feelings: choose who entries belong to when you don't pick — everyone in {{front}}, everyone except some levels, or nobody." },
    ],
  },
  {
    date: "October 24, 2026",
    version: "0.279.2",
    changes: [
      { type: "fix", text: "Diary fields you added yourself now save from the diary widget and diary quick actions, and every safety field is kept." },
      { type: "fix", text: "Statuses set from the {{fronters}} panel, the quick note sheet and quick actions now understand ~commands, signposts and @mentions, and so do edits in the Check-In Log." },
      { type: "fix", text: "Waking up from the sleep quick action now adds the night to the planner, and starting sleep twice no longer makes two nights." },
      { type: "improve", text: "Locations logged from a check-in or quick action now record who was in {{front}}." },
      { type: "fix", text: "Feelings and symptoms logged from widgets, quick actions, reminders, ~commands and the symptom menus now record who was in {{front}}, so per-{{alter}} charts include them." },
      { type: "fix", text: "Distress counts in Analytics and distress colours in the planner work again." },
      { type: "fix", text: "Therapy reports show who each check-in belongs to, and System Meeting notes now show up in reports and search." },
      { type: "fix", text: "Symptom names show in search and the check-in log widget instead of just \"Symptom\"." },
      { type: "fix", text: "Severity ratings on a running symptom made on two synced devices are all kept." },
      { type: "fix", text: "Delete messages now say things go to the trash, and restoring a group from the trash puts its members back." },
      { type: "improve", text: "With the trash time lock on, Recent Changes entries and whole-category wipes in the Data inspector are protected too." },
      { type: "feature", text: "Deleting something now moves it to a trash at the top of Recent Changes, where you can put it back for 30 days (or however long you choose)." },
      { type: "feature", text: "Trash time lock: switch it on and protected things can't be deleted early, and turning it off only takes effect after the current window." },
      { type: "fix", text: "Backup warnings, critical plans, reminders and mentions now show inside the home screen, the same way as on the widget board, and never twice." },
      { type: "fix", text: "Notes and ratings on a grounding technique opened from the home-screen widget are saved now." },
      { type: "fix", text: "Notification history's Clear all hides notifications instead of deleting them, and Show cleared brings them back." },
      { type: "fix", text: "One widget with bad data can no longer blank the whole home screen." },
      { type: "improve", text: "The \"Expected your data to be here?\" row can be hidden; it comes back by itself if your data ever goes missing later." },
      { type: "fix", text: "Home screen background, widget style, presets, undo and setup packs now change the home screen you're on, and those changes are no longer undone by the next device sync." },
      { type: "fix", text: "The home screen no longer gets re-tidied after the app's storage is cleared, and widgets from a newer version are kept instead of dropped." },
      { type: "improve", text: "Tapping an activity in a home-screen widget opens the same details as the planner, and Edit opens the activity sheet right there." },
      { type: "improve", text: "Quick check-in: give each activity's length by duration or end time, like every other activity sheet." },
    ],
  },
  {
    date: "October 23, 2026",
    changes: [
      { type: "improve", text: "Soundscape keeps playing when you leave Quick Support, with a small bar to get back to it or stop it (switch it off in Soundscape)." },
      { type: "feature", text: "One activity sheet everywhere: log, start or plan from the planner, quick actions or widgets, and set the length by duration or end time, or tap Starts to give the end time instead." },
      { type: "improve", text: "The activity sheet keeps your activity list tucked behind \"+ Activity\", with your recent ones as one-tap chips." },
      { type: "fix", text: "Planner: something you log for earlier today is saved as done, not as a plan waiting for review." },
      { type: "fix", text: "A one-tap Log activity quick action now records the time ending now, and quick check-in activities are always saved as logged." },
      { type: "feature", text: "Support: new Scratch pad. Draw a line of particles, let go, and pick a ruleset (or tune each rule) to watch them swirl, gather, orbit or fall." },
      { type: "feature", text: "Soundscape: Shape the sound is now a synth-style panel with knobs, and you can drag the visual's window taller or shorter." },
      { type: "feature", text: "Soundscape Fractal: choose Julia, Mandelbrot, Newton or Phoenix, turn their numbers, or type your own formula, with presets to start from." },
      { type: "fix", text: "Soundscape: the fractal is no longer cut off in portrait focus mode." },
      { type: "feature", text: "Soundscape: shape the rain by what it lands on, how hard it falls, drop size and how close it sounds, plus new rain presets." },
      { type: "fix", text: "Android: the bottom bar no longer hides behind the phone's navigation buttons on older phones." },
      { type: "fix", text: "Navigation bar height in Accessibility lifts the bottom bar again." },
      { type: "fix", text: "Planner: changing or deleting a sleep entry's activity updates its Sleep record again." },
      { type: "fix", text: "Planner: add the contacts you were with to an entry, and see them in its details." },
      { type: "fix", text: "Planner: a new entry fills in who was fronting at that time, with an option to record the fronting too." },
      { type: "fix", text: "Planner: start a timer for a new activity from the New sheet, and running timers show at the top." },
      { type: "fix", text: "Planner: saved locations show as pins in the Day and Week views (toggle with Places)." },
      { type: "fix", text: "Planner: entry details show feelings logged around that time, and a Log again button." },
      { type: "fix", text: "Planner: dragging across days in Month view plans one entry over the whole span again." },
      { type: "fix", text: "Planner Plans list: overdue plans stay listed, grouped by Today / This week / This month / Later, with who and where on each row and every past plan." },
      { type: "fix", text: "Planner: tap empty time to see what happened in that hour, or add something there." },
      { type: "fix", text: "Confirm prompts opened from the planner's edit sheet now appear on top instead of hidden behind it." },
    ],
  },
  {
    date: "October 22, 2026",
    version: "0.272.3",
    changes: [
      { type: "fix", text: "Planner: birthdays and other date fields show under the date again in the Day and Week views — tap one to open that profile." },
      { type: "feature", text: "Desktop app for Mac: a download for both Intel and Apple-chip Macs, alongside Windows and Linux." },
    ],
  },
  {
    date: "October 19, 2026",
    version: "0.272.1",
    changes: [
      { type: "hotfix", text: "Hotfix: iPhone app build prepared for its first TestFlight release." },
      { type: "improve", text: "Soundscape: a calmer visual by default with no fast flicker, new Layers, Stars and Fractal views, a Breathing only focus mode, a foldable Sounds list, and the shaping controls right under the visual." },
      { type: "feature", text: "Quick Support: Soundscape makes brown noise, rain, wind, waves and calming tones you can shape like a synth and watch as they play, with a timer and safe volume limits." },
      { type: "feature", text: "Soundscape focused mode: a full-screen view with an optional breathing guide, and a distraction-free option that turns on Do Not Disturb on Android." },
      { type: "improve", text: "Quick Support: the breathing ring is now the page header, and you can pick its breathing pattern and slow it down." },
      { type: "improve", text: "Quick Support: removed the \"support bubble is hidden\" notice." },
      { type: "fix", text: "Security: updated the app engine on Android and iOS, and links in notes, bios and bulletins can no longer lead outside the app. Thanks to d6system for the report (#387)." },
      { type: "improve", text: "Auto-backup: a tidier menu, and it can save any Export format on a schedule, including Everything (.zip)." },
      { type: "fix", text: "Choosing a backup copy file in Drive no longer freezes the app when the picker is slow or blocked." },
      { type: "fix", text: "~symptom commands no longer swallow the next ~command, and two-ended scales like energy take −2 to +2 the way they're shown." },
      { type: "fix", text: "Check-In Log: notes with ~commands show their chips instead of raw code." },
      { type: "fix", text: "Check-In Log: the \"Written by\" picker on Add note now lets you type to search." },
      { type: "improve", text: "Backups: \"Everything (.zip)\" is now one of the export formats next to .json and .txt, and can be shared as well as saved." },
    ],
  },
  {
    date: "October 18, 2026",
    version: "0.269.1",
    changes: [
      { type: "feature", text: "Backups: big libraries can save their files as .zip parts of a size you choose, and several parts restore at once." },
      { type: "feature", text: "Assets: videos, audio, other files and songs each get their own folder, every item has an info button, and pictures open full screen with zoom." },
      { type: "feature", text: "Assets: delete your own folders, keeping their files in Unorganized or deleting everything, and use the cloud button to leave a file or folder out of backups." },
      { type: "feature", text: "Backups: choose which file types to include, or save Pictures, Audio, Videos or Attachments as their own .zip. Songs keep their full name." },
      { type: "improve", text: "Song widget: titled \"Song: [title]\", with a seek bar, a Loop button and an option to play only when nothing else is playing." },
      { type: "feature", text: "Chat: attach videos, songs and any file at original quality. They play right in the message and are kept in Assets." },
      { type: "feature", text: "Chat: pictures can be kept full size or compressed, and pictures in chat and bulletins open full screen with zoom." },
      { type: "feature", text: "Audio and video players have a seek bar, a Loop button, full screen that stays clear of the phone's buttons, and Tempo & pitch controls. Only one plays at a time." },
      { type: "feature", text: "Chat: remove deleted-message placeholders one by one, per channel, or all at once in Settings → Data & privacy." },
      { type: "feature", text: "Plans: a new Color tag in a plan's details colours its day on the Month and Year calendars. Pick a preset or any colour, and save your favourites." },
      { type: "feature", text: "Month and Year calendars show a + on days with more than one event. Tap it to open the day." },
      { type: "feature", text: "Check-In Log: notes under an {{alter}} show a coloured mood dot for each kind of emotion set with them, and a caution sign when the {{switch}} was triggered." },
      { type: "feature", text: "Check-In Log: the new + button adds a note with its own date and time, and notes' dates and times can now be edited." },
      { type: "improve", text: "Check-In Log: the Display and Analytics buttons are now round icons, so everything fits on one row." },
      { type: "feature", text: "Custom emotions can have their own colour." },
      { type: "feature", text: "Contacts: edit a note's text and its date and time." },
      { type: "improve", text: "Thank you to ShineSpark330, whose fork of the app brought the Reformation event and many of today's fixes." },
      { type: "fix", text: "Backups without pictures now still include your custom fonts, so restoring one no longer resets the app to the default font." },
      { type: "fix", text: "Editing a plan no longer loses its title." },
      { type: "improve", text: "Moving and resizing widgets is less twitchy." },
      { type: "hotfix", text: "Hotfix: the sort button sits neatly inside the picker's search box." },
      { type: "feature", text: "Lineage: a new Reformation event for when an {{alter}} takes a new form but is still the same {{alter}}. Note what changed, an optional new name, and any trigger." },
      { type: "fix", text: "Reminders keep going after the app is closed, instead of going quiet once a short queue ran out. Each reminder gets a fair share, and the queue tops up when you reopen the app." },
      { type: "fix", text: "Editing a reminder no longer makes it fire again and again." },
      { type: "fix", text: "Contacts: deleting a note or a relationship now asks first." },
      { type: "fix", text: "Dashboard shortcut names no longer spill into each other with wide fonts." },
      { type: "improve", text: "Needs, Goals and Mods are now experimental and hidden by default. Switch them on in Settings → About & help → Experimental features; nothing you made in them is lost." },
      { type: "fix", text: "Fixed a few rare crashes: a journal entry with an unusual imported date, rescheduling a plan with a broken time, and syncing from a phone with a very large picture, music or video library." },
      { type: "hotfix", text: "Hotfix: a glitch in a background helper (front conflicts, activity prompts, mods) no longer blanks the whole app." },
      { type: "feature", text: "Activities: link {{alters}} with your own link types, not just the presets like \"Enjoys\" or \"Tends to interrupt\"." },
    ],
  },
  {
    date: "October 17, 2026",
    version: "0.264.2",
    changes: [
      { type: "improve", text: "Goals are simpler now, like notes: write a goal, then add checklist points to it: a tick box, to-dos, or an activity a number of times." },
      { type: "improve", text: "Picking {{fronters}} by sub{{system}}: hold a sub{{system}} or group (or its \"+ all\") and slide to put everyone in it at one {{fronting}} level." },
      { type: "feature", text: "Backups can now also be copied to Google Drive, OneDrive, Dropbox or an SD card, so losing your phone doesn't lose your backup. Set it up in the backup step of setup or in Settings → Auto-backup." },
      { type: "improve", text: "Planner: to-dos with a date now show on the week and day grid too; tap one to open it." },
      { type: "feature", text: "Quick check-in: tap the pin on a symptom or habit to keep it at the top of the list." },
      { type: "feature", text: "New home-screen widgets: Needs balance, Wishes and Goals." },
      { type: "feature", text: "New Needs page: see how long it's been since each {{alter}} got something they enjoy, everyone's wishes in one list, and turn agreements where the second turn goes in the planner." },
      { type: "feature", text: "Starting an activity someone tends to interrupt now shows a gentle note with what they've been wishing for." },
      { type: "feature", text: "New Goals page: long-term goals with a why, who wants it and who finds it hard, built one question at a time. Steps can become to-dos, plans, daily tasks or a weekly rhythm, and weekly goals can be kept there too." },
      { type: "feature", text: "Mods: install features other people made and shared as a file, from the new Mods page. Each mod runs walled off with no internet access and only sees what you allow." },
      { type: "fix", text: "Importing an older OpenPlural, Ampersand or Simply Plural export no longer marks people still fronting in that file as fronting now; you can opt in when importing." },
      { type: "fix", text: "Deleting an image from the Image Assets library no longer breaks other places that use the same picture." },
      { type: "feature", text: "Journals: new \"Import files\" brings in .txt, .md and .html notes (e.g. from Easy Notes) as new entries, keeping each file's date." },
      { type: "fix", text: "Fixed the app closing itself a few seconds after opening when the automatic backup ran with a big photo, music or video library." },
      { type: "feature", text: "New \"Everything as one .zip\" backup: your data plus every picture, song, video and file in one file, locked with your backup password if locking is on." },
      { type: "improve", text: "\"Files as .zip\" now saves every picture, song, video and file in one zip under its real name and type, and Import from File restores it." },
      { type: "improve", text: "Big backups and zips save noticeably faster." },
      { type: "improve", text: "\"Images only\" is now \"Files only\", and \"Local Images & Assets\" is now \"Local Files & Assets\"." },
      { type: "feature", text: "Plans can now repeat yearly, for birthdays and anniversaries, for up to 100 years." },
      { type: "feature", text: "{{Alter}} profiles have a Wishlist tab: add a wish in two taps, share it with others or everyone, note why it matters, and plan it or put it on the shopping list." },
      { type: "feature", text: "New Activities page for managing your activities: add, nest, rename and recolour them, and open one to see how it's been going." },
      { type: "feature", text: "Link {{alters}} and feelings to an activity (who enjoys, needs or avoids it; what it helps you feel). Each {{alter}} profile has an Activities tab showing theirs." },
    ],
  },
  {
    date: "October 16, 2026",
    version: "0.257.2",
    changes: [
      { type: "improve", text: "Image assets is now just \"Assets\": every item has rename, save to device, move and delete buttons, and saving keeps the file's real name and type." },
      { type: "feature", text: "New \"Files & videos\" folder in Assets: upload videos, audio or any file, play or save them, and find them in search." },
      { type: "fix", text: "Songs stored in Assets now show as audio instead of a broken picture." },
      { type: "improve", text: "Deleting something in Assets now tells you where it's still used before you confirm." },
      { type: "fix", text: "Bio editor: text typed in the Plain or Raw view no longer goes missing when you switch to Blocks." },
      { type: "fix", text: "Bottom tab names that don't fit now wrap onto two lines, breaking at a syllable, instead of overlapping." },
      { type: "feature", text: "Settings has a new Archived contacts section where you can find and restore archived contacts." },
      { type: "feature", text: "The Activity Tracker is now part of the Planner: Day, Week, Month and Year views, plus Insights with totals, goals, plan follow-through and the tally." },
      { type: "fix", text: "Plan notifications, links and the Planner tab now open the Planner instead of the old Activity Tracker." },
      { type: "fix", text: "Marking a running activity done from its notification works again, and a daily task that's already running offers to finish it instead of starting another copy." },
      { type: "fix", text: "Songs on profiles and pages no longer start on their own over music you're already playing; tap play when you want them." },
    ],
  },
  {
    date: "October 14, 2026",
    version: "0.256.0",
    changes: [
      { type: "feature", text: "Recurring tasks can be done several times a period, kept as a tally, or broken into steps. Set it under \"How it's completed\" when editing a task." },
      { type: "fix", text: "Quick Check-In saves much faster and no longer bogs down or crashes when lots of symptoms are ticked." },
      { type: "feature", text: "Symptoms that are doubled up under similar names (like \"Energy\" and \"Energy level\") can be merged in one tap with \"Tidy up\", keeping their history." },
      { type: "improve", text: "Preset packs no longer add a second copy of something already in your list under a similar name." },
      { type: "improve", text: "Daily tasks can have several activities, and each task chooses how they're recorded: timed, start active, or just log it done (now or for today)." },
      { type: "feature", text: "Daily tasks can start an activity: give one an activity and a length, and tapping it asks \"Open and begin?\" and times it for you." },
      { type: "improve", text: "When an activity's planned time is up, the notification has Done, +15 min and Other buttons, and skipped or early-stopped plans offer one-tap times to try again." },
      { type: "fix", text: "Quick Check-In: the {{fronting}} list shows each {{alter}}'s level instead of the old primary star, and holding a name (or a chip) opens the level rail there too." },
      { type: "fix", text: "Sliding sideways on the level rail to make someone the only one at a level now works, even if they're already at that level." },
      { type: "fix", text: "The level rail no longer flips the home page or goes back when you slide on it, and works next to the screen edge." },
      { type: "fix", text: "Bulletin board: the writing box is full width and grows as you type instead of staying a thin strip." },
    ],
  },
  {
    date: "October 12, 2026",
    version: "0.254.0",
    changes: [
      { type: "feature", text: "Device sync: when your devices disagree about who's fronting, you now choose which is right (or both), and the answer reaches both devices." },
      { type: "feature", text: "Device sync: an Advanced view shows both devices' front history side by side, so you can pick a device for a span of days and fix or remove single sessions." },
    ],
  },
  {
    date: "October 10, 2026",
    version: "0.253.2",
    changes: [
      { type: "feature", text: "Desktop app: a \"Check for updates\" button in Settings downloads the newest version and restarts into it." },
      { type: "feature", text: "New \"Keep original images\" setting (Data & privacy → Storage & encryption) stores uploads byte-for-byte at full size, metadata included." },
      { type: "fix", text: "Images that are already small are now stored exactly as uploaded instead of being re-saved." },
      { type: "feature", text: "Journals: you can now change an entry's date and time in the journal editor." },
      { type: "feature", text: "Check-In Log: diary card answers like urges or \"self-harm occurred\" can now be edited or deleted. Tap the chip or the diary card row." },
      { type: "fix", text: "Editing a subsystem (and the Analytics alters tab) no longer shows a \"j is not a function\" error." },
      { type: "fix", text: "Android: the app reloads instead of closing when the phone runs low on memory." },
      { type: "fix", text: "Rotating profile pictures no longer go blank when one picture in the pool can't load." },
      { type: "fix", text: "Imported journal entries keep their original dates instead of all showing the import time, and tags no longer show as ##tag." },
      { type: "fix", text: "Saving a Quick Check-In no longer removes co-fronters who started fronting while it was open." },
      { type: "fix", text: "Octocon import no longer marks people as fronting just because they were fronting when the file was exported." },
      { type: "fix", text: "Song widget: name and song changes no longer revert when you leave its options, and it shows the song's title instead of \"Song\"." },
    ],
  },
  {
    date: "October 8, 2026",
    version: "0.252.2",
    changes: [
      { type: "feature", text: "The Windows desktop app is ready to download from the GitHub Releases page, alongside the Linux app." },
      { type: "fix", text: "Windows desktop app: syncing now finds a phone plugged in over USB and syncs with it directly." },
      { type: "improve", text: "Device sync: your saved appearance presets now come across to your other devices. Each device still keeps its own current look." },
      { type: "fix", text: "Display options: saved presets that only hold settings like terms or navigation no longer go missing from the presets list." },
      { type: "fix", text: "Using another device's look now applies straight away and adds to your saved presets instead of replacing them." },
    ],
  },
  {
    date: "October 6, 2026",
    version: "0.252.0",
    changes: [
      { type: "feature", text: "New ~therapy command: type ~therapy and anything after it, in any note, chat or journal, and it lands at the top of your next therapy report. You can change the word on the Therapy Report page." },
      { type: "fix", text: "Profile pictures no longer go missing for a while after opening the app; any that are slow to load now fill in on their own." },
      { type: "fix", text: "Imported Octocon avatars are now saved onto your device more reliably." },
    ],
  },
  {
    date: "October 5, 2026",
    version: "0.251.1",
    changes: [
      { type: "fix", text: "Display options now change the page you're on: content width, alignment, borders and corners apply on the Planner and every other page, in both layouts." },
      { type: "feature", text: "Quick check-in: pick an activity and a thin day view appears beside it — hold and drag on it to set when that activity happened." },
      { type: "feature", text: "Start Activity can now log something you already did: switch to \"Already ended\" and set the end time." },
      { type: "improve", text: "Shortcuts now open right on the page you're on, next to the bar you held, instead of jumping back to the home screen." },
      { type: "fix", text: "Plan reminders on Android now arrive on time while the app is closed, instead of waiting until you next open it." },
      { type: "fix", text: "A plan whose time has already passed no longer reads as \u201cplanned in 3 hours\u201d; it now says how long ago it was planned." },
      { type: "fix", text: "The bulletin board's writing box now reaches the edges of the board and the New post popup instead of sitting in a narrow inner box." },
    ],
  },
  {
    date: "October 1, 2026",
    version: "0.250.0",
    changes: [
      { type: "feature", text: "Every bar is now edited in one place, Display options → Bars, with the same parts for each: Show, Position, Size, Look, What's on it. Every bar's ⚙ opens it right at that bar." },
      { type: "improve", text: "Bars keep one name everywhere (Top bar, Bottom tabs, Quick actions bar, Pinned {{alters}} bar, Side rail), and the press-and-hold menu is now called Shortcuts." },
      { type: "fix", text: "Colours and other look settings for the pinned {{alters}} bar now actually apply, and its placement no longer copies to your other devices." },
      { type: "fix", text: "Undo now also covers the pinned bar's size, the bottom tabs and the wave colour." },
      { type: "feature", text: "The \"who's {{fronting}}\" status-bar notification can show each {{alter}}'s name, alias or emoji — for everyone or per {{alter}} — and can leave out chosen {{fronting}} levels." },
      { type: "fix", text: "The {{alter}} menu opened from the pinned bar no longer looks faded or oddly styled." },
      { type: "fix", text: "The pinned {{alters}} bar stays visible while you're editing its options." },
      { type: "improve", text: "Planner: done plans show ✓, partly done ◐, skipped ones are greyed with ⤼, cancelled ones greyed and crossed out, and rescheduled plans show ↻." },
      { type: "feature", text: "Moving a plan's time has a \"Count as rescheduled\" switch — turn it off when you're only correcting what you entered." },
      { type: "feature", text: "Your widget boards now come with you to your other devices through device sync, merged page by page so edits on both survive." },
      { type: "feature", text: "Each board page has a \"Show as\" setting in edit mode: Auto fits any screen, or keep a page phone-, tablet- or desktop-shaped everywhere." },
      { type: "improve", text: "\"Reset home screen…\" in the ⚙ menu now only shows while you're editing the home screen." },
      { type: "improve", text: "Notification settings are cleaned up into short sections: Reminders, Status bar, Pop-up messages and Advanced." },
      { type: "feature", text: "If anything is stopping notifications — they're off, reminders may be late, or battery saver could stop them — Settings and the Reminders page now show it with a one-tap fix that opens the right phone setting." },
      { type: "improve", text: "Wherever the {{fronting}} levels open, swipe right to get the {{alter}}'s options menu instead." },
      { type: "feature", text: "Starting a plan or marking it done now asks when — \"started on time\", \"finished on time\", now, or another time — instead of always using the current time." },
      { type: "fix", text: "\"Start now\" from a plan's details in the planner now actually starts it." },
      { type: "improve", text: "Pinned {{alters}} bar and widget: press and hold goes straight to the {{fronting}} levels, and a tap opens the {{alter}}'s options." },
      { type: "fix", text: "Holding an {{alter}} in grid view and sliding onto the {{front}} button now opens the {{fronting}} levels so you can keep sliding to one." },
      { type: "improve", text: "Reminders only go through the server if you turn that on yourself, and their wording only goes with them if you choose that too." },
      { type: "improve", text: "The desktop app now asks before it ever checks for updates (Help → Check for updates automatically)." },
      { type: "feature", text: "PluralKit: you choose whether your token goes into backups and sync files. Until you choose, it stays out." },
      { type: "fix", text: "Grocery lists marked \"available when locked\" are now included in backups." },
      { type: "feature", text: "iPhone: choose whether your data is part of the phone's iCloud backup (Settings → Data & privacy)." },
      { type: "fix", text: "If this device ever can't save your changes (for example, storage is full), the app now says so right away and keeps trying — instead of silently losing them later." },
      { type: "fix", text: "Deleting an {{alter}} no longer deletes their picture, so restoring them from Recent changes brings it back too." },
      { type: "improve", text: "The desktop app now keeps a second copy of your data in its own files, like the Android app, and puts it back if its main storage is ever lost." },
      { type: "fix", text: "Backups now include built-in grounding techniques (so your favourites and notes on them restore), and stop instead of silently leaving out pictures or fonts that couldn't be read." },
      { type: "fix", text: "Pictures from PluralKit, Octocon, OpenPlural and Plural Star imports are now saved on this device, so they're in your backups and show offline." },
      { type: "fix", text: "Adding a backup that holds several {{systems}} now adds to the matching {{systems}} instead of creating duplicates." },
      { type: "fix", text: "Reminders shown while the web app is open no longer pass their text through the server, and the Android app no longer contacts Google at startup unless notifications are turned on." },
      { type: "improve", text: "Settings → Data & privacy shows whether the device's private backup copy is up to date, and the recovery screen keeps a copy on the device before any reset." },
      { type: "fix", text: "Importing a backup no longer copies the other device's backup lock, sync identity or backup history onto this one." },
      { type: "fix", text: "Restoring onto a freshly set-up device now brings your own terms, name and look instead of keeping the starter ones." },
      { type: "fix", text: "Imports now keep the backup's Recent changes history, warn when the file has no pictures, and say which {{system}} the file came from before replacing." },
      { type: "fix", text: "A restored backup now stays restored after the next device sync." },
      { type: "fix", text: "About 25 more preferences now ride along in backups, including your image asset folders, planner display and list sort choices." },
      { type: "hotfix", text: "Hotfix: a missing part in a pasted multi-part backup is now named, and single-{{system}} exports only carry that {{system}}'s pictures." },
      { type: "fix", text: "Replacing your data from a backup now always asks first and saves a backup of every {{system}} beforehand — not just the one that's open." },
      { type: "fix", text: "Automatic backups now include all your {{systems}}, and restoring a backup with several {{systems}} works from first-time setup and the recovery screen." },
      { type: "fix", text: "\"All {{systems}} merged into one\" exports no longer lose records when two {{systems}} share history." },
      { type: "improve", text: "Each device now has one widget board that fits any screen size. If you had a separate desktop board, the one you weren't seeing is kept as a saved preset." },
      { type: "fix", text: "Using another device's appearance now brings over the widget board you actually see there." },
    ],
  },
  {
    date: "September 30, 2026",
    version: "0.247.3",
    changes: [
      { type: "fix", text: "Device sync: fixed a sync ending the people who were fronting on the other device. If yours vanished, restore them from Recent changes → \"Changed by sync\"." },
      { type: "fix", text: "Recent changes: restoring an earlier version now puts back the whole record, not just some of its fields." },
      { type: "improve", text: "Timeline: fronting bars now use each fronting level's colour and ring instead of the gold primary colour." },
      { type: "fix", text: "Android app: fixed the app getting stuck on \"Taking longer than usual to load\" after updating to 0.247.0. Your data was never affected." },
      { type: "improve", text: "Planner on a computer: Ctrl + scroll (or a trackpad pinch) resizes the hours, and Ctrl + Shift + scroll widens the days — the desktop version of pinching." },
    ],
  },
  {
    date: "September 29, 2026",
    changes: [
      { type: "feature", text: "The Android and iPhone apps now keep a second copy of all your data — pictures and fonts included — in the app's own private files. If the phone clears the app's storage while it's closed, your data is put back automatically the next time you open it." },
      { type: "fix", text: "Planner: plans that run past midnight can now be resized by dragging their start or end, including dragging the end back to an earlier day." },
      { type: "fix", text: "Planner: a plan's end date and time now stick in its edit sheet. Moving the end back to the same day used to jump to the next day, and a saved end time could snap back to an old length." },
      { type: "improve", text: "“Find my data” and the recovery screens now also list those saved copies, including earlier versions kept after a sudden drop in data." },
      { type: "fix", text: "Restoring a backup with Replace All no longer erases what the file doesn't include. A data-only or images-only backup used to wipe your image library, or everything else." },
      { type: "fix", text: "The data-only backup now keeps your image library's names and folders (only the picture files are left out)." },
      { type: "fix", text: "With the app open in two windows or tabs, entries saved in one could silently disappear. Both windows' entries are now kept." },
      { type: "fix", text: "Fixed a rare case where locking the grocery cover, or mistyping your current password while changing it, could wipe encrypted data." },
      { type: "hotfix", text: "Hotfix: image upgrades at launch no longer undo edits made at the same moment." },
      { type: "fix", text: "Fixed a rare startup glitch that could open the app with only one {{system}} listed and the rest missing. You now get a \"Try again\" screen instead, and any {{systems}} already missing from the list are offered back on launch." },
    ],
  },
  {
    date: "September 28, 2026",
    changes: [
      { type: "improve", text: "Timeline: adding a past front session now uses the full picker — pick several alters, browse by subsystem or group, and set each one's fronting level." },
      { type: "feature", text: "Image assets: folders open as tiles you tap into, search covers every folder, and Select lets you move or delete many images at once." },
      { type: "fix", text: "Dropdowns inside popups can be typed into and scrolled again, and picking an option no longer closes the popup." },
      { type: "fix", text: "Home: \"Coming up\" no longer shows twice (the extra copy at the very top is gone, along with its gap)." },
      { type: "fix", text: "Text toolbars now sit right on top of the keyboard in the Android app, with no gap." },
      { type: "fix", text: "Display options opens right where you are instead of jumping to the widget board." },
      { type: "fix", text: "Bold, italic, underline, strikethrough and small caps for body text and headings now work on the classic home too, along with heading size." },
      { type: "fix", text: "Save & close in edit mode now also closes any open settings windows." },
    ],
  },
  {
    date: "September 27, 2026",
    version: "0.246.0",
    changes: [
      { type: "fix", text: "Sync: switching front on one device now ends the old front on the other too, and fronts are never cut down to 0 minutes." },
      { type: "fix", text: "Sync: dragging a widget on one device no longer brings back an old system name or terms on the other." },
      { type: "improve", text: "Sync now sends this device's new edits on its own (not only after the other device changes), and stops rewriting when nothing changed." },
      { type: "improve", text: "Anything a sync replaces is kept in Recent changes under \"Changed by sync\", ready to restore. Choices made in the import conflict review now stick." },
      { type: "fix", text: "Tasks and symptoms set up separately on two devices now link up, so ticks and symptom logs from the other device show here. Presence sightings and session notes from both devices are all kept." },
      { type: "fix", text: "Weekly tasks no longer look reset partway through the week around New Year." },
      { type: "fix", text: "Sync: edits on two devices now merge field by field — a change on one device no longer undoes a different change made on the other." },
      { type: "fix", text: "Sync: things you clear (tags, an avatar, a group) stay cleared instead of coming back from the other device." },
      { type: "fix", text: "Tasks ticked on two devices before syncing all stay ticked, and unticks now sync too. Duplicate task records are merged into one." },
      { type: "fix", text: "Weekly and monthly tasks shown in quick actions and home shortcuts now show and save their real state." },
      { type: "improve", text: "Hold an alter in the grid or the pinned alters bar, then slide onto the front button or the options list and lift to pick it — no second tap. The pinned bars now use the same hold bar as the grid." },
      { type: "improve", text: "Edit menu: \"UI & text\" is now \"Text & layout\" — a live preview, matching Body and Headings cards (font, size, style), and the layout settings grouped below." },
      { type: "feature", text: "Flash cards: a new list type in the grocery list & notes panel. Cards can have text and photos on each side, and Study shuffles them — tap to flip, then \"Again\" or \"Got it\"." },
      { type: "fix", text: "Quick Check-In: Save did nothing unless an activity note was filled in. Fixed." },
      { type: "feature", text: "Quick Check-In: hold an emotion to choose which alters feel it — coloured dots mark emotions that belong to someone other than the default. \"Who feels what?\" is gone." },
      { type: "feature", text: "Emotions can default to all fronters or only one fronting level, set in the Check-in manager's new Feelings tab (which also holds the emotions editor)." },
      { type: "improve", text: "Quick Check-In's side rating is a cleaner tap-or-drag meter and can be turned off." },
      { type: "fix", text: "The alter picker for an emotion now takes taps and typing." },
      { type: "fix", text: "The check-in manager button moved away from the X, so it no longer closes the check-in by mistake." },
      { type: "feature", text: "Alters grid: press and hold an avatar for a small bar with the front button and their options list." },
      { type: "improve", text: "Front levels can have their own colour, and the front button can use any icon or image. The old gold \"primary\" highlight is gone." },
      { type: "feature", text: "Desktop: the phone's bottom bars can now show beside the sidebar — switch on \"Show on wide screens\" in Appearance → Layout → Dashboard. Quick actions can be a bar, a floating edge bar or a bubble, and the pinned alters bar can run down the side." },
      { type: "feature", text: "Customize the sidebar: pick which pages it lists and their order in Appearance → Layout → Sidebar. Each device keeps its own." },
      { type: "improve", text: "Sync: \"Use look\" now sits on each device in the folder, so you choose whose theme and layout to copy instead of getting whichever device synced last." },
    ],
  },
  {
    date: "September 25, 2026",
    version: "0.243.7",
    changes: [
      { type: "fix", text: "Editing a private (encrypted) journal entry no longer wrecks it. Saving used to blank the entry or lock it behind a password that never worked again; it now re-encrypts with the password you opened it with." },
      { type: "fix", text: "Editing a past System Meeting no longer kicks co-fronters off front or logs the meeting's feelings a second time. New meetings now log their \"feelings noticed\" to the check-in log as intended." },
      { type: "fix", text: "Android + self-hosted relay: the background friends check now talks to your own relay instead of the default one, so your login details stay with your server and background notifications work." },
      { type: "fix", text: "Fixed a freeze when opening \"Add to groups\" (or ticking \"Include alters from subgroups\") on a group tree that loops back on itself." },
      { type: "fix", text: "\"Delete All Local Data\" now saves a full backup first and also clears the always-unlocked grocery lists and other settings it used to leave behind." },
      { type: "fix", text: "\"Replace All\" when importing a backup now asks you to confirm and saves a full backup first, like every other replace." },
      { type: "fix", text: "Choosing \"set up as a new system\" on the recovery screen no longer loops back to a setup that refuses to run." },
      { type: "fix", text: "A new system created while your storage password is on is now encrypted with that same password, instead of being saved in plain text." },
      { type: "fix", text: "Your hand-set alter order is respected again in every list that puts current fronters first — it was being silently ignored." },
      { type: "fix", text: "Therapy Report: unticking \"Include names\" now also anonymizes the patterns summary, which used to list the most active fronters by name." },
      { type: "fix", text: "Safety Plan: your coping cards and window-of-tolerance plan now show up, and the page shows your latest version rather than the oldest." },
      { type: "fix", text: "Learn: \"Keep all responses\" now really keeps the previous version, and the Needs Check-In loads your last answers instead of resetting to 5." },
      { type: "fix", text: "Reminders that trigger on a logged emotion now fire — the emotion names were being compared case-sensitively and never matched." },
      { type: "fix", text: "Timeline: links to a specific day (from search or the Analytics heatmap) now jump there, and days that load a moment late no longer stay folded." },
      { type: "fix", text: "Search results for to-dos, sleep, polls, support reflections and grocery items now open the right place instead of a missing page." },
      { type: "fix", text: "Bulletin Board: opening an older post from search or a notification no longer says \"not found\", and linked polls show their real vote counts." },
      { type: "fix", text: "Deleting a sleep record, a location, a task post, a friend, or clearing all notifications now asks first." },
      { type: "fix", text: "Custom emotions, trigger types and quick actions can be edited and deleted on touch screens again (the buttons only appeared on mouse hover)." },
      { type: "fix", text: "Quick Check-In now saves the extra diary groups you added to your template — they were shown but dropped on save." },
      { type: "fix", text: "Journalling a switch no longer wipes the symptoms already logged on that session by the fronter panel." },
      { type: "fix", text: "Planner: goal progress now matches your category goals, \"Start Activity\" from the dashboard opens in Active mode, and untimed plans land on their day instead of today." },
      { type: "fix", text: "The \"Top of Dashboard\" and \"Bottom of Dashboard\" upcoming-plans toggles work again." },
      { type: "fix", text: "Desktop sidebar and the quick-nav list now include every page (chat, contacts, planner, bulletins, unblend, get to know me, image assets, recent changes)." },
      { type: "fix", text: "Naming maps, layers, image folders and assets uses the app's own dialog instead of the browser's prompt box." },
      { type: "fix", text: "Appearance: Cancel in the colour editor now puts the colour back; export alters with avatars actually includes the avatars; merging alters no longer leaves a self-relationship behind." },
      { type: "fix", text: "A corrupt saved theme value no longer blanks the app on launch; the \"Parts (IFS)\" preset in Settings now reads \"influencing\" like the Guide's." },
      { type: "hotfix", text: "Hotfix: reminder deep links no longer re-open the check-in every minute; a stray \"$fronting\" in the reminder alter-scope text; activity-note mentions pointed at a missing page; whisper warnings use the in-app dialog; upcoming-plans limits and installed font packs are now backed up." },
      { type: "fix", text: "Widget board: dragging a widget toward the bottom of the screen no longer removes it through an invisible \"Drop to remove\" zone." },
      { type: "fix", text: "Quick Check-In's fronting section now saves through the same path as Set Fronters — one save instead of one per session, levels respected, and friends see the change." },
      { type: "fix", text: "Crisis resources are now tappable (call, text, open) and sit right on the Support entry screen instead of five taps deep." },
      { type: "fix", text: "Inner world: moving or resizing a location or backdrop image now saves once when you let go, instead of on every pixel of the drag." },
      { type: "fix", text: "An alter's History tab now loads only that alter's sessions, instead of the newest 20,000 sessions of everyone." },
      { type: "fix", text: "Widget board: the \"Log a feeling\" and \"Log symptoms\" widgets now write the fields the check-in log, analytics and reports read, and journal widgets open the right entry." },
      { type: "fix", text: "Edit-alter, new-group, lineage, presence and alter-from-presence dialogs no longer discard what you typed when a tap lands outside them." },
      { type: "fix", text: "Planner: the button says \"Plan\" (not \"Log\") for earlier today, matching what it actually creates." },
      { type: "fix", text: "Backup merge no longer imports another device's undo history, and only imports its deletion records when \"Also sync deletions\" is on." },
      { type: "hotfix", text: "Hotfix: terminology, the Guide, the tour and fronting levels all read the same settings row as the Profile; the lineage dialog uses your terms." },
      { type: "fix", text: "Alter pickers now show names the way your alter-label setting says (name / alias / both) and search matches aliases too." },
      { type: "fix", text: "Guide and tour: fixed directions that pointed at a \"Guide\" or \"Tour\" button that doesn't exist (they live in the ⚙ menu), a \"Delete member\" button that reads \"Delete alter\", and a promise about reminders that isn't true on the web app." },
      { type: "fix", text: "The tour card no longer overlaps a taller bottom bar; the share-code message for setup packs is wrapped again; renaming a system you're not in now sticks." },
      { type: "hotfix", text: "Hotfix: tooling — the whole source tree is linted now (hooks-dependency warnings on), 110 unused imports removed." },
      { type: "feature", text: "Every note box now speaks the same language: ~commands (like ~activity: shower) create real records, -name / +name signposts sign the text, and @mentions notify — in alter notes and messages, relationships, lineage, groups, presences, contacts, locations, activities and plans, tasks, sleep, symptoms, session notes, switch journals, technique notes, meeting steps, status notes, and when editing bulletins, comments and chat messages." },
      { type: "improve", text: "Journal entries run ~commands in the body, the Quick Check-In note and activity note get commands and mention notifications, and planner notes get all three (commands were switched off there)." },
      { type: "fix", text: "Android: syncing from the desktop to your phone now works. Android was hiding the desktop's sync file from the app — choose the sync folder once in Settings → Sync between devices, and changes flow both ways." },
      { type: "fix", text: "Sync no longer mixes up two systems from the same device (for example an old one left over from a reinstall), and the pairing list shows which system and when it was last updated." },
      { type: "fix", text: "Sync no longer copies appearance or layout between devices — your phone and desktop can look different. Theme, fonts, home layout, bars and navigation stay on each device; \"Use another device's appearance\" in the sync panel copies them only when you ask." },
    ],
  },
  {
    date: "September 23, 2026",
    version: "0.243.0",
    changes: [
      { type: "feature", text: "The Linux desktop app updates itself. It downloads quietly in the background and asks before restarting \u2014 or waits until you next quit. (AppImage only; a .deb updates through your package manager.)" },
      { type: "feature", text: "Setting up the app now asks how you want backups handled — automatic, a reminder, or not now — instead of quietly leaving them off. Everyone who hasn't chosen yet is asked once on the home screen." },
      { type: "feature", text: "Auto-backup files can now be locked with a password (your storage password, or a separate one) and given a plain file name, so a backup in Downloads doesn't reveal what it is. Locked backups restore anywhere a backup does." },
      { type: "improve", text: "\"Find my data\" now sits right on the welcome screen and on the home screen whenever the app looks empty — no need to dig through Settings after a storage wipe." },
      { type: "fix", text: "The automatic recovery for a blank white screen on launch never actually ran — the app's own security policy was blocking it. It works now on every version of the app." },
      { type: "fix", text: "A task set to repeat a number of days after you complete it now comes back on the right day. Ticking it off in the evening used to keep it marked done for most of the day it was due again." },
      { type: "improve", text: "Refresh and \"Sync with another device\" are now in the page menu (the cog, top right), so they're reachable from anywhere instead of only from Settings." },
      { type: "fix", text: "Desktop: the gap between the top bar and the sidebar is gone \u2014 the sidebar now lines up with whatever height your top bar actually is." },
      { type: "fix", text: "Desktop: the logo in the top-left now just goes home \u2014 it used to open the app grid on top of that. The grid has its own button in the sidebar, with the grocery list beside it." },
      { type: "improve", text: "Sync can copy another device's appearance on request \u2014 useful when the device you're on already has its own theme, since syncing otherwise leaves settings you've chosen alone." },
      { type: "fix", text: "Sync no longer says \"nothing new\" when it actually skipped files it couldn't read, or when another device is waiting to be paired." },
      { type: "fix", text: "A damaged or leftover sync file no longer makes syncing look broken \u2014 it's named, skipped, and can be removed in one tap, while your other devices sync as normal." },
      { type: "fix", text: "Syncing to a new device now brings your theme and appearance settings across as well. Anything you'd already set on that device is left as it is." },
      { type: "fix", text: "Widget board: a back arrow now sits beside the page dots, and the Home button leaves the board. Previously the only way out was a swipe, which doesn't work with a mouse." },
      { type: "improve", text: "Setting up the desktop app can now pull your data straight from your phone over USB, instead of only offering to import a backup file." },
      { type: "fix", text: "Sync to a phone plugged in over USB failed to write. It works now, including when the two devices were set up separately \u2014 you're asked once to pair them." },
      { type: "feature", text: "Sync between your own devices over USB \u2014 no cloud, no account, no server. Plug your phone into your computer, point the desktop app at it, and the two keep each other up to date." },
      { type: "feature", text: "Syncing never deletes. If something is gone on one device but still on the other it comes back, and anything the other device dropped is listed for you to decide on." },
    ],
  },
  {
    date: "September 22, 2026",
    version: "0.241.0",
    changes: [
      { type: "feature", text: "You can now point the app at your own Friends & reminders server instead of ours \u2014 Settings \u2192 Notifications & reminders. Everything to run one is in the repository." },
      { type: "fix", text: "Adding a to-do timed for earlier today no longer files it as something you already did \u2014 it stays a plan, and shows up in Today and Plan this day." },
      { type: "fix", text: "Widget alignment: \"Center\" now actually centres a widget's elements as a block, the way a text editor's centre button does \u2014 and the widget's box stays exactly where it is. Before, only Left and Right did anything." },
      { type: "feature", text: "Oceans Symphony is now a desktop app on Linux \u2014 its own window, and data that a browser cleanup can't touch. On first run, import a backup to bring your data across." },
    ],
  },
  {
    date: "September 19, 2026",
    version: "0.239.11",
    changes: [
      { type: "fix", text: "Recurring tasks: ticking (or un-ticking) one could silently do nothing if the period had duplicate progress records behind the scenes — they're now merged automatically and every surface agrees again." },
    ],
  },
  {
    date: "September 17, 2026",
    version: "0.239.10",
    changes: [
      { type: "fix", text: "Widget glows, shadows and outlines no longer get sliced off at the left and right edges of the home screen — they now fade out into the screen margin like they should." },
      { type: "fix", text: "@mentions in a custom status now actually notify — the mentioned {{alter}} sees it when they {{front}} (including influencing). The status box showed the mention picker but never delivered." },
      { type: "improve", text: "Hop between the two navigation styles: a grid icon in the sidebar header opens the app grid, and a list icon in the app grid opens the sidebar." },
      { type: "fix", text: "Deleting a group now truly removes it from its members — no more ghost group chips on {{alter}} profiles leading to \"Group not found\". Leftovers from past deletions are cleaned up automatically." },
      { type: "fix", text: "Colour pickers: the code box now accepts typed and pasted colours properly — with or without the #, and tapping the box selects the old code so you can type right over it." },
      { type: "fix", text: "If the app gets stuck on a blank white screen while opening, it now recovers by itself (or offers a Reload button) instead of staying stuck." },
    ],
  },
  {
    date: "September 16, 2026",
    version: "0.239.6",
    changes: [
      { type: "fix", text: "\"Delete All Local Data\" now truly deletes everything — every {{system}}'s data (not just the active one), the {{systems}} list itself, and uploaded images and fonts." },
      { type: "fix", text: "Brand-new installs get the widget board's starter widgets again — the welcome preset silently skipped seeding when no settings existed yet." },
      { type: "fix", text: "Swipe up on the bottom bar now opens the pinned {{alters}} bar in every setup — the fold handle sits on the bar itself even when the quick actions are a bubble or floating." },
      { type: "fix", text: "{{System}} chat: the compose row and its Format bar now ride above the on-screen keyboard instead of hiding behind it." },
      { type: "hotfix", text: "Hotfix: the fresh widget board's welcome note now also says how to enter edit mode." },
      { type: "improve", text: "The pinned {{alters}} bar's pull tab now takes the same swipe as the bar handle — swipe up (or tap) to bring the bar back out; swiping down on the bar itself still tucks it away." },
      { type: "fix", text: "Glow (and every widget shadow) no longer gets clipped at the widget's edge." },
      { type: "feature", text: "Widget options: \"Border width\" now scales the borders INSIDE the widget (buttons, cards, dividers); the widget's own box is the new \"Element outline\" slider. Built-in styles updated to match." },
      { type: "fix", text: "The pinned {{alters}} bar can't get stranded any more — when it's tucked away and the quick actions are a bubble or floating bar (so there's no handle), a slim pull tab appears to bring it back." },
      { type: "fix", text: "Opening the app list from the top bar no longer hops you onto the widget board — it opens right over the home screen." },
      { type: "improve", text: "Undo/redo stay on screen the whole time you're editing the home screen or board — a small floating pair above the edit bar (hold either for the history list)." },
      { type: "improve", text: "Home screen's Display panel: the \"Back to classic\" button is now \"Reset to default…\" — it opens the same reset dialog as the ⚙ menu (the old button quietly turned the whole canvas off)." },
      { type: "fix", text: "Dragging right now works on the currently-{{fronting}} chips (and the set-{{front}} and check-in rows) too — they run their own gesture wiring and had been missed." },
      { type: "fix", text: "Home screen widgets no longer pick up a default border and extra padding from the app-wide display settings — the look is back to unchanged unless you style a widget yourself." },
      { type: "feature", text: "One {{fronting}} gesture grammar everywhere: on any {{fronting}} control, tap acts (your choice), hold opens the level rail, and dragging right opens that {{alter}}'s options menu. On the {{alters}} page, tap still opens the profile — drag right for the menu there too." },
      { type: "improve", text: "The status pill in an {{alter}}'s menu now steps them a level closer to {{front}} on tap by default; \"jump to the top level\" joins the choices in Settings → {{Fronting}} levels." },
      { type: "feature", text: "Widget drawer: press and hold a widget card, then drag — the drawer slips out of the way and the widget drops right where you let go. (Tapping Add still appends it below everything.)" },
      { type: "improve", text: "A brand-new widget board now starts as a creative space — a welcome note, the week and month planners, box breathing and a notebook page — instead of copying the home screen. (Existing boards are untouched.)" },
      { type: "feature", text: "Inner world map widget: opens showing the whole map by default, and \"Set view\" pins whatever's on screen as the widget's own default (\"Auto\" goes back to whole-map)." },
      { type: "fix", text: "Home screen widgets: the look controls all actually work now — corner radius, borders, background, gradient, blur, shadow and inner spacing were silently ignored by the classic cards." },
      { type: "improve", text: "Press-and-hold a home screen widget now opens the page's full edit mode (edit bar at the bottom); each widget's options sit behind its gear there. The options menu also no longer hides its last rows behind the bottom bar." },
      { type: "feature", text: "Manage groups, rebuilt: browse folders the same way as the {{alters}} page (tap in, breadcrumbs out), see what every group holds, reorder groups and their {{alters}} with arrows, rename in place, and Select many groups to move, recolour or delete together." },
      { type: "feature", text: "Groups remember their own {{alter}} arrangement — the order you set in Manage groups shows everywhere that group's members are listed." },
      { type: "fix", text: "Widget font styles now actually show up — buttons and inputs silently ignored italic and small caps before, which made the style chips look dead on button-heavy widgets." },
      { type: "feature", text: "Widget fonts: the full style set — bold, light, italic, underline, strikethrough, small caps, all caps — for both the body and header font." },
      { type: "feature", text: "Quick action buttons can use an uploaded image as their icon; the icon picker now says the recommended size." },
      { type: "feature", text: "Widget options: closing after making changes now asks — keep them, undo them all, or keep editing. Applies everywhere the menu appears." },
      { type: "fix", text: "A to-do scheduled or due for today now shows up in the Today widget right away." },
      { type: "improve", text: "{{Alters}} page: tapping a group folder opens it straight away — press and hold for its options." },
      { type: "fix", text: "\"Assign root\" (and every searchable picker) no longer gets cut off by the keyboard — the list flips above the field and fits the visible screen." },
      { type: "feature", text: "{{Alter}} and group profiles now have a Journal tab — that member's own journal entries, viewable and writable right from their profile (new entries are attributed to them, and everything still lives in Journals too)." },
      { type: "improve", text: "Journals can open pre-filtered to one author from a profile's \"Open in Journals\" button." },
      { type: "feature", text: "Widget options: every widget now has a \"Header font\" — its titles and headings can carry their own font, separate from the body. Custom uploaded fonts work for both." },
      { type: "feature", text: "Widget options: bold / italic / small-caps style chips under both fonts." },
      { type: "feature", text: "Widget options → Advanced: each side of a widget's border can have its own width, like the per-side spacing." },
      { type: "improve", text: "Widget style presets are easier to navigate: \"Widget styles\" and \"From your app themes\" now fold into labelled groups that say what each one does." },
      { type: "fix", text: "The Quick Plan button now actually appears on the quick-action buttons row when turned on." },
      { type: "feature", text: "Quick action buttons: reorder them, rename them, give each its own icon, and show icons only or labels only — Quick Check-In itself can be toggled off too (one button always stays)." },
      { type: "feature", text: "The saved quick-actions list (press & hold Quick Check-In) is now editable right inside the widget's own options." },
      { type: "feature", text: "Header widget: pick which of name / date / time show and in what order — the first becomes the big headline — and set a custom display name." },
      { type: "improve", text: "The header and the corner page buttons now share one line by default, like the classic top-of-page." },
      { type: "feature", text: "Any widget can now be added to a page more than once — handy for two copies with different options or looks." },
    ],
  },
  {
    date: "September 15, 2026",
    version: "0.230.1",
    changes: [
      { type: "improve", text: "Planner: closing a plan you've edited now asks — keep the changes, undo them all, or keep editing. No more silent edits on the way out." },
      { type: "improve", text: "\"Reset home screen…\" now lives right in the home screen's ⚙ menu (it offers to keep your arrangement on the widget board first, as before)." },
      { type: "feature", text: "New \"Recent changes\" page (sidebar → Tools): deletions, {{alter}} profile edits and layout rewrites are silently archived in separate buckets — open any entry to see what was there and restore it. A deleted {{alter}} comes back with their history and groups intact. A safety net for the whole {{system}}." },
      { type: "fix", text: "Home screen: cards sit at their natural heights now — the spacing finally reads like the classic dashboard, and expandable things (What's new, bulletin threads) grow in place instead of being cut off. Edit mode keeps the grid for arranging." },
      { type: "feature", text: "The corner buttons (widget board / guide / notifications) are their own home screen widget now, back on their classic row." },
      { type: "feature", text: "New \"Status banner\" widget — your latest status as a scrolling ticker, for the home screen or any board page." },
      { type: "feature", text: "Planner: press and hold a plan to start selecting — then cancel or delete everything you've selected at once (with a confirmation)." },
      { type: "improve", text: "Planner: the \"copy last week\" button is gone — it rewrote the week with no confirmation and no easy undo." },
      { type: "fix", text: "Planner: the plans list scrolls properly by touch again." },
      { type: "fix", text: "Pinned tasks now load on the home screen right away — no more visiting the Recurring tasks page first." },
      { type: "improve", text: "Home screen: the layout now mirrors the classic dashboard faithfully — your card order is kept, rows hug their content much closer, and existing screens re-seat themselves on next open." },
      { type: "feature", text: "Active symptoms, active activities and \"currently with\" are now ONE \"Active now\" card — toggle each category on or off in the card's options." },
      { type: "feature", text: "The {{system}} name & date heading is now its own home screen widget — move it, restyle it, or remove it like any other card." },
      { type: "improve", text: "The Quick Check-In card is back in its classic spot and configurable in edit mode — the Start Activity / Start Symptom / Quick Task / Quick Plan buttons are toggles in its options." },
      { type: "improve", text: "The home screen's bulletin board is now the refined board version — upcoming plans is its own card nearby instead of living inside the bulletin surface." },
      { type: "fix", text: "Pinned tasks: weekly tasks set to repeat \"7 days after completed\" now show their real done state instead of resetting with the calendar week (matching the board's Recurring-tasks widget)." },
      { type: "hotfix", text: "Hotfix: home screen spacing stayed loose after editing and saving — empty cards tuck away again after leaving edit mode." },
      { type: "fix", text: "Home screen: cards now size themselves to their content instead of leaving big empty stretches — existing screens tighten up on next open (cards you resized by hand keep their size)." },
      { type: "fix", text: "Home screen: the cards no longer pile up in one overlapping heap — the first canvas layout now seats every card in its own spot (existing screens fix themselves on next open)." },
    ],
  },
  {
    date: "September 14, 2026",
    version: "0.227.0",
    changes: [
      { type: "feature", text: "The grocery/list panel takes notes now: the ✎ button starts a note that saves as you type — one-tap timestamps, camera or photo attachments, and voice input where your device supports it. Notes can be \"available when locked\" like any list, and you can choose whether notes open to your last note or a fresh one." },
      { type: "feature", text: "The home screen now edits EXACTLY like the widget board — it's the same canvas: hold a card to drag it anywhere or drop it on Remove, hold an edge to resize, add anything from the widget drawer, style every card from its gear. Hold an empty spot or ⚙ → \"Edit home screen\" to start." },
      { type: "improve", text: "\"Reset to default\" for the home screen lives in Settings → Appearance → Layout, and still offers to keep your arrangement on the widget board first." },
      { type: "feature", text: "A widget board page can now BE your home screen: in the board's edit mode, tap the 🏠 by the page's name — the app opens there and the Home button lands there. Turn it off and the classic home screen is home again." },
      { type: "feature", text: "Edit your home screen in place: ⚙ menu → \"Edit home screen\" — drag cards to reorder, remove them, add any board widget, and open each card's options, where \"Classic\" sits beside the board's display modes, colours and styles." },
      { type: "improve", text: "Resetting the home screen to default now offers to keep your current arrangement as a widget board page first." },
      { type: "improve", text: "The header ⚙ menu is clearer: \"Edit home screen\" edits this home screen, \"Edit widget board\" opens the board's editor — opening the board for you first if you're not on it." },
      { type: "improve", text: "The widget board is standard now — no more experimental home screen toggle; the setup guide and the dashboard banner point at the board instead." },
      { type: "improve", text: "The new bottom bars fully replace the classic tab bar now (same pages, plus the swipe-up handle for quick actions and the pinned {{alters}} bar) — switchable back under Settings \u2192 Appearance \u2192 Layout." },
      { type: "fix", text: "The Home tab always returns to the classic home screen, even when you're on the widget board." },
      { type: "feature", text: "Classic dashboard cards can now be upgraded to their board widgets, one by one — tap \u2728 next to a card in Settings \u2192 Appearance \u2192 Layout \u2192 Dashboard to get its display modes, options and colours; \u21a9 brings the classic card back untouched." },
      { type: "improve", text: "Opening the widget board from the classic home now slides like paging between board pages instead of cutting hard." },
      { type: "feature", text: "The widget board is now one swipe away from the classic home screen — swipe left (or tap the grid button by Help) to slide onto your board, swipe right on its first page to come back. Same board, same layouts; \"Home opens on\" in Settings \u2192 Appearance \u2192 Layout picks which greets you." },
    ],
  },
  {
    date: "September 13, 2026",
    version: "0.222.0",
    changes: [
      { type: "feature", text: "The new UI's bars now work in the classic look: the quick action bar and the pinned {{alters}} bar are on by default, and the new top bar ({{system}} name, who's {{fronting}}, clock, search) can replace the classic header — all in the setup guide and Settings \u2192 Appearance \u2192 Layout." },
      { type: "feature", text: "The {{alter}} menu's header now carries a {{fronting}} status pill — tap to toggle {{front}}, hold for the level rail. What tapping does (toggle / step a level / open the picker) is configurable under Fronting levels." },
    ],
  },
  {
    date: "September 12, 2026",
    version: "0.221.12",
    changes: [
      { type: "feature", text: "Recurring tasks: the navigation path can now be a web link too — tapping the task opens it in your browser." },
      { type: "improve", text: "Quick Check-In: the \"Who's fronting?\" list is much taller (no more three-at-a-time keyhole) and gained the same sort toggle as the other member pickers." },
      { type: "feature", text: "Quick Check-In: the quick note now supports @mentions and -name signposts — and a signposted {{alter}} is added to the fronting selection automatically." },
      { type: "fix", text: "Check-In Log: the Company you logged in a check-in now shows on the entry (it was saved only as live \"with\" sessions before, so the log never showed it)." },
    ],
  },
  {
    date: "September 3, 2026",
    version: "0.221.11",
    changes: [
      { type: "fix", text: "On some Android keyboards, tapping the formatting toolbar's buttons did nothing and the link pickers closed the instant they opened — the toolbar now holds steady through the tap. (#304)" },
      { type: "improve", text: "The setup guide's Notifications & reminders step now includes the persistent status notifications (current fronters, active symptoms, activity timer) on Android." },
      { type: "hotfix", text: "Hotfix: dropped the quotes around vibe-coded on the first-run notice." },
    ],
  },
  {
    date: "September 2, 2026",
    version: "0.221.9",
    changes: [
      { type: "fix", text: "Removing several members from a group in a row no longer glitches — earlier removals could silently come back. (Adding was never affected.)" },
      { type: "fix", text: "Editing an older check-in no longer rewrites who's currently fronting — live fronting only changes if you actually change the entry's fronting list." },
      { type: "fix", text: "Fixed two ways a fronting status could silently vanish or lose its primary mark overnight: the \"add to front\" quick action could duplicate a session (and cleanup then ended the wrong one), and having the app open in two tabs could drop a just-saved switch." },
    ],
  },
  {
    date: "September 1, 2026",
    version: "0.221.8",
    changes: [
      { type: "fix", text: "Desktop: the \"overlapping records\" review that can appear when importing a backup was clipped inside the import popup and unreadable — it now opens full-screen." },
      { type: "fix", text: "Desktop: the top bar now runs the full width of the window, over the sidebar." },
      { type: "improve", text: "The Status widget shows the date on older status notes, not just the time." },
      { type: "improve", text: "Planner: picking an activity now fills in the plan's title with the activity's name." },
      { type: "feature", text: "Planner: when creating a plan you can light up several days of the week — it lands on each picked day, without making it a repeating series." },
    ],
  },
  {
    date: "August 29, 2026",
    version: "0.221.6",
    changes: [
      { type: "fix", text: "Importing a large backup (hundreds of images) on Android no longer blacks out the app and silently does nothing — the file is now streamed instead of loaded whole, exports write the same way, and the \"last import attempt\" panel records every stage so a failure is never silent again." },
      { type: "fix", text: "Fixed the Android crash-on-launch some users hit on the last two updates (reported on a Galaxy S24) — reproduced, root-caused and verified fixed." },
      { type: "hotfix", text: "Hotfix: rolled back an Android build optimization that may have caused crashes on some devices." },
      { type: "hotfix", text: "Hotfix: Android builds now shrink unused resources more aggressively (Play's optimized-shrinking recommendation)." },
      { type: "fix", text: "A running activity's block in the planner (the one growing toward the now line) responded to nothing if it wasn't started from a plan. Tapping it now opens the running-activity menu — edit its start time, pause, end & log, or discard." },
      { type: "fix", text: "Screen readers now announce a proper name for the language-setup popup, bulletin action menu and search palette." },
      { type: "fix", text: "Closing the keyboard with a journal text box still focused no longer leaves the formatting toolbar sitting on top of the bottom bar — it now parks neatly above it." },
      { type: "improve", text: "Setup-pack share codes are ~15% shorter. Codes from older versions still import fine." },
      { type: "improve", text: "The Notebook widget's editor now follows its display mode: Minimal is a bare page, Normal adds the formatting toolbar, Expanded is the full journal editor with mode tabs, undo and templates." },
      { type: "improve", text: "Planner: dragging a plan's bottom edge sideways into later days now stretches it across midnight, same as creating one." },
      { type: "improve", text: "The feature tour caught up with everything recent: multi-select editing, the bottom-bar swap, the journal editor's full toolbar (mentions, clear formatting, image sizing, in-app links), hashtag tags, multi-day plans and pull-to-refresh — and it no longer describes the removed Flow layout." },
      { type: "feature", text: "Pull down at the top of any page — or the home screen — to refresh everything." },
      { type: "hotfix", text: "Hotfix: Friends registrations are now rate-limited per network." },
      { type: "improve", text: "Friends security audit: unfriending or deleting your account now removes every trace of the shared data from the relay, request spam is capped, and all inputs are bounded. The relay still never sees member lists unencrypted." },
      { type: "fix", text: "\"Delete all local data\" now tells every open tab about the wipe — a second tab can no longer silently bring the deleted data back." },
      { type: "fix", text: "Major data-safety fix: with the app open in two tabs or windows at once, whichever one saved last could silently undo everything the other had written. Tabs now sync live, and even a worst-case clash keeps a rescue copy instead of losing anything." },
      { type: "fix", text: "Editing sleep records, tasks, reminder settings and diary-card sections can no longer be silently reset by a background refresh mid-edit." },
      { type: "improve", text: "Turning on the experimental home screen now starts you with a friendlier setup: a first page shaped like the classic dashboard, and a blank second page to build on." },
      { type: "improve", text: "Text widgets now use the full formatting editor — colours, fonts, images and in-app link buttons all work, same as journals and bios." },
      { type: "feature", text: "New toggle in Display options → Quick actions: swap the bottom bars, so the quick-action keys stay fixed at the bottom and the page tabs fold behind the handle instead. Default arrangement is unchanged." },
      { type: "improve", text: "@ mentions typed in a journal entry's body now send mention notifications too — editing an entry only notifies newly-added mentions, and private (encrypted) entries are never scanned." },
      { type: "improve", text: "The clear-formatting eraser now lives on the toolbar's main row and actually works mid-typing: press it and keep writing in plain text (what you already wrote stays styled), or select text first to strip its formatting." },
      { type: "feature", text: "New @ button in the formatting toolbar: opens a small composer where @ mentions, -signposts and ~commands all autocomplete, then inserts the result into your text — for editors (like journals) that don't support them inline." },
      { type: "fix", text: "The link pickers no longer get covered by the formatting toolbar, and the page now scrolls clear of the toolbar while it's docked above the keyboard." },
      { type: "fix", text: "The empty rectangle some devices showed at the top of the navigation menu (covering the header and first section) can no longer appear — top spacing is now capped at real status-bar size." },
      { type: "improve", text: "Bug reports now auto-include screen inset values, so layout glitches like that one are easier to pin down." },
      { type: "improve", text: "Android: the app package is now optimized and shrunk (Google Play's app-optimization requirement) — smaller install, better memory usage." },
      { type: "improve", text: "Onboarding: the Privacy & Data Notice now says up front that OS is \"vibe-coded\" and in active alpha." },
      { type: "improve", text: "The journal editor is now the exact same editor {{alter}} bios use — same modes, undo, templates, import and preview. One editor everywhere, so a fix in one place fixes them all." },
      { type: "fix", text: "Holding a bulletin no longer opens the widget options on top of the bulletin's own menu." },
      { type: "fix", text: "Logged sleep can no longer show up as an unresolved plan in the Today widget." },
      { type: "fix", text: "The \"link to a page in the app\" picker in the formatting toolbar no longer closes itself the moment it opens." },
      { type: "improve", text: "Inserting an image from the formatting toolbar now shows a preview first, with a size picker (small / medium / large / full)." },
      { type: "improve", text: "The formatting toolbar in {{system}} chat and bulletin posts now docks just above the on-screen keyboard." },
      { type: "fix", text: "The mention / sign-as-author menu in comments now opens directly under the text box instead of way below it." },
      { type: "fix", text: "Untitled journals written from the home-screen widget now save exactly like untitled entries from the Journals page, and stray \"&nbsp;\" no longer shows at the end." },
      { type: "feature", text: "Type a hashtag in a journal entry (like #dream) and it becomes a tag automatically — works from the Journals page and the home-screen widget." },
      { type: "improve", text: "The set-{{front}} popup now remembers your last sort and view choice instead of reopening alphabetical in list mode." },
    ],
  },
  {
    date: "August 27, 2026",
    version: "0.216.3",
    changes: [
      { type: "feature", text: "Edit several widgets at once: hold a widget and let go (without dragging) to start selecting, tap more to add them, then give the lot a style or open \"Edit all\" and every change lands on all of them. Holding and dragging still moves a widget." },
      { type: "improve", text: "Today's plans are properly interactive: the box shows whether each one is done (tap it to tick or untick), and tapping the row opens the same plan popup the planner uses — outcome buttons and all — instead of sending you to the activity tracker." },
      { type: "improve", text: "Every \"open this plan\" link now goes to the Planner, which opens that plan's details directly." },
      { type: "fix", text: "If the app ever opens to an empty {{system}} while your data is still on the device, it now offers to restore it instead of showing you a blank app. Restoring only re-points the app — nothing is deleted." },
      { type: "fix", text: "A hidden profile header no longer looks like deleted data: editing an {{alter}} whose header is off now says so and offers a one-tap \"Show it\". The avatar, name, pronouns and role were never gone." },
      { type: "improve", text: "In the planner, holding and dragging out a new plan can now run past midnight — keep dragging sideways and the block stretches across every day it covers as you go." },
      { type: "fix", text: "Clearing a description or bio now sticks. Edits in an {{alter}} profile, the {{alter}} editor and {{System}} settings could be silently undone by a background refresh — deleting a template looked impossible because the old text came back and saved itself again." },
    ],
  },
  {
    date: "August 20, 2026",
    version: "0.214.3",
    changes: [
      { type: "improve", text: "Quick Check-In's \"who's {{fronting}}\" list now uses the same hold-and-slide level rail as everywhere else, instead of the old swipe gestures — and the level you pick is saved with the {{switch}}." },
      { type: "fix", text: "PluralSpace/OpenPlural exports that contain more than one {{system}} now show all of them and let you choose — the app was importing whichever one happened to come first, which is also why avatars and banners seemed to go missing." },
      { type: "improve", text: "OpenPlural import can now replace your {{system}} name, avatar and banner instead of only filling in blanks (tick the option under \"{{System}} profile\")." },
      { type: "fix", text: "Backups can no longer be exported with your images silently missing — if the app can't read your stored pictures it now says so instead of writing an image-less file behind a success message." },
      { type: "improve", text: "Export now tells you how many images went into the file, and \"Last import attempt\" reports images in the file and how many were restored — so a picture problem shows which side it's on." },
      { type: "feature", text: "Setup packs can carry your images now — tick \"Include images\" and the pack downloads as a .zip with your wallpaper and custom icons inside. You see thumbnails of exactly which pictures go, and importing a .zip puts them back on the other device." },
      { type: "fix", text: "Packs no longer pass along image paths that only work on the sending device — they either travel properly in a .zip or are counted as left out." },
      { type: "fix", text: "Imported layouts keep their proportions: a board built on a fine grid no longer lands squashed and overlapping on a coarser one — widgets are scaled to your grid instead." },
      { type: "improve", text: "Importing a pack now says up front how many images (wallpaper, custom icons) couldn't travel with it, so a themed board doesn't arrive with surprise gaps." },
      { type: "feature", text: "Importing a setup pack now lists every setting it would change — font, text size, corner radius, colours, bars — with its value, and you tick which groups to take. \"Try it\" applies the pack with a Keep / Put it back bar, and your previous setup is always saved first either way." },
      { type: "improve", text: "Sharing a pack now copies a short message explaining what it is and how to use it, with the code at the end — pasting the whole thing still imports fine." },
      { type: "fix", text: "A stray two-finger pinch can no longer shrink the whole app into the corner of the screen (easiest to trigger in System Chat, and it stuck around as you moved between pages). Pinching to zoom IN still works." },
      { type: "fix", text: "Fixed the app bleeding up into the notification bar on Android (from the previous update). Bottom controls still keep clear of the back/home/recents buttons." },
      { type: "fix", text: "Android: your phone's back/home/recents buttons no longer sit on top of the app's bottom bar and buttons — every bottom control now keeps clear of them." },
      { type: "improve", text: "The planner's details popup can resolve a plan directly — Done, Partly, Skipped, Cancelled or Reschedule — instead of only offering \"Start now\"." },
      { type: "improve", text: "The guide's welcome page now waits for the medical-disclaimer tick before it can be skipped or closed — the box unlocks Skip, Next and the close button. If you already acknowledged it, nothing is locked." },
      { type: "feature", text: "Tapping something in the planner now opens a readable details view — what it is, when, how long, who, notes — with Edit one tap away instead of dropping you straight into the editor." },
      { type: "feature", text: "Plans can be linked to a to-do: type the to-do's name and it's offered right there, or pick one from the list. Finishing the plan ticks the to-do off." },
      { type: "fix", text: "Resolving a plan that had no set time no longer moves it to the moment you resolved it — it stays on its day. Resolved plans are also findable again under a \"Resolved\" tab in the planner's Plans list, which now shows untimed plans too." },
      { type: "fix", text: "A plan made with the day's + button shows under \"Planned\" in the Today widget instead of only appearing as its linked to-do under \"Due today\"." },
      { type: "improve", text: "Sharing a layout includes its appearance by default now — untick \"Include widget appearance\" only when you want a bare layout. No more styled boards arriving plain because the tick was missed." },
      { type: "fix", text: "On the app, pack files save straight into Downloads/Oceans Symphony instead of only offering the share sheet. App-shortcut tiles in shared layouts keep which app they point to." },
      { type: "feature", text: "Setup packs share as a compact one-line code now — copy it, paste it in any chat, and the other person pastes it into Import. Files are still there as the backup option." },
      { type: "fix", text: "Sharing a layout with appearance now bundles the saved styles its widgets use, so the frost/borders/fonts actually arrive instead of pointing at a style that stayed home." },
      { type: "fix", text: "Setup packs now carry your fonts (body, headings and the theme font — names only, not files). The pack summary also says plainly whether widget appearance is included, so it's clear when \"Include widget appearance\" wasn't ticked on export." },
      { type: "fix", text: "Setup packs now carry a themed board properly: the app colour theme rides the UI-theme type, the home screen's background colours and board style travel with appearance, and widgets styled with a saved style keep that style on import. (Background images still can't travel — they're local files.)" },
      { type: "improve", text: "Importing a styled layout pack now asks whether to take the pack's widget appearance or keep your own styling — so you can mix one pack's arrangement with another pack's theme." },
      { type: "fix", text: "Deleting a home page deletes its widgets with it instead of dumping them onto the next page — the toast's Undo restores everything if it was a slip." },
      { type: "improve", text: "Importing a layout onto your current page keeps the imported arrangement intact — gaps and all — and just slides the whole set in below your widgets. The Flow/Free toggle is gone: every home page is the free grid now." },
      { type: "fix", text: "Adding an imported layout to a page with widgets on it now slots each widget into the next empty space — they were still piling on top of each other." },
      { type: "fix", text: "The Add widgets menu no longer has its bottom rows hidden behind the edit bar." },
      { type: "fix", text: "Adding an imported layout to your current page places its widgets below what's already there, instead of piling them on top of each other." },
      { type: "fix", text: "The \"Continue setup\" banner sits above the bottom bar and quick-actions bar instead of covering them." },
      { type: "improve", text: "An active activity started in a different {{system}} is labelled with that {{system}}'s name wherever it shows, instead of blending in everywhere." },
      { type: "improve", text: "Layout exports only include widget colours/fonts/borders when you tick \"Include widget appearance\". Importing a layout now asks where it lands: new page, added to your current page, or replacing it." },
      { type: "improve", text: "Tap your {{system}}'s name in the top bar — or the app icon at the top of the sidebar — to switch {{systems}}, open a side {{system}}, or create a new one." },
      { type: "feature", text: "Active plans can be PAUSED — step away without marking them done. The time so far is saved on the plan and counts toward the total when it finally resolves." },
      { type: "fix", text: "Choosing an outcome (like Partly) for a plan that's still running now also ends the running session — it used to stay active." },
      { type: "feature", text: "Active activities draw on the planner: solid from their start to the now line, and a started plan keeps its remaining scheduled time dashed ahead of the line. Running past the scheduled end just keeps the block growing until you end it." },
      { type: "feature", text: "Optional check-in when a started plan runs past its scheduled end — a reminder asks whether to wrap it up or keep going (Settings → Reminders)." },
      { type: "improve", text: "Sharing a setup pack is granular now: pick which pages ride along (just your current page by default), untick individual widgets on a page, and choose exactly which saved styles to include." },
      { type: "fix", text: "Setup packs: Download actually saves the file now (it silently did nothing in the app), and when the clipboard can't be read, Import offers a box to paste the pack into." },
      { type: "fix", text: "The edit history no longer fills with phantom \"Widgets & layout\" entries just from opening a widget's options — only your own changes are recorded." },
      { type: "fix", text: "Undo now reverses a whole slider drag in one step instead of walking back through every value it passed." },
      { type: "improve", text: "New home screens and pages start in Free layout (existing pages keep whatever they use)." },
      { type: "fix", text: "The edit bar's Quick actions / Pinned bar chips are bigger and spaced off the row below, so taps stop landing on Close gaps." },
      { type: "feature", text: "Undo and redo buttons in the edit menus' headers — tap to step, hold either for a Photoshop-style history list and jump to any earlier state." },
      { type: "improve", text: "{{Alter}} picker dropdowns gained a tree-view toggle that lists {{alters}} under their groups and subsystems." },
      { type: "improve", text: "Setup packs live in the Presets section now too: share or import from there, and packs you saved on import are listed with Apply, Download and Delete." },
      { type: "fix", text: "Applying a setup pack's UI theme no longer knocks the app back to the classic interface." },
      { type: "fix", text: "Colour swatches in Display options showed their labels twice; now once, untruncated." },
      { type: "fix", text: "While editing the home screen, options menus no longer have their bottom rows hidden behind the edit bar — every bottom sheet now keeps clear of it." },
      { type: "fix", text: "Colour pickers no longer wiggle to stale colours right after you lift your finger." },
      { type: "fix", text: "The pinned {{alters}} bar got its chevron toggle back on the bottom handle, so it can be swiped open again. Swiping down on either open bar — pinned {{alters}} or quick actions — now tucks it away." },
      { type: "fix", text: "Home-screen edit mode: the Quick actions chip opens that bar's own options, previewed bars stack cleanly above the edit bar instead of overlapping, and opening one options menu closes the others." },
      { type: "improve", text: "Setup packs: \"Review what's included\" now lists the pack's contents in plain language, the way the app names them — the raw code stays viewable below it. The sheet also no longer hides behind the edit bar." },
      { type: "improve", text: "Editing the home screen tucks the quick-actions and pinned {{alters}} bars away — the edit bar's eye previews them, and each has its own options chip there. The cog on the pinned bar itself is gone (its options live in Display options and its config sheet)." },
      { type: "fix", text: "The widget edit buttons sit inside the widget now, so they can't get clipped at the screen edges." },
      { type: "feature", text: "Editing the home screen now has its own bottom bar — Widgets, Close gaps, Display options, Save (with save/share/import), and Exit (asking save or discard). The corner buttons are gone, and edit sheets no longer cover the bar." },
      { type: "feature", text: "Setup packs: share or import home layouts, widget styles and UI themes as a file — pick which parts to include, review the exact contents first, and save imports as presets. Personal data is stripped automatically, always." },
      { type: "improve", text: "Per-{{front}}-level display styles now live inside the {{Fronting}}-levels section (Settings, guide, and the pinned bar's panel) — one editor, no duplicates." },
      { type: "fix", text: "Symptom widget rows follow the widget's background now, and dragging inside a colour picker no longer stutters." },
      { type: "improve", text: "Per-{{front}}-level display styles (shape, size, ring) now reach the {{alters}} page list too, not just the pinned bar." },
      { type: "feature", text: "{{Alter}} lists can show each {{alter}}'s profile header image as their card background — the image toggle in the {{alters}} page toolbar." },
      { type: "feature", text: "{{Front}}-level rail: while holding and picking a level, slide sideways to make that {{alter}} the sole one — clearing just that level, or everyone else (direction and behaviour configurable under {{Fronting}} levels, in Settings and the setup guide)." },
      { type: "improve", text: "The pinned {{alters}} bar's fold chevrons are gone — its visibility lives in Display options and the bar's own gear; swiping the bar down still tucks it away." },
      { type: "fix", text: "The toolbar's list buttons make real bulleted/numbered lists again — the bullets were invisible, so lists looked like plain indents." },
      { type: "improve", text: "A widget's Horizontal alignment now truly mirrors the layout: pick Right and left-hugging buttons/inputs swap sides — for left-handed use or RTL languages." },
      { type: "improve", text: "Colour swatches in the edit menus carry small labels, and the background gradient sits behind a clear on/off toggle — no more mystery swatches." },
      { type: "feature", text: "The formatting toolbar is compact now: one slim row of sections (styling, colour & font, headings, lists, alignment, links, fun) that expand one at a time — and the image/asset buttons sit in the same row. On touch devices it docks above the keyboard everywhere it appears." },
      { type: "improve", text: "Widget backgrounds reach the inner panels too — the notebook's editor and other built-in surfaces follow the widget's background colour instead of ignoring it." },
      { type: "improve", text: "Widget options gained an Advanced section: top/bottom/left/right spacing per side, alongside the scoped custom-CSS box." },
      { type: "fix", text: "Importing a backup on a fresh install brings your widget home screen with it — the new device's starter board used to silently win over the imported one. Real differences in settings now show in the import review." },
      { type: "improve", text: "Importing a file that references images but carries none now says so — with how to export them from the source device — instead of silently restoring without them." },
      { type: "feature", text: "The planner's Plans tab is now its own view, built for the new UI: repeating plans collapse to one row (cadence + next time + how many ahead), and a series can be edited for this-and-future occurrences \u2014 time shifts keep each occurrence on its own day." },
      { type: "improve", text: "Uncategorized plans get a filter and a \"no category\" badge in the Plans tab, so the mystery bucket in the plan tracker finally has names." },
      { type: "feature", text: "New \"Plan tracker\" widget — the plan-completion tracker on your home screen. (The Planned list already lives in the \"Plans\" and \"Coming up\" widgets.)" },
      { type: "fix", text: "Pinch-zooming one planner widget resizes only that widget now — it used to change every planner surface, including the Day view and the planner page." },
      { type: "improve", text: "Active-now shows each symptom's current severity (\u201cFog \u00b7 4\u201d) in the popup and the Active widget." },
      { type: "feature", text: "The Planner gained the Activity tracker's Planned list and plan-completion tracker — the new checklist button in its header; tapping a plan opens the planner's edit sheet." },
      { type: "fix", text: "Active-now popup: tapping inside the severity/end menu no longer dismisses everything with nothing happening — the tap lands." },
      { type: "improve", text: "Settings \u2192 Reminders: a \"Check scheduled alerts\" diagnostic reads what the OS actually has queued (plus permission, exact-alarm and channel state) — for hunting down reminders that never fired." },
      { type: "improve", text: "Starting a symptom session shows an Undo on the toast — an accidental tap on the little + no longer leaves a mystery \"active\" symptom (undoing removes the accidental session entirely)." },
      { type: "fix", text: "Bottom bar taps could get eaten — opening the quick-actions row instead of navigating, or needing several tries. Two invisible tap-blockers fixed; the app also now self-heals if a closed popup leaves the screen unresponsive." },
      { type: "improve", text: "Active-now overhaul: everything started by ~command shows up instantly (no more waiting or reloading), every row shows how long it's been running, the Active widget lists active company with an End button, and tapping a running activity can no longer open the wrong one's menu." },
      { type: "fix", text: "Active symptoms show their name in the Active-now popup (they rendered blank), and tapping one opens the adjust/end menu instead of jumping to another page." },
      { type: "feature", text: "Two inner-world widgets: a live map widget (pick a map, optionally one layer, pan and pinch right on the home screen) and a places list that jumps to any location." },
      { type: "improve", text: "Notebook widget: the formatting toolbar docks above the keyboard while you're writing instead of crowding the widget." },
      { type: "fix", text: "Active company (~company:name:active) now shows in the Active-now popup as \"with \u2026\", with a stop button to end it; the row opens their contact page." },
    ],
  },
  {
    date: "August 19, 2026",
    version: "0.200.4",
    changes: [
      { type: "improve", text: "A mistyped ~command now blocks the save with a message saying what to fix (\"No activity called \u2026\"), instead of quietly sending it as plain text. A plain ~ in prose is left alone." },
      { type: "improve", text: "~activity times work without the start keyword too: ~activity:sing:1630:30m or :1630:1730 — a 4-digit military time reads as the start." },
      { type: "hotfix", text: "Hotfix: reworded the v0.180.0 backup note — it read scarier than it was (it's about your phone's own Google backup, not data going anywhere public)." },
      { type: "feature", text: "~activity can take explicit times: ~activity:work:start:0500:active (military time), start:yesterday:0500:0700 for a range, or date[02/25/2026] for any day. A future start saves as a plan." },
      { type: "improve", text: "Free text in ~commands now uses square brackets — ~activity:eating:note[having cereal]:15m. A closed ] lets you keep writing after the command; leaving it open means the rest of the line is the note." },
      { type: "feature", text: "New ~journal command: ~journal:folder:title[…]:body[…] writes a journal entry inline from any text box." },
      { type: "fix", text: "Notes added with ~activity are readable now — the logged line shows the note text instead of a bare \ud83d\udcdd icon, and an apostrophe inside a quoted note no longer cuts it short." },
      { type: "improve", text: "Check-In Log: activity pills are colour-coded by their activity colour and show the note." },
      { type: "feature", text: "~activity commands take optional extras in any order: a duration that ends now (~activity:reading:45m), note=… (quotes let it contain colons), and urgent — the autocomplete offers them after the name." },
      { type: "hotfix", text: "Hotfix: the pinned {{alters}} bar no longer overlaps the open quick-actions card." },
      { type: "feature", text: "Every bar — top, bottom, quick actions, sidebar, pinned {{alters}} bar, active bubble — now takes the same styling the widgets get: colours, gradients, borders, shadows, text, spacing. All in Display options, per bar." },
      { type: "feature", text: "The quick actions row and the pinned {{alters}} bar can each be a floating card or sit inside the top/bottom bar — your choice, in Display options." },
      { type: "improve", text: "Planner: a \"{{Fronting}} lane strength\" slider (page Display menu and widget config) fades or strengthens the {{fronting}} lanes." },
      { type: "improve", text: "The fold handles above the bars are slimmer." },
      { type: "fix", text: "The sidebar's per-bar style settings actually apply now — they were silently ignored." },
      { type: "fix", text: "Planner: {{fronting}} lanes draw under activity blocks now, not over them." },
      { type: "fix", text: "App shortcut and quick-link labels no longer break words in half (\"Chec / k-In\u2026\")." },
      { type: "improve", text: "Week and Day planner widgets: the \"Show who was {{fronting}}\" and check-in overlay toggles in the widget config now actually control the widget \u2014 each widget can differ from the planner page." },
      { type: "improve", text: "The Day view widget gained its own config: overlays, row height and clock format." },
      { type: "feature", text: "Notebook widget: a \"Formatting & images\" option swaps in the journal's full editor \u2014 headings, colours, image uploads and asset inserts, right on the home screen." },
      { type: "improve", text: "The quick actions row now floats as its own card, visually separate from the top/bottom bars — same treatment as the pinned {{alters}} bar. When both share an edge they stack neatly." },
      { type: "fix", text: "No more stray chevron floating above the pinned {{alters}} bar when the quick actions bar sits on the other edge." },
      { type: "fix", text: "Dragging inside a colour picker no longer swipes the home screen to the next page." },
      { type: "improve", text: "The home screen's cog menu now has a \"Setup guide\" entry alongside What's new — it opens straight to the setup checklist." },
      { type: "fix", text: "The Plans widget matches the classic Coming Up card: recurring and older plans show again, urgent plans keep their \u26a1 pin, and each row shows how soon it starts." },
      { type: "improve", text: "The setup guide's reminders step can now turn on push reminders too, so notification setup happens in one place during onboarding." },
    ],
  },
  {
    date: "August 18, 2026",
    version: "0.197.5",
    changes: [
      { type: "fix", text: "Dragging a widget no longer shoots it to the top of the screen — grabbing one near the top edge used to start auto-scrolling by itself and threw the position off." },
      { type: "fix", text: "The page behind Display options / Home screen settings / widget options scrolls and taps normally while the sheet is open — it was silently frozen." },
      { type: "improve", text: "Planner: tap a {{fronting}} lane to see who it is — {{alter}}, times, and shortcuts to their profile and {{front}} history." },
      { type: "fix", text: "Moving a widget past the screen edge works now — the page keeps scrolling and the widget travels with it instead of getting stuck." },
      { type: "improve", text: "New widgets land in the next empty space on the board instead of pushing your arrangement around." },
      { type: "improve", text: "Planner: the {{fronting}} overlay now shows real {{front}} history — one thin lane per {{alter}}, sessions as solid bars on the time scale, like the Timeline." },
      { type: "fix", text: "Mention and ~command menus no longer get clipped inside widgets or sheets — they float above everything, wherever you type." },
      { type: "improve", text: "Widget options: \u201cMove & resize widgets\u201d is the first thing in the sheet." },
      { type: "fix", text: "Moving widgets in free layout is precise now: drops were landing at the wrong height on finer grids, and a dashed outline now shows exactly where the widget will land while you drag." },
      { type: "feature", text: "@mentions and ~quick-log commands work in the new UI's text boxes too — the status widget, the quick note, plan notes and the notebook, just like the classic composer." },
      { type: "feature", text: "Each {{front}} level can style its chip on the pinned bar — its own shape, size and ring thickness (Widget config → Per-level styling)." },
      { type: "improve", text: "Widget options: Content size sits first under UI & text; the Display-mode row is hidden on widgets it does nothing for; new home screens start on the finest grid." },
      { type: "improve", text: "Pinned {{alters}} bar can dock to any edge — top, bottom, left or right. On the sides it's a vertical strip with a chevron tab to fold it; its handle only ever lives on the edge the bar is on (no more phantom toggle on the top bar)." },
      { type: "fix", text: "Removed the left/right edge setting for the floating quick-actions bar and bubble — they're placed by dragging, so the setting did nothing." },
      { type: "fix", text: "Top-docked options sheets stay below the phone's status bar (the close button was stuck under it), and the resize bar can't get squashed away by a long sheet any more." },
      { type: "feature", text: "Pinned {{alters}} icons can be real shapes — circle, squircle, square, diamond, hexagon, star, heart, trapezoid — and a {{fronting}} {{alter}} can take a different shape (Widget config → Icon shape / When {{fronting}})." },
      { type: "improve", text: "Built-in themes now come as separate Light and Dark presets, so picking a mode is just picking the preset." },
      { type: "fix", text: "Pinned bar config: the pin list scrolls instead of growing forever; Display is now two ticks (Avatars / Names — at least one stays on); name size follows the bar's Text size; bar height and icon size use the standard set-then-slide rows; and the full pinned config is also reachable from Display options → Alter bar." },
      { type: "feature", text: "Undo for looks: applying any preset or widget style first saves your current look — tap Undo on the toast, or open Presets → \u201cUndo — recent looks\u201d to step back through the last ten." },
      { type: "improve", text: "Presets: link any saved preset to an {{alter}} right from its row (chips show who's linked; applies when they {{front}}, same as the classic UI). And every font picker — body, headers, bars, widgets — now has the upload button, so custom fonts are always one tap away." },
      { type: "improve", text: "Options sheets are standardized: no more Peek mode — every sheet (Display options, Home screen settings, widget options) is always drag-resizable from its grab bar, has the same close chevron, and never dims the page behind it." },
      { type: "improve", text: "Display options polish: preset list scrolls instead of growing endlessly, wave colour is picked from swatches, arrangement rows use proper move buttons, the grid control is just a width (4/6/8 across), and the leftover explainer paragraphs are gone." },
      { type: "hotfix", text: "Hotfix: the Home screen settings sheet's peek panel is drag-resizable too." },
      { type: "hotfix", text: "Hotfix: dropped the \u201cdrag to resize\u201d label under the peek grab bar." },
      { type: "fix", text: "Peek panels (widget options and Display options) really resize now: drag the grab bar up or down — it no longer fights the sheet's swipe-to-close." },
      { type: "hotfix", text: "Hotfix: the icon picker showed two close buttons." },
      { type: "feature", text: "Change the icons used for things: bottom-bar pages and quick-action keys (Display options → Bar sizes & layout → the icon button on each row) and app-shortcut widgets (Widget options → Icon) can use any of 1,700+ icons — searchable — or an image from your assets." },
      { type: "hotfix", text: "Hotfix: the app's own logo and icons are no longer listed in Image assets." },
      { type: "improve", text: "Image assets now really show everything: pictures in use on records (imported or URL avatars, {{system}} picture, group & contact pictures) and the app's own built-in images (\u201cApp\u201d folder) appear alongside stored images — filed under the {{alter}} or section they belong to — and can be reused or copied into your library." },
      { type: "improve", text: "Image assets: auto-organisation is now granular and yours to shape — every kind of upload has a default folder (incl. {{system}} profile, contacts, inner world, bio blocks, music), an {{alter}}'s avatar / banner / background uploads file into its own 👤 folder (optionally split by kind), and the new sliders button lets you rename any auto folder or switch per-{{alter}} filing off. Your own folders always win." },
      { type: "feature", text: "Any picture slot can use a whole asset folder: in the image picker choose a folder, then \u201cUse this whole folder\u201d — random or next on each app open, hourly, daily, one per weekday, or whoever is {{fronting}} (their image in that folder). Works for {{alter}} avatars, the wallpaper, the apps icon, the {{system}} picture and the pinned-bar avatars." },
      { type: "improve", text: "Home grid density: Home screen settings → Grid cycles Coarse / 5 across / Medium / Fine — finer size steps when resizing; existing widgets are rescaled so the layout keeps its shape." },
      { type: "improve", text: "Tapping a running activity (Active widget or the Active-now list) opens its end/edit menu right there instead of sending you to the tracker." },
      { type: "feature", text: "\u201cActive now\u201d: see running activities, symptom episodes and sleep at a glance — a top-bar item that appears only while something's active, an \u201cActive\u201d quick-action key with a count badge, and an optional floating bubble (Display options → Quick action bar → Active-now bubble: off / when something is active / always). Tap any to open the list." },
      { type: "improve", text: "Today widget: tap \u201c+ Add\u201d (or the empty widget) to add something for today — a new task, or pick one from your to-do list and it's due today." },
      { type: "feature", text: "Quick action bar can sit behind the TOP bar instead of the bottom one (Display options → Quick action bar → Edge)." },
      { type: "fix", text: "Sliders and checkboxes everywhere use your highlight colour (they were browser-default blue); Content size got the same set-then-slide row and Reset as the other sizes." },
      { type: "fix", text: "{{Alter}} rows: a long role no longer pushes the name off the card." },
      { type: "fix", text: "Many inline tints and borders across the app were silently invisible (they pointed at colour names the theme never defined) — defined now, so cards, chips and dividers show their intended colours." },
      { type: "hotfix", text: "Hotfix: the pinned {{alters}} bubble now runs on the same drag/dock engine as the quick-actions bubble." },
      { type: "feature", text: "Pinned {{alters}} bar can be a bubble: Widget config → Placement → Bubble. Tap to open, hold and drag it to any screen edge (it snaps and remembers); on the left or right it opens as a column." },
      { type: "feature", text: "Pinned {{alters}} bar → Widget config: manage pins and their order, choose avatar + name / avatars only / names only, name vs alias, how a {{fronting}} {{alter}} stands out (bigger · squarer · thick ring · no change, with a size slider), a bar-only avatar per {{alter}} (saved in that {{alter}}'s asset folder), and {{front}} levels right there." },
      { type: "improve", text: "Widget options: \u201cWidget settings\u201d is now \u201cWidget config\u201d; bar height and icon size moved into UI & text; alignment reads Alignment → Horizontal / Vertical; section icons fixed; Peek panel height is draggable." },
      { type: "fix", text: "Pinned {{alters}} bar: vertical alignment now really moves everyone when a {{fronting}} {{alter}}'s icon is bigger; the bottom handle's halves are symmetrical and can be swapped (Display options → Quick action bar → Handle halves)." },
      { type: "fix", text: "Ampersand import: a member's age now arrives (as an Age custom field)." },
      { type: "improve", text: "Options sheets (widget, bar, display, home) drop their explainer lines under the title — more room for the actual controls." },
      { type: "improve", text: "Pinned {{alters}} bar: back to a floating card above the bottom bar (visually separate, no taller bottom section) — still on every page." },
      { type: "improve", text: "The pinned {{alters}} bar now shows on every page when it's switched on — it lives in the bottom bar like the quick actions (same handle, same swipe-down to hide, same options gear)." },
      { type: "feature", text: "Import from Ampersand's new JSON export (0.3+) — same auto-detect as the .ampar archive, from Settings or first-run setup. Each Ampersand {{system}} becomes its own {{system}}; @mentions in messages and notes show names." },
      { type: "fix", text: "Widget options: the Gradient pickers now show the gradient a style is actually drawing (start, end, angle) instead of default colours and \u201cpick both\u201d." },
      { type: "fix", text: "Colour pickers match the widget: a swatch now shows its colour at its opacity (over a checkerboard), and the swatches re-read the widget's real colours whenever its look changes instead of only when the sheet opened." },
      { type: "fix", text: "Display options: Body style (italic, underline…) no longer bleeds into headings — headings follow only their own Header style toggles." },
      { type: "improve", text: "The separate \u201cAccent\u201d colour is gone — it's merged with the Highlight (and follows Primary when no highlight is set). It only ever tinted a few hover states." },
      { type: "fix", text: "Add widget → Options: picking a built-in style (Glass, Toybox, Old forum…) now previews it — only your saved styles used to show a change." },
      { type: "fix", text: "Pinned {{alters}} bar options: the colour swatches now show the bar's real colours; \u201cDown\u201d (top / centre / bottom) actually moves the icons once a bar height is set; the bar's default background renders again instead of going see-through." },
      { type: "improve", text: "Widget options: \u201cLayout & size\u201d is folded into \u201cUI & text\u201d — one standard section for alignment, size, type and shape." },
      { type: "feature", text: "Daily tasks can be due on only some weekdays — edit a task → \u201cOn which days\u201d. On its off days it's simply not listed and doesn't count." },
      { type: "fix", text: "Pinned {{alters}} bar: it no longer grows past the screen edge (that was why the chips got cut off and wouldn't scroll sideways), and swiping down on it now hides it reliably." },
      { type: "feature", text: "Recurring tasks: each task can now say when it comes round again — weekly tasks reset on a weekday you pick, or a full period after you last completed it (7 days / 30 days / 24 hours). Edit a task → Resets." },
      { type: "improve", text: "Recurring tasks widget: show daily, weekly and monthly sets together in one widget (widget options → Which sets), each with its own count." },
      { type: "fix", text: "Recurring tasks widget: the count link opened a missing page; it now opens Tasks. And on the Tasks edit view, the bottom Add Task button opens its form right there instead of at the top." },
      { type: "improve", text: "Presets are ONE list now — built-in themes, your saved presets and widget looks together, with a search box and just two tabs: Style, and Layout & size. Saving lets you tick exactly which parts to capture (colours, widget look, size, layout)." },
      { type: "hotfix", text: "Hotfix: the pinned {{alters}} handle's label showed a raw placeholder." },
      { type: "improve", text: "Home: scrolling past the bottom (or top) of the planner, symptoms, diary and notebook widgets now carries on scrolling the page — no more hunting for a gap beside the widget." },
      { type: "fix", text: "Pinned {{alters}} bar: swiping down on the bar itself now hides it on phones (it used to only work from the handle), and the strip scrolls sideways reliably." },
      { type: "improve", text: "Planner popup: when opening an existing plan, Outcome now sits at the top and includes \u201cStart now\u201d (it becomes an Active Activity, like the tracker); the activity picker folds to one line with a Change button so the sheet is far shorter." },
      { type: "fix", text: "Planner popups no longer extend up under the phone's status bar." },
      { type: "fix", text: "Set {{fronters}}: press-and-hold for the {{front}} level now works reliably on phones (a slightly drifting fingertip used to cancel it and land as a plain tap), and the hold also works on the chosen {{alters}} at the top of the popup — not only in the list below." },
      { type: "improve", text: "Planner: the Details chips (Who, Notes, Repeat…) now stay put and toggle — tap again to fold a section back up. A folded section that holds something shows a dot so nothing set is hidden." },
      { type: "fix", text: "Planner: press-and-hold no longer gets hijacked by the phone's text-selection popup — the hold used to \u201cjust disappear\u201d as the browser grabbed the text under your finger." },
      { type: "improve", text: "Planner entry sheet: a close button (and Escape) — it had no way out but tapping the backdrop." },
      { type: "feature", text: "Planner: enter time as \u201cStart + length\u201d or \u201cStart \u2192 end\u201d — the end can be on another day (\u201cends the next day\u201d), and your choice is remembered." },
      { type: "improve", text: "Planner: Repeat, Reminder, Critical and Location join Who and Notes as + chips under Details, instead of a separate \u201cMore options\u201d fold." },
      { type: "feature", text: "Appearance presets can now carry the home screen's background & widget style separately from its layout — keep one layout and give each {{alter}}'s theme its own background. Older presets keep working exactly as before." },
      { type: "feature", text: "Quick Check-In \u201cwho feels what\u201d: each emotion's picker has Clear (nobody) and Match the check-in, and the section has Clear all / Reset all. \u201cNobody\u201d is now remembered when you save instead of quietly reverting to everyone {{fronting}}." },
      { type: "improve", text: "Planner: press-and-hold to create takes a little longer now (it fired too easily), and holding a block's edge to change its time shows it clearly — a faint ring while the hold registers, then a bright ring and live times once it's armed." },
      { type: "fix", text: "Planner: picking an activity/category works again — the entry sheet now uses the same searchable, nested picker as the Log Activity popup, placed above \u201cwho\u201d." },
      { type: "feature", text: "Planner: typing a name that matches one of your activities (e.g. \u201cwork\u201d) offers a one-tap \u201cLink to: Work\u201d chip — offered, never applied on its own." },
      { type: "improve", text: "Planner sheet reorganised to match the Log Activity popup: What \u2192 When \u2192 Details, with Who and Notes folded behind + chips until you need them." },
      { type: "improve", text: "Week / Day widgets: tap the empty grid (or the Open button) to jump to the full Planner." },
      { type: "improve", text: "Faster startup: the app now loads each page's code the first time you open it instead of everything up front — about a third less to download and parse before the home screen appears. Pages are still quietly saved for offline use in the background." },
      { type: "improve", text: "Every privacy notice, disclaimer and description now says the same accurate thing: exactly what Friends, cloud reminders and importers send, that Android's cloud backup is off, that automatic backups cover the active {{system}} only, and that your Friends identity is sealed under encryption." },
      { type: "improve", text: "The medical disclaimer now appears on the Therapy Report, Safety Plan (open by default, with crisis lines), Meetings and Check-In Log pages, not only Support." },
      { type: "fix", text: "Tour and help text updated for the current app: nine Settings sections by their real names, the split bottom handle, the planner's hold-to-resize / pinch / Display panel, and quick actions via holding any key. The tour's last step no longer points at a section that moved." },
      { type: "fix", text: "Removed a leftover Top-bar on/off switch in Appearance that contradicted the edit menu (the top bar always stays — arrange it instead)." },
      { type: "improve", text: "The pinned {{alter}} bar now slides up and down and answers swipe gestures exactly like the quick actions row." },
      { type: "hotfix", text: "Hotfix: retired the old standalone Diary Cards page (diary fields live inside each check-in) and fixed hardcoded {{alter}}/{{system}} words in a few labels." },
      { type: "fix", text: "Security: when app encryption is on, your Friends credentials and private key are now sealed on this device with the same encryption — they used to sit unencrypted even with a passphrase set. Friends keeps working exactly as before." },
      { type: "fix", text: "Security: password-locked journal entries now use the same strong encryption as the rest of the app (they used a much weaker scheme). Existing locked entries still open and upgrade themselves the next time you unlock them." },
      { type: "fix", text: "Security: Friends credentials are no longer sent in web addresses (where servers keep logs) — they travel in the request body like everything else." },
      { type: "fix", text: "Cloud reminder delivery is now genuinely opt-in — enabling push notifications no longer quietly turns it on — and reminder text stays on your device when text sharing is off." },
      { type: "improve", text: "Backup health now says when an automatic backup was partial: only your active {{system}}, or images/fonts skipped because they were too large." },
      { type: "improve", text: "Faster: {{switching}} {{fronters}} and importing data now save once instead of once per record (a switch used to re-save your whole database up to ten times, and big imports could freeze for minutes)." },
      { type: "improve", text: "Faster: pages stop re-reading and re-sorting your whole database every time you navigate back to them, and the therapy-report PDF library only loads when you make a report." },
      { type: "fix", text: "Encrypted multi-{{system}} data restored or transferred since the encryption upgrade could refuse to unlock (\u201cIncorrect password\u201d on the right password). Fixed at the source, and existing affected {{systems}} now unlock again on their own." },
      { type: "fix", text: "\u201cExport all {{systems}}\u201d now refuses to save a backup that is silently missing a {{system}} it couldn't read." },
      { type: "fix", text: "Recovery screen: restoring a file saves a raw copy of what's on the device first, and \u201cAdd only new records\u201d can no longer overwrite still-intact encrypted data. \u201cReset\u201d now returns to the welcome setup properly." },
      { type: "fix", text: "Unlock screen: a corrupted or unreadable data file goes straight to recovery instead of being reported as a wrong password." },
      { type: "fix", text: "Importing on a nearly-full phone can no longer hang forever on images/fonts — a storage-full failure is reported instead." },
      { type: "improve", text: "More of your settings survive a phone \u201cclear cache\u201d: accessibility mode, language, plan reminders, notification toggles, pinned daily tasks, grounding button, planner/timeline view preferences — and your unlocked grocery lists." },
      { type: "fix", text: "Security: the push self-test could be triggered by anyone who knew a device's push address; it now requires the device's own credentials and can only notify that device. Also, Android's built-in phone backup (your own Google account backup / new-phone transfer) is no longer allowed to include this app's data — nothing ever left your device except to your own Google backup, but the app's own backup should be the only way data leaves your phone, and an OS restore could plant stale data over fresh." },
      { type: "hotfix", text: "Hotfix: dependency security updates and Capacitor aligned to one version." },
      { type: "feature", text: "Backup health: if your data has never been backed up, the last backup is stale, or automatic backups are failing, a small card on the home screen says so with a one-tap \u201cBack up now\u201d. Settings \u2192 Auto-backup shows the verdict and the last few attempts. Silent when all is well." },
      { type: "fix", text: "Auto-backup mode, destination and last-backup time now survive a phone \u201cclear cache\u201d — a wipe used to silently switch automatic backups off." },
      { type: "feature", text: "The \u201cplan waiting for an outcome\u201d notice can now Start the plan as active (with the real start time if you began late) and open Details\u2026 — the full editor with start/end time, notes and everything else you get when logging an activity." },
      { type: "fix", text: "Tinted colours across the whole app (soft highlights, faded borders, badge backgrounds) actually draw now — hundreds of them were silently invisible, which is also why the Accent colour seemed to do nothing." },
      { type: "fix", text: "Colors & background gains a Highlight swatch — the new UI's accent (page dots, active tab, focus rings) was painting a colour you couldn't find or change. It follows Primary until you set it, and a set Highlight now recolours the whole app consistently." },
      { type: "feature", text: "Your look and settings now survive a phone \u201cclear cache\u201d or cleaner app: theme, custom colours, saved presets, {{alter}}-linked presets, text size, fonts, grid and view preferences are kept safely inside your on-device data and restored automatically if the browser forgets them." },
      { type: "fix", text: "Friends page no longer crashes when a friend shares member details in a shape this version doesn't expect — and one friend's card failing can't take the whole page down." },
      { type: "fix", text: "Custom grounding technique: the Save button is pinned at the bottom of the form and clears the bottom bar — it was hidden underneath it on phones." },
      { type: "fix", text: "Unsaved theme colours are no longer lost when a linked {{fronter}}'s preset switches in — they're kept as an \u201cUnsaved colours (auto-kept)\u201d preset you can reapply." },
    ],
  },
  {
    date: "August 16, 2026",
    version: "0.176.1",
    changes: [
      { type: "fix", text: "Planner: resizing a block now takes a press-and-hold on its edge — a plain tap anywhere on a block just opens it, so you can't nudge logged times by accident." },
      { type: "fix", text: "Week / Day grid widgets: their own \u201cWeek starts on\u201d, clock and row height settings apply again (they were being overridden by the planner's shared settings)." },
      { type: "feature", text: "Planner: pinch sideways to widen or narrow the day columns; the Display panel gets a Day width slider too." },
      { type: "fix", text: "Planner: you can swipe sideways to reach the rest of the week again on phones." },
      { type: "feature", text: "Planner: pinch the grid with two fingers to zoom the hours in or out, and a new Display button (sliders icon) sets hour height, 24h vs AM/PM clock, and the week's first day — shared with the classic tracker." },
      { type: "improve", text: "Planner: with the Check-ins overlay on, tapping a check-in dot opens that entry in the Check-In Log." },
      { type: "fix", text: "Planner: an activity that crosses midnight (sleep!) now shows on both days it touches, as two joined pieces with the real start and end times." },
      { type: "feature", text: "Logging an activity: an \u201cAfter the last one\u201d quick-set fills the start time with the end of your previous activity — in the planner sheet and the log/start popup." },
      { type: "improve", text: "Widget options: the \u201cThis widget\u201d section is now called \u201cWidget settings\u201d." },
    ],
  },
  {
    date: "August 15, 2026",
    version: "0.174.4",
    changes: [
      { type: "improve", text: "While Accessibility mode is on, a small strip names it (it stacks pages into one column) with a link to the switch — dismissible if you use the mode on purpose." },
      { type: "fix", text: "When a page song can't load, the Song widget now says so and offers Retry — before, the play button just silently disappeared while the volume slider stayed." },
      { type: "fix", text: "Typing a colour code into the colour picker works again inside popup editors, and the picker's buttons no longer squash their labels." },
      { type: "improve", text: "When Accessibility mode stacks home widgets into one column, edit mode now says so (and how to reorder or turn it off) instead of drag silently not working." },
      { type: "improve", text: "Importing a backup now reports every problem visibly (as a popup too), and a \u201cLast import attempt\u201d panel under the Import button records each step for bug reports." },
      { type: "improve", text: "Widget options gained the same move-to-top/bottom button the other edit menus have." },
      { type: "feature", text: "Plans can now be resolved as \u201cRescheduled\u201d: the planner's outcome row and the home notice both offer Reschedule, which moves the plan to a new day and time instead of closing it." },
    ],
  },
  {
    date: "August 14, 2026",
    version: "0.173.3",
    changes: [
      { type: "fix", text: "A widget's “Across” setting aligns the content inside the widget now — it was shrinking the widget's own box instead." },
      { type: "improve", text: "One handle above the bottom bar instead of three controls: swipe up (or tap) its left half for the pinned {{alter}} bar, its right half for the quick actions." },
      { type: "fix", text: "Per-bar text size and font actually apply now — bar labels were using fixed sizes that ignored the setting." },
      { type: "improve", text: "With the quick action bar off, the pinned {{alter}} bar takes its place in the bottom bar (with the same fold-away handle) instead of floating." },
      { type: "improve", text: "The {{alter}} bar has its own bar height, icon size, labels (name / alias / off), border, corner radius, text size and font — the same settings every other bar has." },
      { type: "feature", text: "Every bar has its own size & text settings — border width, corner radius, font and text size per bar, inheriting the app-wide values until you change them." },
      { type: "fix", text: "The top and bottom bars, side rail and quick-action buttons actually paint the Background color now — its opacity in Colors governs how see-through they are. (They were accidentally fully transparent, which is why backgrounds washed them out.)" },
      { type: "fix", text: "The home screen's settings sheet has the Peek and move-to-edge buttons too." },
      { type: "improve", text: "The separate soften slider is gone — a background layer color's own opacity does that job." },
      { type: "fix", text: "Moving the edit popup to the other screen edge no longer resets which sections you had open." },
      { type: "fix", text: "Color pickers no longer get clipped by the edit popup — they float free and stay fully on screen." },
      { type: "fix", text: "The {{alter}} bar shows on its own now — it no longer needs the quick action bar. With nothing pinned it says so, and a collapsed bar leaves a tab to bring it back." },
      { type: "fix", text: "The “New to this page?” banner is no longer hidden under a page background." },
      { type: "improve", text: "Background: a “Soften behind content” slider washes the theme background over loud backgrounds so content stays readable." },
      { type: "feature", text: "Top bar contents are arrangeable — reorder or hide the {{system}} name, who's {{fronting}}, the clock, search and notifications, and place the gap wherever you want. The bar itself can no longer be switched off." },
      { type: "fix", text: "The bell now offers both Reminders and Mentions — reminders were unreachable from the new UI's bell." },
      { type: "improve", text: "Each bar in Bar sizes & layout is its own collapsible section, matching the wireframe." },
      { type: "fix", text: "The header font setting now applies to every heading — before, most headings ignored it and just followed the body font." },
      { type: "improve", text: "The edit popup can dock to the top of the screen (new arrow button next to Peek), so it stops covering the thing you're adjusting." },
      { type: "improve", text: "“Display options” and the home screen's own settings button open the same menu now. Sections renamed: “UI & text” and “Colors & background” (background lives inside it)." },
      { type: "improve", text: "Widget presets (was “home screen styles”) now include your color themes — applying one converts the theme into a matching widget look. Image position options wrap onto their own line." },
      { type: "improve", text: "Content width can go down to 320px on phones (the 480px floor made the slider look like it did nothing on a phone screen)." },
      { type: "improve", text: "Background got simpler: no Type row. One box is a flat color (or a full-page image); the + box adds a second and it becomes a gradient. Each box holds a color or an image, and a single image can rotate through an asset folder." },
      { type: "improve", text: "Home screen styles are presets now — they live in the edit popup's Presets section with live swatches and the partial-style star; the separate Style pill is gone." },
      { type: "improve", text: "Font styles are toggles that combine freely — B, i, U, S, Aa (bold, italic, underline, strikethrough, small caps). “Bold italic” as a separate option is gone; just turn both on." },
      { type: "improve", text: "The Background section owns the wallpaper now (including folder rotation), so the Wallpaper pill is gone — and the section's default view is the wallpaper, not the page song. “UI size” is now “UI & text”." },
      { type: "improve", text: "The home screen's cog menu is now the unified edit popup too — the old stacked settings pile is gone. Only board-specific controls (back to classic, layout, columns, style, wallpaper) remain above it; quick-action keys and the {{alter}} bar moved into its Bars section." },
      { type: "improve", text: "Profile style editors ({{alter}}, group, location pages) now use the same sections as every other edit menu — UI & text, Colors & background — with sliders behind set buttons. Header/body colors and sync work as before." },
      { type: "feature", text: "Display options: a Bar sizes & layout section — every bar (top, bottom, side, quick actions, {{alter}} bar) with its show/hide, size, placement, wave color, bottom-tab arrangement and quick-action buttons in one place." },
      { type: "fix", text: "Sleep page no longer crashes when a record is missing its date or bedtime — those rows show a dash instead." },
      { type: "fix", text: "The “plans waiting for an outcome” card now expands to list each plan with Done / Partly / Skipped / Cancelled right there — including plans from past weeks the planner view wasn't showing." },
      { type: "feature", text: "Display options: font size and style (bold/italic) for body and header text — headers scale in proportion, keeping their size differences." },
      { type: "improve", text: "Widget options: appearance controls use the same sections as Display options (UI & text, Colors & background, Presets), with sliders behind set buttons." },
    ],
  },
  {
    date: "August 13, 2026",
    version: "0.167.0",
    changes: [
      { type: "feature", text: "New UI: Display options rebuilt as the unified edit popup — sliders sit behind a visible set button so nothing changes by accident, and every visible color is editable with its own opacity." },
      { type: "feature", text: "New UI: home screen backgrounds — flat color, gradient (a stop can be an image), or positioned image, plus a page song with volume and autoplay." },
      { type: "improve", text: "Presets can save size and/or color separately, and can be renamed, duplicated, and linked to an {{alter}}." },
    ],
  },
  {
    date: "August 12, 2026",
    version: "0.166.0",
    changes: [
      { type: "feature", text: "Planner: schedule onto any date — the entry popup has a date field alongside this week's day chips." },
      { type: "feature", text: "Planner: repeating plans, critical pinning with lead-time windows, per-plan reminder timing and location are back in the entry popup — same behavior as the classic tracker." },
      { type: "improve", text: "Planner: deleting a repeating plan asks how far the delete reaches, and marking Partly asks for the actual minutes." },
      { type: "feature", text: "New UI: reminders, plan alerts, critical plans, mentions and unresolved plans now appear as cards at the top of the home screen — the wallpaper can no longer cover them." },
      { type: "improve", text: "Backup page: success and error messages stay on screen (with a time stamp) until you dismiss them, instead of vanishing after five seconds." },
      { type: "improve", text: "Planner: the page shows the full 24-hour grid — scroll the page itself instead of a boxed-in strip." },
      { type: "feature", text: "Planner: while dragging out a time (creating or resizing), holding your finger near the top or bottom edge scrolls the grid gradually, so a duration isn’t limited to the hours on screen." },
      { type: "fix", text: "The \u201cContent width\u201d display setting can no longer squeeze the whole app into an unusable strip \u2014 anything below 480px now applies as 480px. If you were stuck, updating un-sticks you." },
    ],
  },
  {
    date: "August 11, 2026",
    changes: [
      { type: "feature", text: "Planner: the Who list can display your group and sub{{system}} arrangement \u2014 tap the tree icon next to the sort toggle. Searching still finds anyone directly. (Your own order was already in the sort toggle as \u201cMy order\u201d.)" },
      { type: "feature", text: "Planner: a + button creates an entry by tap \u2014 no drag needed. Creating uses the same popup as editing: name, day, time, length, category, who, notes, and it logs or plans by whether the time is past or ahead." },
      { type: "improve", text: "Planner: creating from a drag opens the new popup too \u2014 the old log/plan screens are gone from the planner." },
      { type: "fix", text: "Fixed four screens that could quietly corrupt their own state when a list item had broken data (activity categories, relationship types, task posts, symptom patterns)." },
      { type: "improve", text: "Planner: rename, category and delete live in the entry popup itself \u2014 the \u201cOpen\u201d hop to the old activity details screen is gone." },
      { type: "fix", text: "Planner: category colours and per-category totals now include recently logged entries, not just older ones." },
      { type: "improve", text: "The Planner has its own step in the feature tour." },
      { type: "improve", text: "Planner: the entry popup is labelled Edit, and Reschedule only appears once you\u2019ve actually changed the day, time or length." },
      { type: "improve", text: "Member lists in widget pickers show each {{alter}}\u2019s colour and picture, not just a name." },
      { type: "fix", text: "Planner: rescheduling tells you where it moved something, and says so when the time you picked is the one it already had." },
      { type: "fix", text: "Planner: editing from a widget works now \u2014 the popups were being clipped inside the widget, so their buttons did nothing." },
      { type: "feature", text: "Planner: a line marks the current time, and time that has already passed is shaded so what happened reads apart from what is coming." },
      { type: "fix", text: "Planner: the hour column no longer sits there as an unstyleable dark block \u2014 it follows the widget\u2019s background like the rest of it." },
      { type: "fix", text: "\ud83e\uddea New UI: banners like \u201cyou have X planned in 10 minutes\u201d were being painted over by the home screen wallpaper \u2014 invisible, but still taking up space at the top and still tappable. They sit above it now." },
      { type: "fix", text: "Planner: the day divider lines run the full 24 hours instead of stopping partway down." },
      { type: "fix", text: "Planner widget: pressing and holding to draw a time range no longer pops the widget\u2019s options sheet open mid-drag." },
      { type: "feature", text: "Planner: mark a plan done, partly done, skipped or cancelled, add notes to any entry, and reschedule \u2014 moving a plan keeps it a plan and records the move." },
      { type: "feature", text: "\ud83e\uddea New UI: deleting a home screen or removing a widget can be undone \u2014 the toast has an Undo button for 12 seconds." },
      { type: "fix", text: "\ud83e\uddea New UI: the Week and Day planner widgets can be scrolled now." },
      { type: "fix", text: "\ud83e\uddea New UI: empty rows above everything on a freely-arranged page no longer push the whole board down." },

      { type: "improve", text: "Whoever\u2019s {{fronting}} now comes first in every list that names {{alters}} \u2014 widgets, check-ins, diary, presences, grounding and friend sharing, not just the pickers that already did it." },
      { type: "fix", text: "Planner: picking who was doing something is a proper searchable list now, whoever\u2019s {{fronting}} first \u2014 it was a flat row of every {{alter}}, which falls apart past a handful." },
      { type: "improve", text: "\ud83e\uddea New UI: the Week and Day activity widgets now use the new Planner canvas \u2014 real times, overlapping entries side by side, and press-and-hold to log or plan without leaving the home screen." },
      { type: "improve", text: "Change how many quick taps open the grocery list from inside the list itself \u2014 tap the hand icon in its header. Same setting as Settings, just reachable where you notice it misfiring." },
    ],
  },
  {
    date: "August 10, 2026",
    changes: [
      { type: "feature", text: "New Planner: a Mon\u2013Sun week grid where activities sit at their real times. Press and hold empty time and drag to log or plan a slot." },
      { type: "feature", text: "Plan a day from your to-do list, then optionally give those items times \u2014 or just tick them off. Ticking one off in the planner ticks the to-do too." },
      { type: "feature", text: "Tap anything on the grid to set who was doing it, change the time or duration, or move it to another day. Week totals show time per activity and per {{alter}}, with your goals measured against them." },
      { type: "feature", text: "\u201cCopy last week\u201d brings last week\u2019s entries forward as plans \u2014 for a work rota that changes weekly." },
      { type: "fix", text: "Tapping a group shows what you can do with it again \u2014 open, manage members, and the rest. It had moved behind a press-and-hold. (tester report)" },
      { type: "improve", text: "Manage Groups has its Groups and Sub{{systems}} tabs back \u2014 nesting, moving, renaming and members work the same in both." },
      { type: "fix", text: "The \u201cmove into another group\u201d popup no longer sits under the bottom bar on a phone." },
      { type: "improve", text: "\ud83e\uddea New UI: the activity tracker widgets are lighter to draw, so swiping between pages is smoother." },
      { type: "fix", text: "\ud83e\uddea New UI: the sleep widget\u2019s \u201cI\u2019m awake\u201d now opens the full end-of-sleep entry \u2014 quality, interruptions, dreams, notes \u2014 the same as the Sleep page. It was only stamping a wake time and dropping everything else." },
      { type: "fix", text: "Ending a short nap was refused with \u201cwake time must be after the bedtime\u201d." },
      { type: "feature", text: "Manage Groups is rebuilt. Groups and sub{{systems}} live in one tree now, nest inside each other freely, and every action is a tap \u2014 rename in place, move with a searchable picker, manage members, or tap a name to open it. No dragging, so it works on a phone." },
      { type: "fix", text: "A group with a broken or looping parent no longer disappears \u2014 it shows at the top level with a note explaining why." },
      { type: "fix", text: "Pasting a link that isn\u2019t an audio file used to give you a play button that silently did nothing. It now says so, and checks the link when you paste it." },
      { type: "fix", text: "\ud83e\uddea New UI: \u201cClose gaps\u201d now only slides widgets straight up into empty space. It was re-flowing the whole page \u2014 moving widgets sideways and resizing them." },
      { type: "fix", text: "Sharing a level that includes groups shared an empty list. Your friends can see group names now." },
      { type: "improve", text: "If a screen crashes, the bug report form offers to attach what actually went wrong \u2014 with a preview of exactly what gets sent." },
    ],
  },
  {
    date: "August 9, 2026",
    changes: [
      { type: "fix", text: "Group membership changes stick now. Adding or removing members could silently do nothing, or a removed member would reappear, because the three places you could edit a group each saved it differently." },
      { type: "fix", text: "Groups you created with members already picked showed up empty. Those members are visible again \u2014 nothing was lost." },
      { type: "fix", text: "A profile's music now plays when you VIEW the page. It was only ever starting in edit mode, so a song went quiet the moment you saved." },
      { type: "feature", text: "Songs have their own volume and a \u201cstart on its own\u201d switch \u2014 set per song, so a loud track and a quiet one can sit on different pages." },
      { type: "fix", text: "Reminders set to restart their clock after your last check-in never arrived as a push \u2014 they only fired with the app open. They\u2019re scheduled properly now." },
      { type: "fix", text: "A brand-new repeating reminder could keep pushing its first alert back and never arrive." },
      { type: "improve", text: "\ud83e\uddea New UI: press and hold anyone in the {{Alters}} list widget to set their {{fronting}} level, the same as everywhere else." },
    ],
  },
  {
    date: "August 8, 2026",
    changes: [
      { type: "fix", text: "Fixed a crash when saving a widget's look as a style, and seven more crashes of the same kind hiding in other screens (pinned members, the timeline, quick plan on the home screen, journal filters, location profiles)." },
      { type: "feature", text: "\ud83e\uddea New UI: every widget colour has its own opacity now \u2014 ghost the text, see through the border, or fade a gradient out to nothing." },
      { type: "feature", text: "\ud83e\uddea New UI: when you save a style you choose what it carries \u2014 shape, fonts, colours, effects, custom CSS. Styles that only cover part of the look show a star; tap it to see what they change and what they leave alone." },
      { type: "fix", text: "\ud83e\uddea New UI: \"Apply this look\" now brings the colours across too, not just the shape and spacing." },
      { type: "feature", text: "\ud83e\uddea New UI: \"Coming up\" is now a widget \u2014 the same upcoming plans panel from the classic home screen, placeable on any board." },
    ],
  },
  {
    date: "August 6, 2026",
    changes: [
      { type: "fix", text: "Tapping a group in Manage Groups opens that group now, instead of only selecting it. Press and hold a group to get its inline edit controls." },
      { type: "fix", text: "\ud83e\uddea New UI: background opacity is back in a widget\u2019s options \u2014 it was hidden unless you had already set a background colour by hand." },
      { type: "improve", text: "\ud83e\uddea New UI: the cog while editing the home screen opens one menu with everything \u2014 this board\u2019s layout, style and bars, plus all the display options \u2014 instead of splitting them across two." },
      { type: "feature", text: "Write a bulletin post from a popup, the way a new journal entry works. The board you\u2019re posting to sits at the top so you can switch it, and you can star boards to keep them first in the list." },
      { type: "feature", text: "Audio you upload for a song is saved to your asset library, so you can reuse the same track anywhere without uploading it again \u2014 pick it with \"From library\". Songs and images stay in their own pickers." },
      { type: "fix", text: "\ud83e\uddea New UI: stray code text (\"onEditLayout=onApplyLook=\") appeared on the home screen, and the two options it belonged to \u2014 \"Move & resize widgets\" and \"Apply this look to\u2026\" \u2014 were missing from widget options. Both are back." },
      { type: "improve", text: "The new widget home screen now announces itself on the dashboard with a one-tap \"Try it\", instead of only being findable in Settings. Dismiss it and it stays gone." },
      { type: "improve", text: "\ud83e\uddea New UI: the row of pills across the top of the edit screen is one \"Home screen\" menu now \u2014 layout, columns, style, wallpaper, quick-action keys and the pinned bar all live together instead of crowding the bar." },
      { type: "improve", text: "\ud83e\uddea New UI: the style list shows a real preview of each style, includes your own saved ones, is searchable, and each has a \"Use as a base\" option so you can start from one and change it instead of only picking it." },
      { type: "improve", text: "The setup guide now walks you through your fronting levels and offers the new widget-based home screen, so neither is something you have to find on your own. New systems start with Fronting, Influencing and Observing instead of a fronting/co-fronting pair \u2014 rename or replace them freely. Existing setups are untouched." },
      { type: "fix", text: "Security: removed a rich-text library the app no longer uses, which carried published vulnerabilities." },
      { type: "feature", text: "\ud83e\uddea New UI: widgets get gradient and frosted-blur controls, so the glossy and frosted looks the built-in styles use are yours to build, mix and change on any widget." },
      { type: "fix", text: "Security: updated two libraries with published vulnerabilities \u2014 the one that cleans up text you paste or import, and the one that makes PDF reports." },
      { type: "fix", text: "\ud83e\uddea New UI: widgets drew two boxes \u2014 the page style painted its own border, background and shadow behind the one your settings control, so the outer edge ignored your changes and shadows could appear inside the widget. There\u2019s one box now, and a style just sets its starting values." },
      { type: "improve", text: "\ud83e\uddea New UI: widget contents can be aligned across as well as down \u2014 fill, left, centre or right." },
      { type: "feature", text: "\ud83e\uddea New UI: \"Apply this look to\u2026\" at the bottom of a widget\u2019s options copies its appearance to every widget on the page, every widget everywhere, or ones you pick by tapping them. Names, sizes and each widget\u2019s own settings are left alone." },
      { type: "improve", text: "\ud83e\uddea New UI: a widget\u2019s options now include \"Move & resize widgets\", so holding a widget to open its options can lead straight into rearranging the page." },
      { type: "improve", text: "Trimmed chatty explanations out of the interface \u2014 settings say what they do, without the aside." },
      { type: "improve", text: "\ud83e\uddea New UI: the home screen song is a widget now instead of a page setting \u2014 add it to any page (or more than one), and it sits with your other widgets." },
      { type: "improve", text: "A profile song is part of a page\u2019s style now rather than something you set while creating an alter \u2014 so it lives in the same place as the page\u2019s colours and background, on every profile and on home screen pages. Songs already set keep playing." },
      { type: "feature", text: "Profile songs work on every profile page now \u2014 alters, groups and inner-world locations \u2014 and can be set any time from the page\u2019s style editor, not just while creating an alter." },
      { type: "feature", text: "\ud83e\uddea New UI: home screen pages can have their own song too. Set it while editing the page; it plays when that page is showing and swaps when you swipe to another." },
      { type: "improve", text: "\ud83e\uddea New UI: a widget\u2019s colours are four swatches on one line now. The name, hex box, Clear and \"use the app colour\" appear when you open a swatch, instead of crowding the panel and squashing the labels." },
      { type: "improve", text: "\ud83e\uddea New UI: in a widget\u2019s options, all four colours now sit together in a grid (border colour was stranded further down), and the size sliders have the same minus/plus steppers as Display options." },
      { type: "fix", text: "\ud83e\uddea New UI: the \"What\u2019s new\" popup showed a raw code name as its title." },
      { type: "improve", text: "\ud83e\uddea New UI: a widget\u2019s options are organised into collapsible sections \u2014 Layout & size, This widget, Appearance \u2014 matching the Display options panel instead of one long scroll." },
      { type: "improve", text: "\ud83e\uddea New UI: a \"Close gaps\" button while editing a free-placement page pulls widgets back up, so resizing one no longer leaves you dragging the rest back into place." },
      { type: "improve", text: "\ud83e\uddea New UI: the page-audience picker follows the same rules as every other alter list \u2014 whoever\u2019s fronting first, your own arrangement, and a one-tap sort switch." },
      { type: "improve", text: "\ud83e\uddea New UI: widget backgrounds have an opacity slider, so the wallpaper can show through." },
      { type: "fix", text: "\ud83e\uddea New UI: the colour pickers in a widget\u2019s options now start on the colours it\u2019s actually showing instead of a generic preset, so you can nudge a colour slightly instead of starting over." },
      { type: "fix", text: "\ud83e\uddea New UI: setting a fronting level by press-and-hold no longer collapses the pinned-alters bar, the closed bar no longer leaves an empty box behind, and the bar\u2019s alignment setting actually moves it instead of always sitting at the top." },
      { type: "improve", text: "\ud83e\uddea New UI: a home page\u2019s audience can now be \"everyone except\" the alters you pick, not just \"only\" them." },
      { type: "improve", text: "\ud83e\uddea New UI: \"What\u2019s new\" in the cog menu opens the release notes as a popup \u2014 the same one the classic dashboard shows, with older releases, the bug-report link and the full changelog link \u2014 instead of dropping you into Settings." },
      { type: "improve", text: "\ud83e\uddea New UI: the pinned-alters bar\u2019s control moved into the quick-action bar, next to the drawer handle \u2014 tap it to show or hide the bar, drag it up to open, down to close. Swiping down on the bar itself closes it too, and it stays open or closed independently of the quick-action drawer." },
      { type: "improve", text: "\ud83e\uddea New UI: icon size and bar height in the pinned-alters options are sliders now instead of number boxes, matching the other size controls." },
      { type: "improve", text: "\ud83e\uddea New UI: the pinned-alters bar is much slimmer \u2014 it was reserving space for swipe hints that no longer exist, and names are hidden at tiny icon sizes. Its cog now opens everything in one place: height, icon size, and the widget-style look options." },
      { type: "improve", text: "\ud83e\uddea New UI: the pinned-alters bar is editable like a widget \u2014 tap its cog while editing the home screen for border, background, corners, padding, shadow and the rest. Icons can also go much smaller now (down to 14px)." },
      { type: "improve", text: "Pinned-alters bar settings are now Height (how tall the bar is) and Icon size (how big the avatars in it are), set separately. The old Width/tuck-to-one-side setting and the scroll block are gone." },
      { type: "feature", text: "\ud83e\uddea New UI: home screen pages can be addressed to specific alters \u2014 a page only shows while one of them is fronting. Good for a page that\u2019s just yours, or keeping someone to the pages meant for them. It hides pages, it doesn\u2019t lock them: nothing is deleted, everything still exports, and if whoever\u2019s fronting can\u2019t see any page you get all of them rather than a blank screen." },
      { type: "feature", text: "Appearance presets can carry your home screen now \u2014 widgets, wallpaper and all \u2014 so linking a preset to an alter restores THEIR home layout when they front, not just their colours. Tick \"Home & dashboard layout\" when saving a preset to include it, or leave it off for a design-only preset." },
      { type: "improve", text: "\ud83e\uddea New UI: every widget\u2019s options have a \"Reset all\" \u2014 size, display mode, name, look and its own settings go back to default in one tap." },
      { type: "improve", text: "\ud83e\uddea New UI: press and hold the Set Fronters key to fold the pinned-alters bar in or out, so it can live tucked away next to your quick actions." },
      { type: "fix", text: "Editing a relationship on the map: the window scrolls now, so the colour picker and Save below it are reachable instead of cut off." },
      { type: "improve", text: "Search finds settings now \u2014 type what you want to change (\"backup\", \"font size\", \"wallpaper\", \"encryption\") and it takes you to the right section." },
      { type: "feature", text: "\ud83e\uddea New UI: point the wallpaper at a folder of image assets instead of one picture and the home screen rotates through it \u2014 shuffled, or in order, a new one each time you open the app." },
      { type: "improve", text: "The pinned-alters bar has a Size slider now \u2014 the old Width setting only moved it sideways for one-handed reach, so there was no way to make a too-tall bar shorter." },
      { type: "fix", text: "\ud83e\uddea New UI: the edit bar's \"Bar\" row now changes your actual quick-action bar. It was editing a second, leftover bar \u2014 which is also gone, so there's one quick-action bar again instead of two." },
      { type: "improve", text: "\ud83e\uddea New UI: the pinned-alters bar folds away with a tap, and its settings (including size) are reachable from the bar itself. Its scroll-block spacer is gone \u2014 the board pages by swiping anywhere, so it wasn't protecting anything." },
      { type: "fix", text: "On a tablet or computer, the header cog's menu was missing entirely \u2014 so \"Customize dashboard\" and the other per-page settings could only be reached from a phone. The wide-screen header has the same menu now." },
      { type: "hotfix", text: "Hotfix: a widget's Content size only changed the Log-symptoms widget \u2014 it scales every widget now." },
      { type: "fix", text: "Sleep started from the Sleep controls widget now shows up in the Sleep tracker and analytics \u2014 those records were being filed without a date and went missing." },
      { type: "fix", text: "Dragging to \"Remove from front\" on the level rail no longer adds someone who wasn't fronting. It only ever removes now." },
      { type: "fix", text: "Set Fronters no longer crashes when you press and hold an avatar in grid view." },
      { type: "fix", text: "\ud83e\uddea New UI: tapping a running symptom in the Active widget opens the same severity / start-time / end menu the classic pill opens, instead of jumping to System Meeting." },
      { type: "improve", text: "\ud83e\uddea New UI: widgets center their contents by default, and every widget's options now have an Alignment choice (top / center / bottom) plus a Content size slider that scales everything inside it." },
      { type: "improve", text: "Assigning a symptom or feeling to specific alters now lists whoever it's already assigned to at the top, sorted the same way every other alter list is \u2014 with the sort toggle right there." },
      { type: "improve", text: "\ud83e\uddea New UI: widget options dropped the small Preview box \u2014 Peek shows the real widget on the page while you change it." },
      { type: "fix", text: "Symptom episodes you'd already ended no longer reappear as \"active\" after switching pages or refreshing. Ending an episode now also closes any stray duplicate sessions for that symptom." },
      { type: "improve", text: "\ud83e\uddea New UI: active symptom episodes have an End button right on the Active widget." },
      { type: "hotfix", text: "Hotfix: the timeline, analytics and reminders could briefly work from another screen's shorter data list \u2014 each now keeps its own." },
      { type: "improve", text: "\ud83e\uddea New UI: the Log-symptoms widget is the check-in's real symptoms section now \u2014 tabs, search, severity anchors, active episodes, per-alter assignment \u2014 with a Save that counts your selections and an \"Undo last save\". Minimal stays one-tap rows, where the tapped value lights up and tapping it again (or Undo) removes the entry." },
      { type: "fix", text: "Fixed a crash that hit the home screen whenever a symptom episode was running \u2014 the Active widget referenced something that didn't exist and took the whole page down with it." },
      { type: "fix", text: "\ud83e\uddea New UI: swiping between home pages works for real this time \u2014 from any widget, at any speed, and in the empty space under a short page. Sideways-scrolling widgets and the calendars' drag-to-plan keep their own gestures." },
      { type: "fix", text: "\ud83e\uddea New UI in landscape: a page you arranged by hand keeps its arrangement instead of squashing into the left half, and the top bar, tab strip and quick-action keys slim down so the screen isn't mostly chrome." },
    ],
  },
  {
    date: "August 5, 2026",
    version: "0.134.5",
    changes: [
      { type: "improve", text: "\ud83e\uddea New UI: \"What's new\" is in the cog menu now, so release notes stay reachable even without the What's-new widget on your board." },
      { type: "hotfix", text: "Hotfix: page swiping worked with a mouse but not a finger \u2014 the browser was claiming the touch as a scroll before the swipe could register. Real-touch swiping works everywhere on the board now." },
      { type: "fix", text: "\ud83e\uddea New UI: swiping between home pages works from anywhere again \u2014 widgets were swallowing the swipe. Sideways-scrolling widgets (the week grid, pinned alters) still scroll themselves, and up-down stays a scroll." },
      { type: "fix", text: "Guided breathing really does open on a growing inhale now \u2014 the previous fix had quietly fast-forwarded the first breath, so the first visible motion was still the exhale." },
      { type: "fix", text: "Guided breathing: the first step no longer starts oversized and shrinking (an inhale that looked like an exhale spilling out of the widget) \u2014 the circle is sized right from its very first frame, and resizing the widget snaps it instantly instead of drifting." },
      { type: "improve", text: "Custom-field layout is per profile now: the small chip beside a profile's Info heading cycles Stacked / Side by side / One line for that alter alone. The old system-wide switch left Settings; existing choices stay as each profile's starting point." },
      { type: "fix", text: "Setting a fronting level by press-and-hold is reliable now: the labels can no longer get text-selected mid-hold (which was killing the picker), and when there's no room beside your finger the labels flip to the other side instead of shifting away from it." },
      { type: "improve", text: "\ud83e\uddea New UI: tapping the who's-here readout in the top bar (\"Echo +3\") opens Set Fronters." },
      { type: "hotfix", text: "Hotfix: scrolling stopped working after the last update \u2014 an invisible layer from the sidebar fix was catching every touch." },
      { type: "fix", text: "\ud83e\uddea New UI: holding an alter and dragging along the fronting-level spectrum works on the home board now \u2014 moving your finger no longer dismisses the level picker (the page was treating it as a scroll)." },
      { type: "fix", text: "\ud83e\uddea New UI: the sidebar opens in front of the home screen instead of being trapped behind the top bar." },
      { type: "improve", text: "\ud83e\uddea New UI: the Diary card widget holds the check-in's actual diary fields now \u2014 urges, body + mind, skills \u2014 fill them in and save right on the board, same as the Log-symptoms widget. Minimal stays a one-line status." },
      { type: "fix", text: "\ud83e\uddea New UI: tapping the apps button no longer makes the sidebar flash open and vanish." },
      { type: "fix", text: "Opening Set Fronters from a quick action no longer opens two stacked windows when the fronting panel widget is on your board." },
      { type: "improve", text: "The Symptom quick action now opens the same symptoms section you know from the Quick Check-In, instead of the separate start-an-episode box." },
      { type: "fix", text: "\ud83e\uddea New UI: the Diary card widget actually opens the check-in's Diary section now \u2014 it used to lead nowhere." },
      { type: "improve", text: "Backups now carry your activity-grid display settings (row height, time steps, clock and the rest), the new-UI bar states, and the alters-page group view choice to a new device." },
      { type: "fix", text: "\ud83e\uddea New UI: pinned alters are one row that scrolls sideways again \u2014 no more wrapping into a second, half-cut row." },
      { type: "fix", text: "The guided breathing timer no longer flashes 0 between steps \u2014 it counts straight into the next step's number. Resizing the widget also doesn't restart the exercise anymore." },
      { type: "improve", text: "Set Fronters: the add list and grid use the standard gesture now \u2014 tap to add, press and hold to place someone at a fronting level. The old swipe-to-set-primary gestures are gone from the grid." },
      { type: "fix", text: "\ud83e\uddea New UI: the currently-fronting panel is a proper widget now \u2014 it has its box and border, and your widget look settings apply to it." },
      { type: "fix", text: "\ud83e\uddea New UI: swiping between pages no longer highlights widget text mid-swipe. Anything you type into stays selectable." },
      { type: "fix", text: "\ud83e\uddea New UI: pinned alters no longer clip in a short widget \u2014 the avatars shrink to fit, and names step aside when there genuinely isn't room for them." },
      { type: "fix", text: "\ud83e\uddea New UI: the breathing circle no longer jumps up and down when a step's text wraps onto two lines, and the pattern picker fits inside the widget at every size." },
      { type: "improve", text: "\ud83e\uddea New UI: pinned alters \u2014 set the avatar size yourself (or leave it fitting the widget) and toggle names on or off, in the widget's options." },
      { type: "fix", text: "\ud83e\uddea New UI: the breathing widget's pattern picker no longer gets pushed off the bottom edge \u2014 the circle now takes only the space that's actually left." },
      { type: "fix", text: "\ud83e\uddea New UI: the alters list widget shows everyone by default instead of quietly stopping at six \u2014 a cap is now a choice (0 = everyone)." },
      { type: "improve", text: "\ud83e\uddea New UI: the alters list's \"group / subsystem\" arrangement is the same nested tree as everywhere else \u2014 subsystems fold open under their owners. Its options only show the fields that apply to the arrangement you picked." },
      { type: "improve", text: "\ud83e\uddea New UI: the older widgets now have the same three sizes as the new ones \u2014 Active, Today, Status, To-dos, Plans, Sleep, Reminders, Polls, Pinned alters and the rest. Minimal is names and numbers only; expanded shows about twice as many rows." },
      { type: "fix", text: "A day with nothing logged said \"12am \u2013 12pm\" instead of \"Nothing logged all day\", and the \"now\" marker sat at a meaningless spot. It now reads as a quiet stretch with now marked in it." },
      { type: "fix", text: "Search boxes with a magnifying-glass icon no longer had the icon sitting on top of the text (the activity picker, and anything else using that spacing)." },
      { type: "fix", text: "Day view: the first hour label was clipped by the quick-plans strip above it, and the \"you are here\" line was drawn straight through the \"no activities\" text." },
      { type: "fix", text: "The add-something-to-do box no longer runs off the edge of a narrow screen." },
      { type: "improve", text: "The classic dashboard's Quick Task and Quick Plan buttons are one \"Add to do\" button, matching everywhere else." },
      { type: "improve", text: "Editing something in the To-Do List keeps its plan in step: add a time and it schedules, take the time off and the plan retires instead of nagging." },
      { type: "improve", text: "One \"Add\" button instead of separate Task and Plan buttons \u2014 it's the same box either way, so it's one door now. If your quick-actions row had both, it keeps the single Add in their place." },
      { type: "improve", text: "Adding a to-do from the To-Do List works the same way as everywhere else now: give it a day and a time and it becomes a plan too." },
      { type: "improve", text: "\"More options\" on the quick composer now opens the full plan form with what you already typed carried over, instead of just sending you to the Activity tracker." },
      { type: "feature", text: "To-dos and plans are one thing now: something to do, with an optional time. Add a day and a time and it also becomes a plan \u2014 on the tracker, the timeline and the day views \u2014 and ticking either side finishes it." },
      { type: "improve", text: "One composer instead of two: the bulletin board's separate quick-plan row is gone, and \"Plan\" and \"Task\" both open the same box (Plan just starts with the date showing). The full plan form is one tap away under \"More options\"." },
      { type: "feature", text: "\ud83e\uddea New UI: press and hold a quiet part of any widget to open its options. Spots that do something themselves \u2014 buttons, an alter row's fronting rail, the activity grid \u2014 keep their own hold." },
      { type: "improve", text: "\ud83e\uddea New UI: the activity grids now fill the width of their widget instead of leaving a gap, and their display settings (feelings, fronters, plans with no set time, row height, time steps, clock) moved into the widget's own options." },
      { type: "feature", text: "Press and hold a day in the month or year view, then drag across days, to plan something spanning that whole stretch \u2014 the same gesture as dragging over hours in the week grid. Works on the Activity tracker and in the widgets." },
      { type: "improve", text: "\ud83e\uddea New UI: pages, the sidebar and popups now reserve the real height of the bottom bar, so nothing hides behind it when the quick-actions row is open." },
      { type: "improve", text: "\ud83e\uddea New UI: the quick-actions row can be configured \u2014 pick which keys it holds and their order in Display options. Plan and Set fronters are now included by default." },
      { type: "feature", text: "\ud83e\uddea New UI: your saved quick actions are back \u2014 press and hold the apps button (or any quick-action key) to open them." },
      { type: "improve", text: "\ud83e\uddea New UI: small widgets no longer take a full-size card in the Add-widget list \u2014 they're laid out as a compact grid." },
      { type: "feature", text: "\ud83e\uddea New UI: every quick-action key is now its own widget \u2014 check-in, quick note, start an activity, start a symptom, new to-do, new plan, set fronters, support. Put the ones you use on the board and hide the action bar if you'd rather." },
      { type: "improve", text: "\ud83e\uddea New UI: the activity widgets are a real way in to planning \u2014 every mode above minimal has a \"+ Plan\" (and \"Log\" when expanded) in its header, and the grids take the tracker's own tap and drag-a-range gestures." },
      { type: "feature", text: "\ud83e\uddea New UI: a Day view widget \u2014 the activity tracker's own day view (quick plans on top, quiet stretches folded away, entries as pills), on your home screen. The existing Day grid widget stays as the hour-by-hour column." },
      { type: "feature", text: "\ud83e\uddea New UI: the activity tracker as widgets \u2014 week grid, single day, month calendar and year overview. Expanded gives you the tracker's own gestures, so you can drag a time range on the home screen and log or plan it there." },
      { type: "feature", text: "\ud83e\uddea New UI: new widgets for your timeline, a day's summary, the check-in log, daily/recurring tasks you can tick off, your chat channels, grounding techniques (they run in the widget) and the learning modules with progress." },
      { type: "improve", text: "\ud83e\uddea New UI: widgets read at three depths now \u2014 minimal is plain text, normal draws the real thing, expanded adds its actions." },
      { type: "improve", text: "The timeline's day summary splits fronting time by your own fronting levels instead of the old primary/co-fronting pair." },
      { type: "improve", text: "Every alter picker can sort by your hand-set arrangement now \u2014 one tap on the sort button switches between My order, A\u2013Z, most or least fronting time, and recently updated. Whoever is fronting still sits at the top." },
      { type: "feature", text: "Arrange your alters by hand, and every list follows: drag alters and whole groups into the order you want in Settings \u2192 Alter setup \u2192 \"Order your alters\", and that order is used on the alters page, in the Set Fronters window, and in pickers. Anyone you don't place is listed after, as usual." },
      { type: "improve", text: "\ud83e\uddea New UI: the Add-widget list is organised by app page now \u2014 collapsible sections for Alters & fronting, Check-in, Activity tracker, Journals, Bulletins, Chat, Sleep, Analytics and the rest, each showing how many widgets it holds." },
      { type: "feature", text: "\ud83e\uddea New UI: the alters-list widget takes a hand-built order \u2014 pick \"My own order\", then drag alters and whole groups/subsystems into exactly the sequence you want (this alter, then that subsystem, then this one). Anyone you don't place can follow after, or not." },
      { type: "feature", text: "\ud83e\uddea New UI: five new widgets \u2014 Log a feeling (the emotion picker in place), Log symptoms (one tap per symptom), Diary card, Feelings analytics and Symptom analytics." },
      { type: "improve", text: "\ud83e\uddea New UI: your app themes \u2014 built-in and your own saved ones \u2014 now appear in a widget's style presets, translated into that widget's look. Widget font pickers also list your uploaded fonts." },
      { type: "fix", text: "Symptom analytics no longer errors when it loads on its own (it assumed another screen had already fetched its data)." },
      { type: "improve", text: "\ud83e\uddea New UI: who's-here display modes now mean something \u2014 minimal is just names and colours, normal adds avatars and status, expanded adds pronouns and whatever that session already holds (feelings, symptoms, note). The widget also gained the triggered-switch and journal-this-switch buttons." },
      { type: "improve", text: "\ud83e\uddea New UI: the alters-list widget can be ordered how you like \u2014 flat or split by group/subsystem, sorted by name, fronting time, switch count, when they joined, role, or recently updated, in either direction. Its new expanded mode shows avatars, emoji, pronouns, preference chips and each alter's current session details." },
      { type: "fix", text: "\ud83e\uddea New UI: colour and border controls in widget options no longer squash their buttons into unreadable single-letter columns on narrow screens." },
      { type: "feature", text: "Custom fields can sit side by side instead of stacked \u2014 either wrapping onto more lines or staying on one line that scrolls sideways. Settings \u2192 Alter setup \u2192 Custom fields \u2192 Layout on profiles." },
      { type: "fix", text: "The alter action menu (go to profile, pin, subsystem, groups\u2026) is reachable again: press and hold an alter's chip on the alters page, or double-tap them in Currently Fronting or the who's-here widget. It now also carries \"Jump to session on Timeline\" and \"Edit session\" when they're fronting." },
      { type: "improve", text: "Alters page gestures settled: tapping an alter opens their profile, holding their chip opens their menu, and the bolt button owns fronting \u2014 tap to add them at the top level or adjust, hold for the level spectrum." },
      { type: "feature", text: "One fronting gesture everywhere: on the alters page (list and grid), the pinned row, and quick actions \u2014 tap opens, press-and-hold opens the level spectrum (drag past the end to remove from front). The bolt button adds a non-fronter at the top level with one tap, or opens the level picker if they're already on. All the old swipes are gone." },
      { type: "improve", text: "Timeline session tools speak levels: splitting a session lets you pick the level it continues at, new sessions are created at a chosen level, and editing a session edits its level." },
      { type: "improve", text: "Analytics: a new \"Fronting levels\" card shows where the period's time sat on your spectrum (per level, with who), and the co-fronting map now ignores non-counting levels like Observing." },
      { type: "improve", text: "Currently Fronting chips drop the old swipe gestures: press and hold now opens the fronting-level spectrum (with Remove from front at the end), tap still opens the check-in panel, double-tap still opens the session options. No more accidental swipes while scrolling." },
      { type: "feature", text: "Fronting levels are now THE fronting system, everywhere \u2014 classic UI included. The default two levels are exactly the old Fronting / Co-fronting pair, so nothing changes until you add more (Close to front, Observing, \u2026) in Settings \u2192 Tracking setup. Whoever sits at the topmost level leads." },
      { type: "improve", text: "\ud83e\uddea New UI: the pinned-alters widget is rebuilt \u2014 a clean row of avatars that actually scales when you resize the widget. Tap = profile \u00b7 double-tap = menu \u00b7 hold = the level spectrum (holding someone not fronting adds them at the level you pick)." },
      { type: "fix", text: "The side menu scrolls all the way down now \u2014 it was sized past the visible screen (worst with a browser bar showing), so the bottom entry could never be reached. Applies to the classic sidebar and the new UI's sidebar apps view alike." },
      { type: "fix", text: "Landscape works properly now: the Set Fronters window (old and new) no longer cuts off the alter list or the save button \u2014 everything scrolls. Every popup app-wide now scrolls when it's taller than the screen instead of clipping." },
    ],
  },
  {
    date: "August 4, 2026",
    version: "0.120.3",
    changes: [
      { type: "fix", text: "\ud83e\uddea New UI: search boxes in widget-option pickers really accept typing now (the sheet's focus trap was still winning on real taps). The widget-options and Display-options sheets no longer freeze the page behind them, which pairs nicely with Peek." },
      { type: "hotfix", text: "Hotfix: widget options crashed on open after the previous update." },
      { type: "fix", text: "\ud83e\uddea New UI: you can type in the search boxes inside widget-option pickers again (\"Add a link\", channel/journal/poll pickers) \u2014 the sheet was stealing focus back from them. Also fixed a raw {{alters}} placeholder showing in a picker label." },
      { type: "improve", text: "\ud83e\uddea New UI: a widget's options sheet now carries its FULL setup, not just looks \u2014 chat channel, poll, journal, and bulletin boards are all pickable right in the widget's settings (searchable, of course)." },
      { type: "fix", text: "Grocery list can't trap you anymore \u2014 opening it over a settings sheet left it un-tappable. Popups that stack above a bottom sheet (action menus, level pickers) got the same guard." },
      { type: "improve", text: "\ud83e\uddea New UI: the Rounded/Sharp corner toggle no longer fights the Corner radius slider \u2014 with the new UI on, the slider is the one corner control (0 = sharp) and the toggle explains it now applies to classic only." },
      { type: "fix", text: "\ud83e\uddea New UI: theme presets in Display options are selectable again \u2014 clicks on the dropdown were falling through onto the custom colour swatches beneath it (which is also why a stray \"Custom\" theme kept appearing)." },
      { type: "fix", text: "\ud83e\uddea New UI: tapping \"Empty page \u2014 tap to add widgets\" now opens the Add-widget gallery in edit mode, instead of the apps list." },
      { type: "feature", text: "Profile songs \ud83c\udfb5 \u2014 MySpace style. Give an alter a song in their edit window (upload an audio file or paste a URL) and it plays when their page opens, with a floating mini-player to pause or stop. Uploaded songs live on your device and ride backups. Global off-switch in Settings \u2192 Alter setup." },
      { type: "feature", text: "With fronting levels on, the primary star retires: whoever sits closest to front leads automatically (ties keep the current lead). The star and \"make primary\" controls hide; everything that showed a primary still works." },
      { type: "improve", text: "The set-primary swipe on alter lists, chips, the pinned bar, and quick actions now opens a tap-to-pick fronting-level spectrum when levels are on \u2014 the same one everywhere, with Remove from front included." },
      { type: "fix", text: "\ud83e\uddea New UI: icons no longer overlap the text in search boxes (the density setting was overriding their spacing)." },
      { type: "fix", text: "\ud83e\uddea New UI: pressing and holding inside an open popup no longer triggers the home screen's edit mode." },
      { type: "improve", text: "\ud83e\uddea New UI: the fronting-level spectrum gains a \"Remove from front\" stop at the far end \u2014 hold an alter and drag all the way down to take them off front in one gesture." },
      { type: "improve", text: "\ud83e\uddea New UI: who's-here gestures reworked \u2014 tap an alter to open their check-in panel right inside the widget, double-tap for their action menu, press-and-hold for the fronting-level spectrum. The action menu also gains a level dropdown beside the alter's name." },
      { type: "feature", text: "Set Fronters is rebuilt: everyone currently fronting appears as a card with their avatar, pronouns, time so far, a primary star, and (when enabled) their fronting level \u2014 no hidden gestures needed. List, avatar-grid, and by-group tree views for adding; Unsure and the journal/triggered options are all still there." },
      { type: "improve", text: "\ud83e\uddea New UI: the who's-here widget can show avatars and pronouns (widget options), and tapping an alter now opens their check-in panel \u2014 feelings, symptoms, and a note for their current session \u2014 right from the widget. A setting switches the tap back to opening their profile." },
      { type: "fix", text: "\ud83e\uddea New UI: dragging along the fronting-level spectrum no longer highlights text on the page behind it." },
      { type: "feature", text: "New opt-in: fronting levels. Define your own closeness-to-front spectrum (Fronting / Close / Nearby / Observing by default, fully editable) and set a level per alter — from the Set Fronters window, an alter's panel, or (new UI) press-and-hold an alter in the who's-here widget and drag along the spectrum. Levels marked \"doesn't count as fronting time\" stay out of analytics and reports. Settings \u2192 Tracking setup." },
      { type: "fix", text: "\ud83e\uddea Fixed the new UI switching itself on: adjusting display-option sliders (including from the classic Appearance page) silently opted you in. Display tweaks no longer touch the on/off switch." },
      { type: "improve", text: "\ud83e\uddea New UI: press and hold an empty spot on the home screen to enter edit mode \u2014 the same gesture as a phone homescreen. Scrolling or pressing a widget won't trigger it." },
      { type: "fix", text: "🧪 New UI: widget display settings — text size, text color, border, background, shadow, accent — now actually apply on every widget. The breathing widget (and app tiles, folders, quick links, headings) ignored most of them before." },
      { type: "improve", text: "Creating a to-do or a plan now runs through one shared path from every surface — the quick rows on the bulletin board, the full task form, and the activity planner all agree on what gets saved. Fixes a quiet inconsistency where a quick plan set for earlier today was treated as already done instead of still planned." },
      { type: "improve", text: "🧪 New UI: the tour's \"your home screen is a widget board\" section now comes first while the new UI is on." },
      { type: "improve", text: "🧪 New UI: the feature tour now covers it — a New UI section walks through the widget board, editing, adding widgets, styling and quick actions, and steps describing classic-only chrome are skipped while the new UI is on." },
      { type: "fix", text: "Daily-task check-offs write through one shared path now, from every surface — fixing two quiet XP bugs (totals could inflate from the quick-actions menu and shrink from the pinned widget)." },
      { type: "feature", text: "To-dos and plans that are linked finally talk to each other: ticking the to-do resolves its plan, and marking the plan done or partial completes the to-do. Skipping or cancelling a plan leaves the to-do alone." },
      { type: "feature", text: "\"Plans needing review\" gains a Tomorrow button on every plan and a \"Carry all to tomorrow\" action — bullet-journal style migration instead of forcing a verdict. Carrying a plan moves its linked to-do's due date with it." },
      { type: "improve", text: "The quick-action \"Start Activity\" and \"Log Activity\" are one modal now — the Active/Log toggle flips modes in place instead of swapping you into a different-looking popup, and the title follows the mode." },
      { type: "improve", text: "🧪 New UI: the top-bar settings button is now the same page-aware menu as the classic UI — \"Edit home screen\" and \"Display options\" are one tap away from any page, with \"All settings\" underneath." },
      { type: "feature", text: "Breathing exercises can be slowed down (or sped up) with a new Pace setting — Quicker to Very slow — in the breathing widget's options. The counts stay the same; they just elapse at your pace." },
      { type: "improve", text: "🧪 New UI: in-widget pickers (breathing technique, journal switchers, the board picker) are proper searchable selects instead of rows of pills — usable no matter how many options a large system accumulates." },
      { type: "improve", text: "🧪 New UI: the breathing widget is now the guided animation itself — no setup screen, no rounds. Tap the circle to start or stop, or set it to always run. It scales with the widget instead of cropping, and the technique can be switched right on the widget (or in its options in minimal view)." },
      { type: "fix", text: "🧪 New UI: per-widget borders, shadows, backgrounds and inner spacing actually render now — they were being painted onto an invisible wrapper instead of the widget's box. App shortcuts take the same frame, wrapping the icon and name together." },
      { type: "improve", text: "🧪 New UI: display controls are woven into Appearance where they belong — spacing with the size controls, highlight colour with Theme, corner radius and border width with Corner style, bars and the apps button under Layout. No more duplicate-looking sections." },
      { type: "fix", text: "🧪 New UI: the fronting-panel widget no longer carries the status-note bar — status entry is its own widget. Widgets are building blocks, not copies of the old dashboard." },
    ],
  },
  {
    date: "August 2, 2026",
    version: "0.111.2",
    changes: [
      { type: "improve", text: "🧪 New UI: Display options and Settings → Appearance are now ONE surface — the new-UI controls live inside Appearance, and the top-bar sheet opens that same integrated panel. No more \"everything else\" split." },
      { type: "fix", text: "🧪 New UI: Reset display options now also resets the app-wide text size — resetting actually un-does an accidental text-size change. Widget scrollbars follow the app's hidden-scrollbar style instead of the browser default." },
      { type: "feature", text: "🧪 New UI: a \"Reset display options\" button restores bars, colours, sizes, the dock position and the apps button to defaults — your layout, widgets, saved styles and themes are untouched." },
      { type: "fix", text: "The \"Continue setup\" notice no longer floats on top of open panels, where closing it could press the controls underneath — it steps aside while any panel is open." },
      { type: "improve", text: "🧪 New UI: Display options is reorganized into tidy sections that open one at a time, and every slider has −/+ buttons for precise steps — no more settings changing themselves while you scroll the menu. The quick-actions handle now has its line on both sides of the arrow." },
      { type: "feature", text: "🧪 New UI: the apps list is reorganizable phone-style — hold any icon to enter edit mode, drag to reorder, drop apps onto folders, make folders with the New-folder tile, and add from inside a folder with its + button. This replaces the old Organize screen." },
      { type: "feature", text: "🧪 New UI: the Apps button can open the classic sidebar instead of the app grid (Display options → \"Apps button opens\")." },
      { type: "feature", text: "🧪 New UI: a chat-channel widget — read and send in a system-chat channel right on the home screen, with the full composer (signing, mentions, whispers, formatting)." },
      { type: "feature", text: "🧪 New UI: poll widgets — live results bars for a poll you pick, and a Start-a-poll button that opens the real composer. Quick links can now also point at journals, members and groups." },
      { type: "improve", text: "🧪 New UI: app shortcuts have a third look — the colourful catalogue icon with the name, which pairs with per-widget borders and background images." },
      { type: "feature", text: "🧪 New UI: eight new widgets — the classic fronting panel, pinned members, a member list scoped to one group/subsystem, plans, recent activities, one-tap sleep start/wake, inline guided breathing, quick-links tiles, and polls." },
      { type: "improve", text: "🧪 New UI: the widget picker is searchable, organized by app area, and every card can cycle Minimal/Normal/Expanded right on its preview." },
      { type: "fix", text: "🧪 New UI: \"Back to classic\" while editing actually returns to the classic UI now, and widgets are inert while editing so moving one can't accidentally trigger it." },
      { type: "fix", text: "🧪 New UI: the floating quick-actions dock can't get trapped behind the bottom bar any more, and dragging it to the top or bottom edge turns it into a horizontal bar." },
      { type: "fix", text: "🧪 New UI: page dots show every page (others at low opacity), sliders no longer change while you scroll past them, the Display-options sample starts collapsed, and the bulletin board page is just the board." },
    ],
  },
  {
    date: "August 1, 2026",
    version: "0.109.1",
    changes: [
      { type: "fix", text: "🧪 New UI: \"Switch\" in the Who's-here widget (and the Front quick action) actually opens the switch picker now — it was firing an event only the classic dashboard listened for." },
      { type: "improve", text: "🧪 New UI: the Apps button in the top-left shows the Oceans Symphony logo by default (your own image still wins if you set one)." },
      { type: "improve", text: "🧪 New UI: the Apps button now lives in the top-left corner (like the classic sidebar), works from any page, and its icon can be a picture of your choosing (Display options → Apps button icon). Editing the home screen moved into Display options, so the canvas has no floating buttons and no dead band at the top." },
      { type: "feature", text: "🧪 New UI: the collapsed quick-actions bubble (and the floating bar, via its grip) can be held and dragged to any spot on either edge — it snaps to the nearer side, remembers its place, and can never end up off screen." },
      { type: "improve", text: "🧪 New UI: the floating support bubble no longer doubles up with the Support button in quick actions. If you hide quick actions, the bubble comes back — there is always a support entry on screen." },
      { type: "improve", text: "🧪 New UI: the bulletin-board widget is just the board now — the quick-task and quick-plan rows and the planned-events strip are gone (they live in quick actions). It can also carry group boards: pick them under \"Boards\" and flip between them with arrows." },
      { type: "improve", text: "Quick actions: starting a symptom or habit can now also log a past episode with its own end time — \"Active now\" stays the default. (Activities already offered both.)" },
      { type: "improve", text: "🧪 New UI: less dead space at the top of the home screen — the Apps and edit buttons are smaller and sit tighter to the corner." },
      { type: "fix", text: "🧪 New UI: dragging widgets in edit mode works properly on touch again — hold, then move in any direction — and the page scrolls normally, both in edit mode and out of it. Widgets with lots of content no longer swallow scroll gestures." },
      { type: "feature", text: "🧪 New UI: a Notebook widget — write straight onto the home screen and save it as a journal entry into whichever journal you pick. Half-written text survives closing the app." },
      { type: "feature", text: "🧪 New UI: the full bulletin board is back as a widget — post, sign, comment, react and vote right on the home screen, exactly like the board page." },
      { type: "improve", text: "🧪 New UI: a widget's options panel now shows the widget live at the top (collapsible), and has the same Peek button as Display options — the panel shrinks, the dimming lifts, and the widget scrolls into view so you watch it change as you adjust." },
      { type: "feature", text: "🧪 New UI: the Add-widget list now shows each widget live with your real data, like a phone's widget picker. Tap one to preview its Minimal/Normal/Expanded versions, try a style — including your own saved styles — and add it already set up that way." },
      { type: "feature", text: "🧪 New UI: quick actions can now live where you want them — behind the bottom handle, as a floating bar stuck to either screen edge, or as a bubble that opens when tapped. Pick in Display options." },
      { type: "fix", text: "🧪 New UI: pop-ups now follow the corner radius and the other whole-app settings — panels, dialogs and menus were ignoring them." },
      { type: "improve", text: "🧪 New UI: Peek now shows a short panel of the actual settings instead of the sample, so you can keep adjusting while watching the real app change above it. The sample can also be collapsed out of the way, and stays collapsed until you want it back." },
      { type: "improve", text: "🧪 New UI: Display options now shows a live sample at the top — a card, buttons, an input and the bars — so you can see each change as you make it. A Peek button shrinks the panel and lifts the dimming so you can watch the real app change too." },
      { type: "fix", text: "🧪 New UI: the corner radius slider now actually rounds (or squares) the whole app — cards, rows, buttons, inputs, banners and avatars. Deliberately round things like status dots and pills stay round." },
      { type: "improve", text: "🧪 New UI: Display options now change the WHOLE app, not just the bars — highlight colour, corner radius, border width and spacing reach every card, button, input and dialog on every page. Anything you have styled individually keeps its own look." },
      { type: "fix", text: "🧪 New UI: fixed a crash when opening edit mode on the home screen." },
      { type: "feature", text: "🧪 New UI: a journal widget you read a page at a time — one entry per page, arrows to turn back and forward, a switcher for which journal you're in, and a button to start a new page." },
      { type: "feature", text: "🧪 New UI: save any widget's look as your own named style, then apply it to other widgets. Your styles live beside your layout, so they travel with backups." },
      { type: "feature", text: "🧪 New UI: much deeper per-widget styling — background colour or image, text colour, inner spacing, border colour and style, shadows, and a box for your own CSS if you want to go further." },
      { type: "improve", text: "🧪 New UI: the \"Running\" widget is now \"Active\" and names what is actually running — the activity, symptom or sleep — with how long it has been going." },
      { type: "feature", text: "🧪 New UI: the Status widget can write a new status note itself, so you don't have to leave the home screen to set one." },
      { type: "fix", text: "🧪 New UI: making a widget smaller now actually makes it smaller — the box is the size you set and the contents scroll inside it. Setting a widget's corners to 0 squares it off properly, and widgets you resize look resized instead of leaving empty space." },
      { type: "fix", text: "🧪 New UI: in free layout, dragging a widget up or down no longer stops dead after you pick it up. Dragging near the top or bottom of the screen now scrolls the page." },
      { type: "improve", text: "🧪 New UI: colour controls use the app's own colour picker instead of the browser's, and the per-widget font picker is searchable. Today now separates \"Planned\" from \"Due today\"." },
    ],
  },
  {
    date: "July 31, 2026",
    version: "0.100.2",
    changes: [
      { type: "feature", text: "🧪 New UI: folders on the page — a tile that holds any set of apps and opens to show them. Add it from Add widget → Navigation, then pick its apps in the widget's options." },
      { type: "fix", text: "🧪 Free layout: widgets no longer spill over each other. Each one is sized to what it holds, and anything that still doesn't fit scrolls inside its own box. Resize one yourself and it keeps the size you gave it." },
      { type: "fix", text: "🧪 New UI: widgets on a free-layout page no longer sit on top of each other — move or grow one and the others step down out of its way, keeping their own size and column. Layouts that were already overlapping are untangled on open." },
      { type: "feature", text: "🧪 New UI: free layout — switch a page to \"Free\" in edit mode and put each widget exactly where you want it, gaps and all, instead of having them pack together." },
      { type: "improve", text: "🧪 New UI: the corner-radius slider now curves the whole app, and any single widget can override the look on its own — font, corners, border, text size, highlight colour." },
      { type: "improve", text: "🧪 New UI: no more red X on every widget — hold one and drag it onto \"Drop to remove\", or use Remove inside its options. Style presets are tucked behind a dropdown instead of filling the options panel." },
      { type: "feature", text: "🧪 New UI: the header widget can set your system's picture, and the desktop rail is grouped by section, can sit on either side, and can show quick actions as icons only." },
      { type: "fix", text: "The wave animation in the header shows on desktop again — it was being hidden on any wide screen, not just phones held sideways." },
      { type: "feature", text: "🧪 New UI: wide screens get a proper desktop view — a side rail with all your pages instead of a stretched phone bar, and the home screen keeps a separate arrangement for desktop." },
      { type: "feature", text: "🧪 New UI: lots of new widgets — a header for your own name and picture, a member list, journal, to-dos, sleep, board and reminders — plus headings, text, dividers and spacers so you can lay pages out yourself." },
      { type: "improve", text: "🧪 New UI: Display options now contains everything Appearance does — themes, colours, fonts, sizes and navigation — in one place." },
      { type: "fix", text: "🧪 New UI: the search button in the top bar opens search again." },
      { type: "fix", text: "Widget options: text you type into a widget's options is saved even if you close the panel with Escape." },
      { type: "feature", text: "🧪 New UI: the wave animation is back in the header." },
      { type: "feature", text: "🧪 New UI: quick actions now sit behind a slim handle above the bottom buttons — tap or swipe it up to show them, down to hide." },
      { type: "improve", text: "🧪 New UI: the bottom buttons are yours to choose — they follow the same Settings → Appearance → Navigation setup as the classic bar." },
      { type: "improve", text: "Groundwork for other languages: the new UI's text is now translatable, and a language picker appears as soon as a translation is available." },
    ],
  },
  {
    date: "July 30, 2026",
    version: "0.97.0",
    changes: [
      { type: "feature", text: "🧪 New UI: the home screen is a customizable widget board again — arrange, resize and page it exactly like before — but the widgets themselves are rebuilt in the new design. Its layout is stored separately, so your old experimental homescreen arrangement is untouched." },
      { type: "fix", text: "The \"Continue setup\" chip no longer hides behind the bottom tab bar or under the floating support bubble — its Open and dismiss buttons are reachable again on phones and tablets." },
      { type: "feature", text: "🧪 A rebuilt UI is in progress behind an opt-in toggle (Settings → Appearance → Dashboard layout → \"New UI\"). It is early and changes often — the normal app is untouched unless you switch it on, and switching back is instant." },
      { type: "feature", text: "Importing now shows an \"Overlapping records\" review when a record differs between this device and the backup: see both versions with their edit times, keep the automatic pick (newer wins) or flip any record to the other version — including restoring things a deletion-sync removed." },
      { type: "feature", text: "Two-device sync via backups: edits made on both your phone AND computer now merge cleanly — newer edits win per record, and a new \"Also sync deletions\" option (in the import mode picker) removes records you deleted on the other device instead of resurrecting them. To fully sync, import in both directions. Recovering old data still works: leave the deletion option off." },
      { type: "fix", text: "Sync: settings and closed session edits from another device now actually arrive on import (they were previously always ignored in favor of the local copy)." },
      { type: "fix", text: "Backups: importing a backup now brings everything over in ONE pass. Several silent failure paths (images aborting partway, data written after media, out-of-order saves, settings from newer app versions being dropped) meant the same file could need multiple imports — all fixed, and the import now tells you exactly what was restored and what failed instead of always claiming success." },
      { type: "feature", text: "Friends can move with you to a new device: a new opt-in checkbox in Advanced export includes your Friends identity and encryption keys, and importing it shows a confirmation naming whose identity it is before anything is applied. Treat that file like a password." },
      { type: "fix", text: "Privacy: automatic backups no longer include your Friends sign-in secret, and importing any backup that contains one (including old files) now asks before using it — it can never be adopted silently." },
      { type: "fix", text: "Backups: the image library's names, folders, and owners now export with manual backups (previously only the images themselves transferred, so the library came back empty)." },
      { type: "fix", text: "Safety Plan: the Warning Signs section can be expanded again (it was stuck closed)." },
    ],
  },
  {
    date: "July 29, 2026",
    version: "0.94.1",
    changes: [
      { type: "improve", text: "iOS app: real app icon and splash screen (made from the app logo) instead of the placeholder art." },
      { type: "fix", text: "Completing a to-do from a dashboard pin now records the completion time, so it counts for daily-task triggers, the timeline, and analytics." },
      { type: "improve", text: "The Log Activity modal got the same clean-up as Plan Activity: grouped When / What / Details sections, the live \"Active — end later\" timer as a compact pill next to When, and fronting / company / notes tucked behind small \"+\" chips until needed. Everything works exactly as before." },
      { type: "improve", text: "The editor toolbar's web-link button now asks for display text along with the URL — no more links that can only show the raw address. Works everywhere the toolbar appears (bios, bulletins, comments, chat, journals)." },
    ],
  },
  {
    date: "July 27, 2026",
    version: "0.89.2",
    changes: [
      { type: "fix", text: "iOS app: images on the inner world map (location backgrounds, map images) and in profile bios now display." },
      { type: "fix", text: "Sidebar menu: the bottom entries (like System Map) no longer get cut off behind the home indicator on iPhone/iPad." },
      { type: "fix", text: "iOS app: avatars and saved images now show up instead of broken-image placeholders." },
      { type: "fix", text: "iOS app: avatars and saved images now show up instead of broken-image placeholders." },
    ],
  },
  {
    date: "July 24, 2026",
    version: "0.88.9",
    changes: [
      { type: "fix", text: "The sidebar now opens from the menu button on tablets in portrait. The slide-in drawer was hidden above phone width while the menu button stayed visible up to desktop width, so portrait tablets had a button that opened an invisible drawer." },
      { type: "fix", text: "Editing a base term in the terminology preview while a preset was selected no longer blanks the other terms (e.g. changing Front on the Parts preset wiped System/Alter/Switch from the display). The Parts (IFS) preset also now uses \"influence\" properly — influencing / influencer / influences all spell correctly instead of the old \"influenc\" stub." },
      { type: "improve", text: "Activity Tracker header clean-up: a new Today button jumps back to the current week/month/year, the date arrows + view switcher share one calendar toolbar below the tabs, Log Activity is now the highlighted primary action, and Manage Activities became a small gear icon next to the page title." },
      { type: "feature", text: "Typing a plan title that matches one of your activities (e.g. \"work\") now offers a one-tap \"Use activity 'work' instead\" suggestion — or dismiss it with the ✕ to keep the word as a plain title." },
      { type: "feature", text: "New \"Notifications & reminders\" step in the Setup checklist — allow notification permission, turn on plan reminders, and jump to the Reminders page, all in one place." },
      { type: "improve", text: "The Plan Activity modal can now turn plan reminders on right there (it also asks for notification permission) — no more detour to Settings when they're off." },
      { type: "improve", text: "The Plan Activity modal got a clean-up: title first, grouped When / What / Details / Options sections, and rarely-used fields (location, to-do link, who it's for, notes) tucked behind small \"+\" chips until you need them — the default modal is about a third of its old height. \"Quick plan\" is now a compact \"No specific time\" toggle next to the When header. Everything works exactly as before." },
      { type: "feature", text: "Two one-tap image exports under Advanced → \"Images only\": an images-only backup (importable on another device — pairs with the data-only safety net) and \"Images as .zip\" (every stored image as plain files you can open anywhere)." },
      { type: "fix", text: "Importing a backup with \"Update & Add New\" (formerly \"Add New\") now actually updates existing records when the backup's copy is newer — avatars, roles, tags, and bios edited on your computer finally arrive on your phone. Your more-recent local edits always win, and nothing is ever deleted. (This was why pfps wouldn't transfer: the old merge silently skipped every record that already existed.)" },
      { type: "improve", text: "The preferences comfort scale now uses flat line icons (broken heart / thumbs down / dash / thumbs up / heart) tinted by level, instead of emojis — in the editor, on profiles, and on friends' shared chips." },
      { type: "improve", text: "Alter profile edit clean-up: the Profile style → Header section starts collapsed, the redundant \"Pin to the top\" checkbox is gone (the pin icon in the header does the same and saves instantly), Role and First appearance share a row, and the Advanced preferences drawer is now available in the profile's own edit mode too — not just the edit pop-up." },
      { type: "improve", text: "The image picker now shows each alter's avatar/background pool as a \"👤 Name\" folder — listed first — so you can pick an avatar straight from your pool." },
      { type: "feature", text: "Preferences & boundaries — a pronouns.cc-style advanced mode for each alter. Under Edit → Pronouns → Advanced, add pronoun sets, names/nicknames, and terms/compliments, each rated 💔 hate → ❤️ love. They show as comfort-tinted chips on the profile, and a new Friends setting lets each fronter share name only, name + pronouns & preferences, or pronouns & preferences instead of the name." },
      { type: "fix", text: "The star (save as frequent item) and delete buttons on shopping-list rows are now always visible on phones — they were hidden behind a mouse-hover effect that touch screens can't trigger. Desktop keeps the tidy hover-reveal." },
      { type: "feature", text: "The Grocery List grew into a general list tool. Lists now have a type — 🛒 Shopping (the full purchased / ran-out / frequent-items behaviour), 🎁 Wishlist, or 📋 Checklist (simple check-offs) — and encrypted lists can optionally belong to someone, so each alter can keep their own wishlist. The list switcher shows each list's type and owner at a glance." },
      { type: "feature", text: "Folders in the Asset Library can now be assigned to specific alters as owners. Each user-created folder gets a small people-icon button in its header — tap it to pick one or more alters. Once any folder has owners, an \"All owners / <alter>\" filter row appears at the top of the library so you can narrow to just one alter's folders (their mini asset library). Ownership is optional and never auto-assigned. Renaming a folder carries the ownership with it." },
      { type: "feature", text: "Avatar & background image pools can now be linked to an Asset Library folder — anything you add to that folder (from anywhere in the app) is instantly part of the pool. \"Pick from library\" is also available inside the pool manager itself, so you can pull in images you've already uploaded without re-uploading. Unlinked pools work exactly as before." },
      { type: "fix", text: "The setup checklist now shows your custom terminology immediately after you save it in the terminology step (e.g. \"Parts setup\" if you picked Parts, not a stale \"Headmates setup\" from a preset you tried earlier). The Guide now waits for the settings refetch to finish before advancing, so downstream steps read the new terms — not the old cache." },
      { type: "fix", text: "Edits made on a return visit to the Setup guide's terminology step now actually save. Previously, once you'd saved terms once, hitting \"Continue\" (the renamed Save button) short-circuited and just advanced — subsequent edits were silently discarded. Button is back to \"Save & continue\" every visit; a save always fires." },
      { type: "improve", text: "Preview base-term edits are now surgical — changing System from \"abc\" to \"bca\" leaves the plural \"abcs\" alone. Only edits in the top-four \"Custom terms\" inputs regenerate the plurals / gerunds / agents downstream." },
      { type: "improve", text: "Every word in the terminology preview is now individually tap-editable — including plurals. Support for irregular plurals like child → children, person → people (previously the app just stuck an \"s\" on the end). Base terms auto-switch you into Custom terms when you tap them, so you can go from a preset to a one-word customisation without touching the Custom button first." },
      { type: "improve", text: "Word-form overrides moved into the terminology preview itself — tap the pencil icon on the preview panel, then tap any highlighted word (fronting, fronter, switching) to edit it inline. Replaces the old \"Advanced word forms\" collapsible drawer." },
      { type: "fix", text: "Terminology setup now surfaces an error toast if the save actually fails, and keeps you on the same step instead of silently advancing — the source of \"it doesn't save on my phone but works in the browser\" was silent throws that let the guide move on while the terms were never written." },
      { type: "improve", text: "Re-opening the terminology step in the Setup guide now pre-fills the base terms + Advanced overrides from what you already saved, instead of showing a blank preset." },
      { type: "fix", text: "Importing a backup in \"Add new\" mode no longer changes who's currently fronting. Incoming active-front sessions come in as historical rows when you already have someone fronting, so an accidental/wrong-file import can't silently reassign your current front." },
      { type: "improve", text: "Combined the top-right Setup and Tour pills into a single help icon (?) with a dropdown menu — less touch-crowded, and a small primary dot on the icon still signals when setup isn't finished." },
      { type: "improve", text: "\"Back up first\" on the storage-optimisation popup now opens the backup export panel directly on top of the popup, instead of navigating away to Settings — save your backup, close the panel, and \"Convert now\" is right there waiting." },
      { type: "feature", text: "Optimised image storage. Avatars, banners, and custom fonts are now stored as compact binary blobs instead of base64 text — about 25% less disk space, faster to read, and easier on memory (this is the underlying fix for the backup-crash class of bug). Existing installs will see a one-time \"Optimising image storage\" popup that explains the change, nudges you to save a fresh backup first, and runs the conversion with a progress bar." },
      { type: "fix", text: "Card-style buttons (\"Save to device\", \"Share or send elsewhere\", and similar rows across Settings, backup / export, and onboarding) no longer clip their descriptions off the right edge when the description is long or the app's font size is large. Descriptions now wrap onto multiple lines cleanly." },
      { type: "fix", text: "Fixed the backup crash: exporting a backup no longer freezes or force-closes the app on devices with lots of alter avatars. If your images and fonts are too big for one file, the app now automatically saves everything except them — a new \"Save data-only backup (safety net)\" button also lets you pick that path manually." },
    ],
  },
  {
    date: "July 23, 2026",
    version: "0.86.2",
    changes: [
      { type: "feature", text: "Import from Plural Star — the unified importer now recognises Plural Star exports (.json and .zip). Brings in alters, groups (with subsystem hierarchy), custom fields, front history, current front, journal entries, noteboard messages, and relationships. Avatars from the .zip's media folder or the .json's inline data URIs are stored in local image storage. Auto-detected — just pick the file in Settings → Data & Privacy → Import." },
      { type: "feature", text: "The catalogue upgrade card also detects custom items you created that happen to match preset names (\"Anxiety\", \"Depression\", etc.) and offers to link each one to its preset equivalent — the row stays yours (label, colour, hides preserved, still marked custom) but gains preset features like bundle grouping and direction-aware charts. Each row has its own checkbox so you can keep any you deliberately want to stay free-form." },
      { type: "feature", text: "New \"Update to the new preset packs?\" card on Manage Check-In (Symptoms / Habits / Context tabs) for users still on the older flat catalogue. Pick which preset packs to add, preview which of your existing items will be merged with the new equivalents (history preserved — the row keeps its id so every check-in still points at it), then Apply. Dismiss to keep the old list as-is." },
      { type: "improve", text: "Renamed the Setup checklist's \"Continue to the guide\" button to \"Complete setup!\" — it marks the end of setup and starts the \"About the app\" walkthrough." },
      { type: "improve", text: "Renamed the top-right \"Guide\" pill to \"Setup\" — the modal it opens is the setup flow, and the neighbouring \"Tour\" pill is the actual walkthrough." },
      { type: "improve", text: "Renamed the tracking preset \"Thoughts or urges that don't feel like mine\" to \"'Not-me' urges / thoughts\" — shorter, less easily truncated in the picker. Existing installs get the rename applied automatically on next boot." },
      { type: "improve", text: "\"You're all set!\" page now highlights the Dive in button (it's the recommended path — setup is done) and renames Next → Read more so it's clearer that the rest of the guide is optional." },
      { type: "fix", text: "Manage Tasks now shows all four sections (Daily / Weekly / Monthly / Yearly) even when empty, so you can add tasks at any frequency. Previously only Daily rendered until a weekly/monthly/yearly task already existed." },
      { type: "fix", text: "Creating a new system no longer inherits the previous system's Setup progress — the setup checklist, \"onboarding done\" flag, dashboard \"Continue setup\" chip dismissal, and bundle-choice gate are now per-system, so each system starts its own onboarding from scratch." },
      { type: "improve", text: "The Setup → Daily & recurring tasks step now lists every default task with its title, description, XP and Auto/Manual badge. Tick the ones you want and tap Add — already-added ones show \"✓ Added\". A \"Create / edit custom\" button opens the full task manager inline." },
    ],
  },
  {
    date: "July 22, 2026",
    changes: [
      { type: "feature", text: "New \"Daily & recurring tasks\" item in the Setup checklist — one tap adds the default daily tasks, or open the full task manager." },
      { type: "improve", text: "Symptom edit and Add-symptom forms now use the same ↑ good / ↑ bad toggle button as the Diary card fields — no more hidden checkbox. The redundant \"higher values are better\" checkbox in the Diary Add-field form is removed (each field already has its own toggle after adding)." },
      { type: "feature", text: "The Activity setup step now offers preset packs: Productive → Work / Studying / Cleaning …, Recreation → Watching TV / Games / Reading …, Self-care, Movement, Social, Coping & wellness, Creative, Rest. Tick what fits, tap Add, and the categories + sub-activities are created for you." },
      { type: "feature", text: "The Setup → Backups & optional encryption section can now enable password encryption right there — set a password inline instead of leaving the guide for Settings." },
      { type: "fix", text: "Setup checklist descriptions no longer get truncated with \"…\" — full text wraps and is readable." },
      { type: "improve", text: "The built-in emotions list now groups by sub-category — Good splits into Happy / Strong / Peaceful, Bad into Sad / Angry / Fearful, Body & Nervous System into Calm / Flight / Fight / Freeze / Collapse — instead of one long flat wall of pills." },
      { type: "improve", text: "Setup restructured again: one Welcome page, then Terminology, then a single Setup page (tracking, emotions, activities, backups & encryption all live inside). Backups is now highlighted as \"Important\" so it's harder to miss." },
      { type: "improve", text: "Activity setup now lets you add activities and sub-activities right inside the Guide instead of only sending you to the tracker." },
      { type: "improve", text: "Guide page dots now only show for the current phase — no more 20 dots in a row that hid the setup ones." },
      { type: "improve", text: "Transition page simplified — just a \"you're all set\" moment with Dive in / Next; the go-to-alters and open-check-in-manager buttons moved into the Setup checklist where they belong." },
      { type: "improve", text: "Setup is now a checklist you can leave and come back to. After Choose what to track, the Guide shows a hub of the remaining setup (alters or import, tracking tuning, activity tracker, backups & encryption) — tick items in any order, and a small \"Continue setup\" chip on the dashboard lets you jump back in until they're done." },
      { type: "improve", text: "Terminology setup is now a page inside the Guide (page 2) instead of a separate pop-up before it, and the welcome page updates its copy." },
      { type: "improve", text: "Migraine/headache is now a rating-type symptom, so it can be logged with severity (and started as an active session) instead of just \"happened\"." },
      { type: "improve", text: "Setup in the Guide is now honestly labeled: the first four pages read \"Welcome\", the actual setup is only 3 pages (\"Setup · 1/3\" → \"3/3\"), and everything after is \"About the app\"." },
      { type: "feature", text: "New \"You're all set!\" transition page after setup lets you jump straight to the alters page, open the check-in manager, or keep browsing the guide. The alters-page checkbox moved here." },
      { type: "improve", text: "The Quick Check-In modal's tooltip on its check-in-manager icon now says \"Open check-in manager\" so it's easier to find." },
      { type: "improve", text: "The Guide now shows where setup ends — a small label reads \"Setup · 3/7\" until you've finished the setup pages, then flips to \"About the app · 1/12\". A tiny divider in the dot row makes the split visible at a glance." },
      { type: "improve", text: "Setup is now integrated into the Guide itself — welcome & disclaimer first, then the Guide walks you through your alters, the Quick Check-In (with a short list of its sections), choosing what to track, emotions, backups, and the rest of the app. Same Guide re-opens from the Home screen's Guide button any time." },
      { type: "improve", text: "The Emotions step in the Guide (and Settings → Custom Emotions) now lets you add a new custom emotion and pick its category in one go, instead of having to go into the check-in picker." },
      { type: "improve", text: "Setup redesigned: terminology is the first thing you see, then the app itself appears with a small pop-up offering an optional guided setup. Everything is styled to match the app's Guide." },
      { type: "improve", text: "The guided setup ends on a merged \"Your alters & fronting\" step (after backups), where you can jump straight to the alters page." },
      { type: "fix", text: "You can now untick preset symptoms/habits you don't want — the picker no longer locks them in after adding, and unticking one already in your list quietly archives it (history stays)." },
      { type: "improve", text: "Adding a custom emotion now lets you pick its category at the same time — no more two-step trip to the emotions manager." },
      { type: "fix", text: "Guided setup no longer hides its Continue button under the phone's navigation bar or the app's own bottom bar." },
      { type: "fix", text: "Creating a second system works again — the data-protection guard no longer mistakes your existing system for endangered data, and brand-new systems now get the guided setup." },
      { type: "improve", text: "Analytics stay useful without fronting history: a new \"Symptoms by alter\" view builds from who each check-in was assigned to, and the Fronting tab now explains itself kindly instead of showing empty charts when there's no front data." },
      { type: "feature", text: "A new guided setup replaces the old first-run pop-ups: welcome & privacy, a Quick Check-In intro, terminology, an Express-or-Customize tracking setup (pick your packs and emotions), and backups — every step skippable." },
      { type: "feature", text: "Setup can be replayed any time from Settings → About & help → \"Re-run setup\". It never deletes or changes existing data." },
      { type: "fix", text: "\"Delete All Local Data\" now also resets the disclaimer acknowledgement, so a fresh start really starts fresh." },
      { type: "feature", text: "Emotions and symptoms in the Quick Check-In can now be assigned to specific alters — one alter can be anxious while another is excited. Everything still defaults to whoever's fronting." },
      { type: "fix", text: "Symptom logs now record who they belong to, so per-alter symptom analytics finally show data (that section was silently always empty)." },
      { type: "improve", text: "Your distressing-emotion choices now ride along in backups and restores (they were stuck on one device before), and the default list finally covers the sad, angry, and shut-down emotions it was missing." },
      { type: "feature", text: "The four emotion categories can now be renamed — \"Good\" can become \"Positive\", or whatever fits. Settings → Tracking setup → Emotions → Rename categories." },
      { type: "improve", text: "Saying yes to the support prompt after a hard check-in now opens the grounding state check with your answers already selected — no re-answering what you just logged." },
      { type: "improve", text: "Context items (stress, routine breaks…) now have their own tab in the check-in and the Check-in manager, instead of mixing into the symptom list." },
      { type: "feature", text: "New \"Browse presets\" catalogue in the Check-in manager — opt-in packs like Dissociation, Trauma responses, Focus, Sensory, and Daily care, written for how dissociative systems actually track. New systems start from these instead of the old list." },
      { type: "feature", text: "Overall mood and Energy can now use a two-ended −2..+2 scale with a real neutral midpoint, instead of forcing a one-way 0–5." },
      { type: "improve", text: "Context items (like work stress) now sit under their own divider in check-ins — logged the same way, but treated as context in analytics rather than scored like symptoms." },
      { type: "improve", text: "Symptom rating buttons now explain themselves — each number shows its meaning (None / Mild / … / Extreme), and \"—\" is clearly \"skip, no answer\"." },
      { type: "improve", text: "Rating a symptom 0 now shows as \"none\" in logs and the timeline instead of looking like a real episode — recording a good moment no longer reads like a bad one." },
      { type: "improve", text: "Checked-but-unrated symptoms now count as mid-scale in report averages instead of being ignored, and stress items are treated as context rather than getting severity flags." },
      { type: "improve", text: "Security hardening: custom profile-page styles can no longer cover the app's own buttons or quietly load anything from the internet, and data arriving from friends is double-checked before it's shown." },
      { type: "improve", text: "Password-protected data now uses a much stronger lock. Existing encrypted data upgrades itself automatically the next time you unlock." },
    ],
  },
  {
    date: "July 16, 2026",
    version: "0.82.10",
    changes: [
      { type: "improve", text: "Every delete and discard confirmation now uses the app's own styled pop-up instead of the plain browser one." },
      { type: "fix", text: "More \"front\" and \"switch\" wording now follows your custom terms (Set Fronters toasts, alter-card actions, and more)." },
      { type: "fix", text: "Toggling a pinned daily task now reads the latest data first, avoiding a rare stale write." },
      { type: "improve", text: "A few plain alter dropdowns are now searchable, matching the rest of the app." },
      { type: "fix", text: "The app now tells you if a check-in or an image-folder rename couldn't fully save, instead of silently dropping data or falsely reporting success." },
      { type: "fix", text: "Small display fixes: task goal progress no longer shows \"NaN\", the activity tally now sorts by how often you do each activity, and weekly emotion charts start on Monday." },
      { type: "fix", text: "Changing who's primary no longer resets everyone's \"fronting since\" timer." },
      { type: "fix", text: "Bulletin reactions and poll votes are no longer occasionally dropped when tapped in quick succession." },
      { type: "fix", text: "Double-tapping Save no longer creates duplicate entries when logging activities, check-ins, tasks, or bulletins." },
      { type: "fix", text: "The friends list no longer disappears when you leave and come back to the app, and friends' fronting updates refresh more reliably." },
      { type: "fix", text: "Data recovery now searches more places for your data, and the Welcome screen can no longer overwrite data that's still recoverable." },
      { type: "fix", text: "Overdue plans no longer disappear from your plans list." },
      { type: "fix", text: "Emotion check-in no longer gets stuck if saving fails." },
      { type: "fix", text: "Fixed daily-task XP not dropping back down when you uncheck a pinned task." },
      { type: "fix", text: "\"Help me unblend\" no longer shows internal styling fields as questions." },
    ],
  },
  {
    date: "July 15, 2026",
    version: "0.82.6",
    changes: [
      {
        type: "fix",
        text: "Fixed friends seeing a frozen or empty view of your front after you lift a visibility restriction you'd set for them.",
      },
    ],
  },
  {
    date: "July 11, 2026",
    version: "0.82.5",
    changes: [
      {
        type: "feature",
        text: "New \"Find my data\" recovery tool (Settings → Data & privacy, and on the Welcome screen): if the app ever opens empty or to the wrong data, it lists every copy stored on your device and lets you switch back to yours.",
      },
      {
        type: "fix",
        text: "Fixed the sidebar vanishing on profile pages that use a custom background or theme.",
      },
      {
        type: "fix",
        text: "Added a safety net: if the app ever opens to an empty Welcome screen but your data is still on the device, it now finds it and offers to restore it instead of looking like everything was wiped.",
      },
    ],
  },
  {
    date: "July 9, 2026",
    changes: [
      {
        type: "feature",
        text: "Type ~ in any note or message to quick-log symptoms, feelings, company, or activities inline — an autocomplete helps you fill it in, and it turns into a chip when you save. e.g. \"~symptom:anxiety:3\".",
      },
      {
        type: "fix",
        text: "Bio animations now play on profile pages, and each profile's custom CSS stays scoped to that profile so it can't affect other profiles or the rest of the app.",
      },
      {
        type: "fix",
        text: "Preview Mode: the theme-showcase pages now actually swap the whole app palette when you front them.",
      },
      {
        type: "hotfix",
        text: "Hotfix: ~ quick-log now coexists with @mentions and signposts on the same line, and you can still add \":active\" after picking a multi-word activity/contact.",
      },
      {
        type: "feature",
        text: "Profile templates: the bio editor's new Templates button offers full-page designs (terminal, neon, night sky, character sheet…) and stackable modules (headers, likes/dislikes, skill bars, triggers & needs, dividers…) — pick one, then tap the dotted fields to fill it in.",
      },
      {
        type: "improve",
        text: "Leaner app startup: Preview Mode's example content and the template library now only load when you actually open them.",
      },
      {
        type: "feature",
        text: "Preview Mode: five new design-exploration profiles push the editors' limits — real tables, in-app link launchpads, mixed typography & colour, a drag-to-reorder Blocks playground, and a full custom page with its own header and background. Open Raw mode on any of them to copy the code.",
      },
      {
        type: "fix",
        text: "Your uploaded fonts now appear in the Profile style font pickers (header + page font), grouped under \"Your uploads\".",
      },
    ],
  },
  {
    date: "July 8, 2026",
    version: "0.80.2",
    changes: [
      {
        type: "improve",
        text: "Raw mode in the profile editor now has syntax highlighting — colour-coded tags, attributes, and strings — so hand-editing HTML/CSS is much easier to read.",
      },
      {
        type: "fix",
        text: "Fixed CSS animations in alter profiles rendering static — the Raw-mode <style> block (and its animations) was being stripped when displayed, so animated bios never moved. They now animate.",
      },
      {
        type: "feature",
        text: "Preview Mode redesign: the walkthrough pages are now sorted into folders (with a subsystem), link to each other so you can step through in order, and most are redesigned as rich \"designer examples\" that show off what a profile can look like.",
      },
      {
        type: "improve",
        text: "Activity details now show the date and who you were with (Company), plus a \"Log again\" button to quickly re-log the same thing.",
      },
      {
        type: "improve",
        text: "Quick Check-In has a settings icon in its header — a shortcut to choose which sections show.",
      },
      {
        type: "feature",
        text: "Quick Check-In: choose which sections appear (Feeling, Fronting, Activity, Company, Location…) under Manage Check-In → Sections. Renamed \"Who are you with?\" to \"Company\" and moved it next to Location.",
      },
      {
        type: "fix",
        text: "Quick Check-In: opening it straight to a section (like Location) no longer also pops open Feeling.",
      },
      {
        type: "fix",
        text: "Log Activity: fixed the start/end times getting out of order after toggling \"Active\" on and back off, and tidied the fronting / company pickers.",
      },
      {
        type: "feature",
        text: "Preview Mode rebuilt as one example system: every profile is a walkthrough of a feature, the whole app comes filled with example data so you can try things, and a few profiles show off what the profile editor can create. Your real data stays untouched. Settings → Preview Mode.",
      },
      {
        type: "feature",
        text: "New optional dashboard buttons next to Quick Check-In — \"Start Activity\" and \"Start Symptom\" let you mark something active right now in a couple of taps, without opening the Activity Tracker. Turn them on in Settings → Appearance → Layout → Dashboard.",
      },
      {
        type: "feature",
        text: "\"Start Activity\" can switch to \"Log activity instead\" for the full Log Activity form, and both it and the Activity Tracker's Log Activity now let you tag who you were with.",
      },
      {
        type: "feature",
        text: "New \"Who are you with?\" section in Quick Check-In and the Activity Tracker — mark contacts as currently with you, the same way you track who's fronting.",
      },
      {
        type: "fix",
        text: "Fixed a bug where briefly trying Preview Mode could leave one of its example reminders (like \"Morning meds\") scheduled as a real notification that kept firing after you left Preview Mode.",
      },
      {
        type: "fix",
        text: "\"See Your Data\" no longer tells you to look in the wrong section for the persistent-storage option, and no longer shows a false warning about it on the installed app (where it doesn't apply).",
      },
      {
        type: "improve",
        text: "The persistent-storage status and request button now also show in Settings → Data & Privacy → Storage & Encryption, not just under Automatic backups.",
      },
      {
        type: "feature",
        text: "Quick Actions can now do a lot more: start an activity, mark a contact as currently with you, start/end sleep, post a quick status, add a to-do, or jump straight to any page in the app — add them from Settings → Tracking setup → Quick actions.",
      },
      {
        type: "feature",
        text: "The Bulletin Board's \"Quick task\" and \"Quick plan\" composers can now also be turned into buttons next to Quick Check-In, so you can add a to-do or schedule a plan without scrolling to the bulletin board.",
      },
      {
        type: "improve",
        text: "The optional buttons next to Quick Check-In (Start Activity, Start Symptom, Quick Task, Quick Plan) each now have their own colour instead of all being grey.",
      },
    ],
  },
  {
    date: "July 7, 2026",
    version: "0.76.1",
    changes: [
      {
        type: "fix",
        text: "Fixed the sidebar on tablets and wider screens getting stuck part-way down, making Analytics and Map unreachable.",
      },
      {
        type: "fix",
        text: "Groups now has its own list/grid view toggle on the alters directory, independent from the alters section below it.",
      },
      {
        type: "feature",
        text: "You can now upload your own font file (.ttf/.otf/.woff/.woff2, 5MB max) instead of picking only from the built-in list — manage uploads from Settings → Appearance.",
      },
      {
        type: "feature",
        text: "New: \"See Your Data\" in Settings → Data & Privacy shows exactly what's stored on your device, category by category, with record counts and sizes — export or delete any one category on its own (deleting always backs that category up first).",
      },
      {
        type: "feature",
        text: "You can now upload multiple avatar or background images per alter and have the app rotate through them — randomly or in order — each time you reload. Set it up from the avatar/background editor; \"Manage pool images\" lets you upload and remove them.",
      },
      {
        type: "improve",
        text: "Tidied up the font row in Settings → Appearance — \"More fonts\" and \"Upload a font\" are now compact icons. Tap the ⓘ next to the download icon for what that font pack actually contains (it's 14 more English/Latin-style fonts, not other languages — those are already built in).",
      },
    ],
  },
  {
    date: "July 4, 2026",
    version: "0.73.13",
    changes: [
      {
        type: "fix",
        text: "Imported avatars (especially Simply Plural) were kept on the other app's server and vanished when it went offline. \"Cache Images for Offline\" (Settings → Data & privacy → Storage) now works on the app even for servers that block it, so it can actually save those pictures locally — and imports run it automatically.",
      },
      {
        type: "improve",
        text: "The dashboard insight card is now fully opt-in and off by default — nothing shows on the dashboard until you enable the experimental \"Dashboard insight spotlight\" toggle in Settings (with the other analytics preferences).",
      },
      {
        type: "feature",
        text: "Half-written entries are no longer lost: the quick check-in, journal editor, and bulletin composer now keep a draft if you close them or navigate away, and restore it when you come back. (Meetings and Learn reflections already did.)",
      },
      {
        type: "feature",
        text: "The analytics map can now collapse members into their groups or subsystems — pick how deep (immediate group, one level up, or all the way to the root), and tap a collapsed node to explore it.",
      },
      {
        type: "improve",
        text: "Hand-picking who's shown on the analytics map now uses the full member tree (organized by groups and subsystems) instead of a flat list.",
      },
      {
        type: "fix",
        text: "Duplicate \"checking in on the front\" popups no longer stack, and tapping a popup no longer closes whatever window you already had open.",
      },
      {
        type: "feature",
        text: "The analytics map now works for any size system: it shows your top members by front time (you choose how many), or switch to co-front ranking or hand-pick exactly who's displayed — all in the Filters & Display bar.",
      },
      {
        type: "improve",
        text: "Analytics map performance: faster lighter drawing for big systems and smooth panning.",
      },
      {
        type: "feature",
        text: "The classic front stats are back under Analytics → Fronting: the solo / primary / co-front / average bars, the daily stacked timeline, and the co-fronting deep dive.",
      },
      {
        type: "feature",
        text: "Front share can now count untracked time or show shares of tracked time only — a toggle on the card, remembered like the other analytics preferences.",
      },
      {
        type: "fix",
        text: "The Systems switcher no longer spills its buttons past the edge of the screen on phones.",
      },
      {
        type: "fix",
        text: "Imported groups no longer appear in reverse — imports keep the source app's order, and re-importing the same file repairs the order of groups from older imports.",
      },
      {
        type: "fix",
        text: "Ampersand import: folders/tags now come across as real groups with their members, instead of being dropped.",
      },
      {
        type: "fix",
        text: "PluralKit import: groups now show up on the Groups page with their members — previously they imported as invisible references.",
      },
      {
        type: "improve",
        text: "Groups you haven't manually arranged now list in the order they were created, instead of newest-first.",
      },
    ],
  },
  {
    date: "July 3, 2026",
    version: "0.73.5",
    changes: [
      {
        type: "feature",
        text: "Importing a Simply Plural file now shows a match review: point each incoming member at a profile you already have (or \"new\") so re-imports update instead of doubling your roster.",
      },
      {
        type: "feature",
        text: "New \"Merge into another profile\" option in a profile's Options tab — moves all history, check-ins, messages, and relationships onto the profile you keep, then removes the duplicate.",
      },
      {
        type: "fix",
        text: "Duplicated symptom/habit presets (two Anxiety, two Amnesia…) from re-importing a backup are now merged automatically — check-in history is kept — and future imports can't create them.",
      },
      {
        type: "fix",
        text: "The image library popup couldn't be tapped when opened from an edit window (like setting a profile picture) — it works everywhere now.",
      },
    ],
  },
  {
    date: "July 2, 2026",
    version: "0.73.4",
    changes: [
      {
        type: "feature",
        text: "Analytics rebuilt, part 5 (final) — the Therapy Report's Patterns section now opens with a computed clinician summary (switching, distress, sleep, symptoms, recovery — with a method note), and the report's fronting math was rebased onto the same engine as the Analytics page, so both always show the same numbers.",
      },
      {
        type: "feature",
        text: "Analytics rebuilt, part 4 — the Life tab (activity time with top categories, plan follow-through, weekly goals, to-dos, places, time with people) and a new per-member tab: pick anyone to see their fronting texture, when their fronts start, their emotions, symptoms, and footprint around the app. Each profile's Options tab links straight to it.",
      },
      {
        type: "feature",
        text: "Analytics rebuilt, part 3 — the Wellbeing tab: annotated trends (with system-change markers), an \"after distress\" recovery card, symptoms that tend to show up before switches, and linked patterns (sleep, activities, contact time vs distress) — every pattern gated on enough data and phrased as a link, never a cause.",
      },
      {
        type: "feature",
        text: "Analytics rebuilt, part 2 — the Fronting tab: front-share bars with honest untracked time (hideable, with co-front counting modes), a duration-proportional front history you can tap for each session's notes and feelings, switch rhythm and timing heatmap, \"often front together\" pairs, per-alter session texture, and an opt-in gentle reconnection list.",
      },
      {
        type: "feature",
        text: "Analytics rebuilt, part 1: a new Overview tab shows your week vs your own usual, a feed of gentle pattern insights (dismissible, with \"how this is computed\"), and a showing-up calendar — plus one insight card on the dashboard. The old sections are regrouped under Fronting / Wellbeing / Life tabs.",
      },
      {
        type: "improve",
        text: "Exporting now lets you choose where to save the backup (on browsers that support it) instead of silently dropping it into Downloads, and the button says exactly where the file goes.",
      },
      {
        type: "improve",
        text: "Export formats: removed Simply Plural (SP shut down), and you can now export to OpenPlural from the Backup popup — with a note about what an OpenPlural export leaves out.",
      },
      {
        type: "feature",
        text: "The “What's new” panel now has a little prompt at the bottom to leave a Play Store review or submit a bug report — it lives inside the panel, so dismissing What's new hides it too.",
      },
      {
        type: "improve",
        text: "The Backup button at the top of Settings now opens the Export or Import screen directly as a popup, instead of just expanding the Data & Privacy section.",
      },
      {
        type: "improve",
        text: "Removed the Simply Plural live-token (API) import — Simply Plural shut its servers down, so the token no longer works. Importing from a Simply Plural export file still works, and exports/backups are unaffected.",
      },
      {
        type: "fix",
        text: "Systems switcher: rows are now a consistent height and the active one lines up with the rest, instead of looking oversized.",
      },
      {
        type: "fix",
        text: "Systems switcher now shows each system's real name and picture from its profile — a hidden duplicate settings record could previously make them disagree.",
      },
      {
        type: "improve",
        text: "The “Import” button on the Alters page now opens the full importer — backup files (Symphony, Ampersand .ampar, OpenPlural .zip) with Add-new or Replace-all, plus the live-token connectors — matching Settings → Data & Privacy → Import.",
      },
      {
        type: "improve",
        text: "“Replace all” imports now reconcile to the backup instead of duplicating or silently keeping systems — whether the backup holds one system or several, any of your systems that aren’t in it prompt you to keep or remove them.",
      },
      {
        type: "fix",
        text: "Imported systems: the system picture, name, and bio now show in Settings → Profile too (a leftover blank settings record could hide them, so only the systems list showed the picture).",
      },
      {
        type: "fix",
        text: "To-dos stay in sync everywhere: checking one off (or un-checking it) on the To-Do page or dashboard now updates its card on the Bulletin Board too, and vice-versa.",
      },
      {
        type: "fix",
        text: "Bulletins: formatted posts (bold, italic, etc.) — including ones imported from Ampersand or shown in preview mode — now display their formatting instead of raw markup tags.",
      },
      {
        type: "fix",
        text: "Daily-task review: tapping a checked-off task now shows the real time that task was ticked — each keeps its own time, instead of every task showing the same recent timestamp.",
      },
      {
        type: "fix",
        text: "Timeline: completed daily/recurring tasks now really do land individually at the time each was ticked, instead of still collapsing into one \"N daily tasks done\" entry.",
      },
    ],
  },
  {
    date: "July 1, 2026",
    changes: [
      {
        type: "improve",
        text: "Cleaner buttons: repetitive toolbar labels (Pin, Prev/Next, front toggle, Edit, Back, Message) are now just their icon with a hover tooltip.",
      },
      {
        type: "fix",
        text: "Timeline: completed daily tasks now show up individually at the time each was done, instead of being piled into one \"N daily tasks done\" entry.",
      },
      {
        type: "fix",
        text: "Timeline: reminders now show what they were actually about — tap one for its message and a link to Reminders — instead of a bare \"Reminder\".",
      },
      {
        type: "fix",
        text: "The system switcher now shows each system's real profile picture (it was reading the wrong field).",
      },
      {
        type: "feature",
        text: "You can now change the signpost trigger symbols (the default - and +) to whatever you like, in Settings → Terminology.",
      },
      {
        type: "fix",
        text: "The \"New to this page?\" tour prompt now stays until you dismiss it or open the tour, instead of vanishing after one glance.",
      },
      {
        type: "improve",
        text: "Journals now recognise the + signpost too (with autocomplete), not just - — so signing an entry works the same way as elsewhere.",
      },
      {
        type: "improve",
        text: "The first-run welcome screen can now import Ampersand (.ampar) too, and on Android it picks files natively so Google Drive files import correctly — same as Settings.",
      },
      {
        type: "improve",
        text: "Signposting now works the same everywhere: in chat and meetings, +alias adds an author and -alias replaces them, and your last author sticks for the next message — matching the bulletin board.",
      },
      {
        type: "fix",
        text: "Fixed a crash when opening or switching to an imported system that contained bulletin posts (they were missing a date). Imported posts now show correctly.",
      },
      {
        type: "fix",
        text: "Android: importing a file picked straight from Google Drive (e.g. an Ampersand .ampar) now reads its real contents instead of seeing it as empty.",
      },
      {
        type: "improve",
        text: "Pinned alters: the scroll block can now be dropped anywhere along the row, with your pins sliding to either side of it — set the spot in its settings.",
      },
      {
        type: "fix",
        text: "Importing an empty or incomplete .ampar now says so clearly (e.g. a download that didn't finish), instead of looking like an app error.",
      },
    ],
  },
  {
    date: "June 29, 2026",
    version: "0.72.8",
    changes: [
      {
        type: "fix",
        text: "System meetings: a meeting in progress is no longer lost if you leave the page — it's saved and resumes right where you left off.",
      },
      {
        type: "fix",
        text: "The Accessibility button on the welcome screen and the guided tour is no longer cut off or hidden behind other content.",
      },
      {
        type: "improve",
        text: "Pinned alters settings gained an \"Add or remove pins\" picker, alongside Rearrange order.",
      },
      {
        type: "improve",
        text: "System chat: after you signpost an author, the next message stays attributed to them instead of snapping back to the system.",
      },
      {
        type: "feature",
        text: "Move or copy an alter or group to another system — press and hold them on the Alters page and choose \"Move to another system\". Moving a group brings its nested subgroups along too.",
      },
      {
        type: "improve",
        text: "System meetings: the \"Notice who's near\" picker now has the same \"New presence\" tab as Set Fronters, so you can note a sensed-but-unidentified presence right there.",
      },
      {
        type: "fix",
        text: "Ampersand (.ampar) import now works even when your file picker hides the file's extension — the file is recognised by its contents.",
      },
      {
        type: "feature",
        text: "Import from Ampersand: open a .ampar archive in Backup & export and each Ampersand system comes in as its own system, with members, fronting history, journals and pictures.",
      },
      {
        type: "improve",
        text: "Friends: your Friends profile is now shared across all your systems — friends see one identity no matter which system you're in, and per-alter privacy still controls what shows.",
      },
      {
        type: "feature",
        text: "Backup & export can now include every system: kept separate in a Symphony backup, or merged into one (each system becomes a group) for other formats. Restore recreates them.",
      },
      {
        type: "improve",
        text: "Encryption now covers all your systems under one password — unlock once and switching between systems won't ask again. Closing the app re-locks as before.",
      },
      {
        type: "improve",
        text: "Systems: the switcher now shows each system's picture, lets you reorder them when you have several, and systems turn up in search.",
      },
    ],
  },
  {
    date: "June 28, 2026",
    version: "0.72.1",
    changes: [
      {
        type: "improve",
        text: "Systems: you can now rename a system, or delete one you no longer need — a backup file is saved automatically before anything is deleted.",
      },
      {
        type: "feature",
        text: "Multiple systems: you can now keep separate systems in one app and switch between them — tap the home-screen title, or use Settings → Systems. Each keeps its own data; nothing is shared unless you export and re-import.",
      },
      {
        type: "improve",
        text: "Refreshed the first-run welcome screen — new intro copy, a clearer privacy & data notice (incl. exactly what Friends mode shares), and a website link.",
      },
      {
        type: "improve",
        text: "Behind-the-scenes groundwork for an upcoming \"multiple systems\" feature (keep separate systems in one app, like Ampersand). Nothing changes yet — your data loads exactly as before. Please report anything that looks off after updating.",
      },
    ],
  },
  {
    date: "June 27, 2026",
    version: "0.71.9",
    changes: [
      {
        type: "fix",
        text: "Bulletins: you can now sign one post with several authors at once. \"-x -y -z\" credits all three; add a \"+\" (e.g. \"+t -j -l\") to add names on top of whoever's fronting.",
      },
      {
        type: "improve",
        text: "Pinned alters: the \"stays put\" scroll block can now sit anywhere across the row, not just the left or right edge — slide it to wherever your thumb rests.",
      },
    ],
  },
  {
    date: "June 26, 2026",
    version: "0.71.7",
    changes: [
      {
        type: "hotfix",
        text: "Hotfix: PluralKit / Simply Plural import token fields are now plain text (they're pasted API tokens, not passwords).",
      },
      {
        type: "improve",
        text: "First-run setup no longer shows a password box on the Welcome screen (it could look like a required login). Password encryption is now opt-in from Settings — a \"Set up encryption\" link in onboarding takes you straight there. \"No account or sign-in needed\" is stated up front.",
      },
      {
        type: "improve",
        text: "First-run setup: the live-sync button is now labelled \"Import with API token (Simply Plural, PluralKit…)\" to set it apart from \"Import from a file\".",
      },
      {
        type: "improve",
        text: "First-run setup: one \"Import from a file\" now accepts every format (Symphony backup, Simply Plural, Octocon, PluralSpace, OpenPlural) and auto-detects it — same as the Data & privacy import. An app-export file no longer risks being mis-read as a backup.",
      },
      {
        type: "fix",
        text: "Web: fixed a scroll glitch on the Welcome / first-run setup screen.",
      },
      {
        type: "hotfix",
        text: "Hotfix: the \"Import from file\" button now grows to fit its description instead of the text spilling past the button edge.",
      },
      {
        type: "improve",
        text: "Data & privacy: OpenPlural and Simply Plural are now export-format buttons next to Plain .json / Compact (.txt) — pick one to export that way. Import now sits above Export, and the \"Import from file\" description no longer gets cut off.",
      },
      {
        type: "improve",
        text: "Import: one \"Import from file\" now auto-detects every format — Symphony backups, Simply Plural, Octocon, PluralSpace (.json) and OpenPlural (.zip). The separate per-app file importers are gone; only PluralKit and Simply Plural live-token sync stay as their own options.",
      },
      {
        type: "improve",
        text: "Settings → Data & privacy is condensed into four clear sections — Export, Import, Storage & encryption, and Privacy cover — with the cross-app export formats and automatic backups grouped under Export. Nothing removed, just easier to find.",
      },
      {
        type: "fix",
        text: "Desktop: swipe-to-set-front gestures now work on the dashboard's Currently Fronting chips and Pinned alters too — previously only the Alters page responded to mouse swipes.",
      },
      {
        type: "feature",
        text: "Contacts: tap \"I'm with them\" on a contact to track time together — whoever you're with shows under \"Currently with\" on your dashboard until you end it.",
      },
      {
        type: "improve",
        text: "Contacts: relationship types are now their own editable set (Friend, Family, Therapist…) and free-entry — type your own — instead of the internal alter relationship types.",
      },
      {
        type: "feature",
        text: "Contacts: organize people into your own categories (Family, Friends, Work, Medical…) — filter the directory by category and see them on each profile.",
      },
      {
        type: "feature",
        text: "Contacts: add your own custom fields (Birthday, Address, How we met…) — they appear on every contact and show on their profile.",
      },
      {
        type: "improve",
        text: "Contacts: rename and recolour the Safe / Caution / Unsafe / Unknown safety labels to fit how you think — tap \"Labels\" on the Contacts page.",
      },
      {
        type: "feature",
        text: "Contacts: record how a contact relates to your system or to individual alters — pick a relationship type, add notes, and see the link on that alter's profile too.",
      },
      {
        type: "improve",
        text: "Quick Check-In: the colourful Good / Neutral / Bad buttons now double as the quick mood — tap one to add it as an emotion (and open its specifics). Removed the redundant separate mood row above them.",
      },
    ],
  },
  {
    date: "June 25, 2026",
    version: "0.70.2",
    changes: [
      {
        type: "feature",
        text: "Pinned alters: new \"scroll block\" — turn it on in the gear to drop a safe grab-bar into the row, so you can scroll the page up/down past your pinned alters without accidentally fronting anyone. Set its width and position, and choose whether it scrolls with the row or stays put.",
      },
      {
        type: "feature",
        text: "Pinned alters now have a settings gear: drag to rearrange their order (no longer stuck alphabetical), and narrow the row + tuck it to one side for easier one-handed reach.",
      },
      {
        type: "fix",
        text: "\"Customize dashboard\" (top-corner menu) now opens the drag-and-drop layout editor — reorder and toggle your dashboard sections — instead of the quick-nav tile edit.",
      },
      {
        type: "fix",
        text: "Fixed a crash that could blank the screen after opening the new Contacts page and returning to a screen with your system banner.",
      },
      {
        type: "fix",
        text: "If a screen ever hits a display error, you now get a recoverable \"something went wrong\" screen (with Home / Reload buttons and the error details) instead of a blank white screen — your data stays safe.",
      },
      {
        type: "improve",
        text: "Notifications now show the app's artwork as the large icon inside the notification, with a clean app glyph in the status bar — tidy on every phone, no more generic placeholder.",
      },
      {
        type: "improve",
        text: "Settings: added a link to the official Oceans Symphony website, and turned the GitHub and Discord links into tappable icons.",
      },
      {
        type: "feature",
        text: "New Contacts section: a directory of people outside the system — mark who's safe, save their info, note boundaries and what's okay to share, and flag emergency support contacts for quick one-tap help.",
      },
      {
        type: "improve",
        text: "Reminders now fire right on the minute — even after your phone's been sitting idle — instead of a little late.",
      },
      {
        type: "improve",
        text: "The ongoing status notifications (fronters, symptoms, activity timer) now show a proper app icon instead of a generic placeholder.",
      },
    ],
  },
  {
    date: "June 24, 2026",
    version: "0.69.4",
    changes: [
      {
        type: "fix",
        text: "Reminders delivered while the app is closed now vibrate and pop up like they should (they were arriving silently).",
      },
      {
        type: "improve",
        text: "\"Plan something\" now has every plan option in its pills — set it as a to-do, add a location, repeat, reminder, or mark it critical — and picking who it's for uses the same searchable list as everywhere else.",
      },
      {
        type: "fix",
        text: "Checking off a daily task from the dashboard now puts it on the Timeline at the moment you ticked it, instead of grouping it with the rest.",
      },
      {
        type: "fix",
        text: "Desktop: the dashboard no longer shifts sideways when you open the \"Plan something\" box.",
      },
      {
        type: "improve",
        text: "A sleep that's in progress now shows up as an Active Activity (on the dashboard and in the ongoing notification), so it's easy to spot and end.",
      },
      {
        type: "improve",
        text: "Quick task vs. Plan: tapping into each now explains what it makes — a to-do for your To-Do List, vs. a scheduled activity on your Activity Tracker.",
      },
      {
        type: "improve",
        text: "You can now edit a bulletin comment after posting it (tap the pencil), and edit a lineage event's date/cause/notes in System History.",
      },
      {
        type: "improve",
        text: "You can now edit a private message after sending it (on an alter's board), and edit or delete your saved Learn reflections.",
      },
      {
        type: "improve",
        text: "The \"What's new\" bar now shows the version number next to each update's date.",
      },
      {
        type: "fix",
        text: "Timeline: the hour gridlines were drawn a touch low, so activities looked like they ended ~15 min early — lines now sit at their true hour and the activity bar's end is clearer.",
      },
      {
        type: "fix",
        text: "Timeline: an activity's bar now spans its full duration accurately — it was ending a bit short of the real end time.",
      },
      {
        type: "improve",
        text: "Tapping an activity on the timeline now shows its start and end times (and duration), not just the start.",
      },
      {
        type: "improve",
        text: "Activity Tracker time labels now line up with the gridlines instead of sitting just below them.",
      },
      {
        type: "improve",
        text: "Daily tasks now appear on the timeline at the time you actually ticked each one off, instead of all bunched into one marker. (Tasks that complete automatically still group together.)",
      },
      {
        type: "fix",
        text: "Colours that use the app's accent (uncategorised activities like a completed plan, plus various highlights across the app) were coming out invisible — they now render their colour again.",
      },
      {
        type: "fix",
        text: "Activities without a category (like a completed plan) now show their full coloured bar on the timeline — they were rendering as just a dot with an invisible bar.",
      },
      {
        type: "fix",
        text: "Completed plans now show on the timeline as their own activity block — before, a plan that overlapped another activity got hidden inside it.",
      },
      {
        type: "improve",
        text: "Tapping a daily-tasks marker on the timeline now lists which tasks you finished, not just the count.",
      },
      {
        type: "fix",
        text: "Journal Edit/Delete moved to the bottom of the entry — Delete is no longer right next to the close button where it was easy to hit by mistake.",
      },
      {
        type: "fix",
        text: "Activity edit popup (e.g. editing a sleep) no longer gets cut off on the right — the Start/End date fields now fit the box.",
      },
      {
        type: "feature",
        text: "The Timeline now surfaces even more of your day — sleep, lineage events, diary cards, polls, reminders that fired, reflections, alter notes and daily-task completions all show up alongside everything else. Tap any of them to open it.",
      },
      {
        type: "feature",
        text: "Octocon import now brings your polls across too — both choice and yes/no/veto polls, with every vote kept against the right alter and any voter comments preserved.",
      },
      {
        type: "feature",
        text: "Reliable reminders: a new \"force-stop-proof\" option (Settings → Notifications) gets reminders to you even when your phone has fully closed the app — no Friends setup needed. Off by default; the app stays fully offline until you switch it on.",
      },
      {
        type: "fix",
        text: "Octocon import: a custom-field value whose field was deleted in Octocon is now kept (as an \"Imported field\") instead of being dropped.",
      },
    ],
  },
  {
    date: "June 23, 2026",
    version: "0.67.8",
    changes: [
      {
        type: "feature",
        text: "Import from Octocon — bring your alters, groups, custom fields and fronting history over from an Octocon .json export (Settings → Data, or the Import button on the Alters page).",
      },
      {
        type: "fix",
        text: "Journal authors whose name uses brackets (like \"[Name]\") are no longer dropped when a second author is added — every author is kept.",
      },
      {
        type: "fix",
        text: "You can now delete a journal entry — open it and tap the trash icon.",
      },
      {
        type: "fix",
        text: "Reminders now send real push notifications by default (they were quietly in-app-only) — your existing reminders were switched on too. Turn off \"Push notification\" on any you want to keep silent.",
      },
      {
        type: "fix",
        text: "Scheduled reminders now fire reliably when the app is closed — including on Samsung, which was dropping them. (Requires this update's app install.)",
      },
      {
        type: "improve",
        text: "Subsystems you've expanded on the alters page now stay expanded when you come back from viewing an alter, instead of collapsing to default.",
      },
      {
        type: "improve",
        text: "Pages now remember where you were — returning to the alters list (or any page) after viewing an alter keeps your scroll position and view instead of jumping back to the top.",
      },
      {
        type: "improve",
        text: "You can now start a plan live straight from the dashboard's \"Plans needing review\" card — tap Start to time it (it moves to Active Activities).",
      },
      {
        type: "fix",
        text: "Fixed the top-bar buttons (Settings, Reminders, the menu) sometimes not responding to taps near their top edge — an invisible layer was covering the top of the screen.",
      },
      {
        type: "feature",
        text: "Quick Check-In: a side slider on the Feeling section quick-logs a 0–5 rating — Energy level by default; tap its label to track any other rating symptom/habit.",
      },
      {
        type: "feature",
        text: "Quick Check-In: ‹ Prev / Next › arrows at the bottom step through the sections one at a time.",
      },
      {
        type: "fix",
        text: "Quick Check-In's Good / Neutral / Bad buttons now show in their category colour and count as positive/neutral/negative in emotion analytics.",
      },
      {
        type: "feature",
        text: "You can now start a plan live: open a plan, tap \"Start now\" to time it, and tap End to complete it — it shows under Active Activities meanwhile.",
      },
      {
        type: "feature",
        text: "Add a note when you start or finish an activity — it's saved onto the activity and shows in its details everywhere.",
      },
    ],
  },
  {
    date: "June 22, 2026",
    version: "0.66.11",
    changes: [
      {
        type: "fix",
        text: "Activity Tracker day view no longer opens with its header (the date and any birthdays) cut off behind the top bar.",
      },
      {
        type: "improve",
        text: "Date custom fields (like birthdays) now show on the Activity Tracker's week and day views and on the Timeline — not just the month calendar.",
      },
      {
        type: "fix",
        text: "Fixed the Activities page crashing when you opened it.",
      },
      {
        type: "fix",
        text: "Dropdown menus are readable again on dark themes — the list options were rendering near-invisible (light text on a light popup). Affects the date field's Month/Day pickers and every other dropdown.",
      },
      {
        type: "fix",
        text: "Date custom field: you can now save just a month and day with no year (pick them from dropdowns) — the year is genuinely optional now, instead of being required to save.",
      },
      {
        type: "improve",
        text: "Web app on a computer: swipe and press-and-hold now work with a mouse on every alter surface (dashboard fronters, set-front picker, profiles…), not just the alters grid.",
      },
      {
        type: "improve",
        text: "Settings: the header backup button is now a small menu — export a backup now, or jump straight to import.",
      },
      {
        type: "improve",
        text: "Sidebar tidy-up: Timeline moved to Tracking, System Meeting and Friends to Journal & Content, and System History to the System group.",
      },
      {
        type: "feature",
        text: "Custom fields can now be a \"Date\" type, with the year optional. A date field like a birthday shows as a marker on that day in the Activity Tracker month calendar — so any annual event can surface there.",
      },
      {
        type: "fix",
        text: "Rich text: \"Heading 1\" now shows at heading size, and block quotes render with a proper quote bar (coloured left border + italic) instead of just slightly-indented text — in bios and everywhere rich text appears.",
      },
      {
        type: "feature",
        text: "New Presences: record someone you sense but can't pin down yet — a name, colour, vibe or note — from its own page or the new \"New presence\" tab when you set fronters. It flags when a presence reoccurs or might be a known alter.",
      },
      {
        type: "feature",
        text: "New Presences: turn a recorded presence into a full alter in one tap — its name, colour, emoji and notes carry over — and choose to keep the linked alters as relationships or add the new alter into a subsystem of one of them.",
      },
      {
        type: "improve",
        text: "New Presences: after you create an alter from a presence, that presence leaves the list, and the new alter's \"first appearance\" defaults to when you first recorded the presence.",
      },
      {
        type: "improve",
        text: "New Presences: in Set Front you can now pick a presence you've recorded before (it logs that it's around again) instead of only making new ones; the page lets you edit and merge presences; and the colour picker now matches the alter editor.",
      },
      {
        type: "improve",
        text: "Web app on a computer: many pages (Settings, Tasks, Friends, Polls, Locations and more) now use the wider screen instead of sitting in a narrow centre strip. More desktop polish to come.",
      },
      {
        type: "improve",
        text: "Web app on a computer: the dashboard now flows into two columns on a wide screen instead of one tall strip. (Phones are unchanged.)",
      },
    ],
  },
  {
    date: "June 21, 2026",
    version: "0.65.24",
    changes: [
      {
        type: "improve",
        text: "Web app on a computer: you can now press-and-hold and click-drag alter cards with a mouse (to change front, set primary, etc.) — not just by touch. First step of a desktop polish pass.",
      },
      {
        type: "fix",
        text: "The daily \"Check in\" task now clears the moment you open the app, not only after you visit the Daily Tasks page.",
      },
      {
        type: "improve",
        text: "Typing +name while posting now opens the same author picker as -name does (+ adds an author, - makes them the sole author).",
      },
      {
        type: "feature",
        text: "The settings ⚙️ in the top bar now opens a quick menu with shortcuts for the page you're on (like customizing the dashboard) plus All settings — so a stray tap doesn't dump you into the full settings page.",
      },
      {
        type: "fix",
        text: "Editing an active symptom that runs past midnight no longer makes its bar disappear — you can now set the end on the correct day, and an end before the start is rejected.",
      },
      {
        type: "improve",
        text: "Press and hold a symptom bar on the Timeline to edit its start/end times (tap still opens details) — same as fronting sessions.",
      },
      {
        type: "fix",
        text: "On an alter's profile, the Edit button no longer gets cut off the right edge in portrait — the action buttons now wrap, and Save is a compact icon.",
      },
      {
        type: "fix",
        text: "Editing a plan from the weekly view now opens the full plan editor — before, both \"Edit plan\" and \"Manage\" led to the same Manage screen.",
      },
      {
        type: "improve",
        text: "The \"no front update for N minutes\" reminder now fires while the app is closed and resets whenever the front changes (turn on Push for the reminder).",
      },
    ],
  },
  {
    date: "June 20, 2026",
    version: "0.65.18",
    changes: [
      {
        type: "feature",
        text: "Bulletins: sign with -name to make someone the sole author, or +name to add another. With no one fronting, a post now defaults to your last author (or the whole system). A short how-to shows in the composer.",
      },
      {
        type: "fix",
        text: "Adjusting a symptom session's end time now properly ends it — so the \"Active symptoms & habits\" notification no longer lingers when nothing is actually active.",
      },
      {
        type: "fix",
        text: "The \"Signed by\" authors on a bulletin no longer list the same person twice (could happen after changing fronters).",
      },
      {
        type: "improve",
        text: "Recent Updates (Settings) now shows which app version each day's changes shipped in.",
      },
      {
        type: "feature",
        text: "Filter the alters list by role — pick one or more roles in the filter popup.",
      },
      {
        type: "improve",
        text: "\"Manage plan\" now has a notes box, so you can add or edit a plan's note right there.",
      },
    ],
  },
  {
    date: "June 19, 2026",
    version: "0.65.13",
    changes: [
      {
        type: "fix",
        text: "Reopening the app now refreshes to the current time and state, so a plan that became active while it was closed (and the date) no longer show stale until you navigate.",
      },
      {
        type: "feature",
        text: "Archive several alters at once — a new bulk-archive button on the alters page.",
      },
      {
        type: "feature",
        text: "You can now set an alter to front straight from their profile — a Start/Stop fronting button in the header.",
      },
      {
        type: "feature",
        text: "Quick Check-In: tap Good / Neutral / Bad as a base mood if you don't want to pick a specific emotion.",
      },
      {
        type: "improve",
        text: "Quick Check-In now shows when your last check-in was.",
      },
      {
        type: "fix",
        text: "Alter picker, Groups tab: a member's subsystems now nest beneath them like in the alters list (subsystems are no longer missing from the Groups view).",
      },
      {
        type: "fix",
        text: "Formatting toolbar buttons now correctly stay lit while a style (bold, italic…) is active as you type, and clear when you turn it off.",
      },
      {
        type: "improve",
        text: "You can now set up your sharing privacy levels before creating a Friends profile — no friend needed first.",
      },
      {
        type: "improve",
        text: "A friend's safety number is now hidden until you tap to reveal it.",
      },
      {
        type: "fix",
        text: "Exporting to OpenPlural now uses stable IDs, so importing the same export more than once no longer creates duplicate alters or fronting sessions.",
      },
      {
        type: "feature",
        text: "OpenPlural / PluralSpace import now has a \"Replace everything\" option that wipes the categories you tick and imports fresh — it always saves a full backup to your device first.",
      },
      {
        type: "fix",
        text: "Emoji aliases now work in @mentions and /w whispers — e.g. @😀 highlights and resolves to the right person.",
      },
      {
        type: "feature",
        text: "Groups can now hide their archived members from the group's own member list (a toggle in the group's config).",
      },
      {
        type: "improve",
        text: "On the day view, the \"Quick plans\" strip now stays pinned at the top while you scroll the timeline.",
      },
      {
        type: "improve",
        text: "Editing an alter's profile now has a \"Pin to the top\" toggle — same as the press-and-hold option on the alters list.",
      },
      {
        type: "feature",
        text: "New \"Back up now\" button at the top of Settings saves a full backup to your device in one tap.",
      },
      {
        type: "fix",
        text: "Fixed the alter-picker Groups tab — it no longer lists subsystems, now shows groups that contain subgroups, and each row shows the alter's avatar.",
      },
      {
        type: "improve",
        text: "Formatting toolbar buttons (bold, italic, lists…) now light up while they're active.",
      },
      {
        type: "improve",
        text: "A few more view preferences now travel along with your backup to a new device.",
      },
    ],
  },
  {
    date: "June 18, 2026",
    changes: [
      {
        type: "improve",
        text: "System Meetings now credits its source — Monika Ostroff's 5 Minute System Check-In — and Healing My Parts is linked under Quick Support → Learn → Resources.",
      },
      {
        type: "improve",
        text: "First-run setup now lets you Start fresh or bring data in right away — from a backup file, or by syncing from Simply Plural / PluralKit / PluralSpace. The optional password encryption toggle is still there.",
      },
      {
        type: "improve",
        text: "The OpenPlural / PluralSpace importer now lets you pick \"Add & update\" or \"Replace from file\" for records that already exist. Either way, nothing is ever deleted.",
      },
      {
        type: "feature",
        text: "Import a Simply Plural export file (Settings → Import) — brings members, groups, fields, front history, system profile, and chat (which the SP API can't provide because it's encrypted) into the app.",
      },
    ],
  },
  {
    date: "June 17, 2026",
    changes: [
      {
        type: "improve",
        text: "System chat (channels, categories, messages) now transfers too — via OpenPlural import/export and Simply Plural exports.",
      },
      {
        type: "improve",
        text: "OpenPlural import/export is now far more complete — roles & tags, system profile (name/bio/avatar/banner), message prefix↔alias, birthdays, and per-member notes, on top of alters/groups/fields/fronts/journals/relationships.",
      },
      {
        type: "feature",
        text: "Export to a Simply Plural file (Settings → Data & Privacy → Export) — import it into PluralSpace, Simply Plural, or any app that reads SP exports.",
      },
      {
        type: "fix",
        text: "An alter who's been fronting a long time now reliably floats to the top of the Alters list (long-running fronters were sometimes missed).",
      },
    ],
  },
  {
    date: "June 16, 2026",
    changes: [
      {
        type: "feature",
        text: "Export your whole system to the portable OpenPlural format (Settings → Data & Privacy → Export) — a .zip you can import into PluralSpace or any OpenPlural app.",
      },
      {
        type: "feature",
        text: "Import from OpenPlural exports (e.g. PluralSpace): members, groups, custom fields, front history, journals, and relationships — from a .zip or .json in the Import screen.",
      },
    ],
  },
  {
    date: "June 13, 2026",
    changes: [
      {
        type: "improve",
        text: "Import your members from another plural app (Simply Plural or PluralKit) right from the Alters page — no need to dig into Settings.",
      },
      {
        type: "fix",
        text: "Recording a system change event (e.g. an Emergence) no longer crashes to a white screen.",
      },
      {
        type: "fix",
        text: "Dashboard now reliably shows who's fronting — it reads the same live front data the rest of the app uses, so it no longer occasionally showed “no one fronting” after you'd set a front.",
      },
      {
        type: "fix",
        text: "Rich-text “web link” button now asks for the address and inserts a working link (it used to add a dead placeholder).",
      },
      {
        type: "fix",
        text: "Headings (H1–H3) added from the formatting toolbar now show at heading sizes in posts.",
      },
      {
        type: "improve",
        text: "The “What's new” bar shows on the dashboard automatically again whenever a new version ships.",
      },
    ],
  },
  {
    date: "June 12, 2026",
    changes: [
      {
        type: "fix",
        text: "Currently-fronting notification now shows just each fronter's name, not the alias too.",
      },
      {
        type: "improve",
        text: "Activity Tracker loads faster and paging between weeks/months is now instant (no longer reloads everything each time).",
      },
      {
        type: "improve",
        text: "Quick Check-In: each chosen activity can be set active (+) right there, and given a quick duration or note inline.",
      },
      {
        type: "improve",
        text: "Log Activity and New Plan: a “Now” button next to start/end fills in the current date & time.",
      },
      {
        type: "fix",
        text: "Revealing a whisper on a Dashboard bulletin no longer opens the author's page by mistake.",
      },
      {
        type: "fix",
        text: "Bulletin signposting keeps every author again (not just the last one); “Signed by” now has a Clear all.",
      },
      {
        type: "fix",
        text: "The currently-fronting notification no longer lists the primary fronter twice.",
      },
      {
        type: "fix",
        text: "Group pickers now show your group folders properly nested instead of flattened to one level.",
      },
      {
        type: "improve",
        text: "Set Fronters and the Quick Check-In “Who's fronting” picker now have a by-subsystem/group view for finding members in large systems.",
      },
      {
        type: "improve",
        text: "Export members and therapy reports can now narrow who's included to a chosen privacy level in one tap.",
      },
    ],
  },
  {
    date: "June 11, 2026",
    changes: [
      {
        type: "improve",
        text: "When ending an active activity you can now set the end time, in case you forgot to end it at the actual moment.",
      },
      {
        type: "improve",
        text: "Tapping a persistent notification now opens the right place — current fronters opens the switch screen; the activity timer opens Activities (symptoms already opened their menu).",
      },
      {
        type: "fix",
        text: "Member pickers no longer jump back to the top when you expand a group or change an alter's level.",
      },
      {
        type: "fix",
        text: "Inner-world map: after placing a subsystem's root you can now still place its members (they used to disappear) — already-placed alters now show dimmed instead of vanishing.",
      },
      {
        type: "fix",
        text: "Fixed a crash that made the Journals page fail to open.",
      },
      {
        type: "improve",
        text: "Inner-world map: the “not on this layer” list is now the standard searchable, by-subsystem/group list — tap an alter to arm it, then tap the canvas to drop it. Recording a fusion/split/dormancy uses the same list too.",
      },
      {
        type: "improve",
        text: "Journal “Written by” now lets you pick one or more authors from the standard searchable, by-subsystem/group list (the first is the primary author). The create-relationship pickers use the same list (single-select).",
      },
      {
        type: "improve",
        text: "More member pickers now use the one standard list (searchable, by subsystem/group, lazy): the journal author filter, the chat speaker picker, and the activity fronter picker.",
      },
      {
        type: "improve",
        text: "The Groups tab (export + privacy levels) now expands so you can see and pick the alters inside each group; subsystems stay under the Members tab.",
      },
      {
        type: "improve",
        text: "Friends: the “set levels per member” list and the per-friend hide list now use the same searchable, subsystem/group-organized, lazy-loading picker as everywhere else — one consistent pattern across the app.",
      },
      {
        type: "improve",
        text: "Picking members (export, privacy levels) now uses one consistent picker everywhere — Members (by subsystem or flat) + Groups tabs, search, Select all / Clear all — and long lists load as you scroll instead of capping. The Export “who to include” list can now be organized by subsystem too.",
      },
      {
        type: "fix",
        text: "Friends Groups tab now lists only folder groups (subsystems live under the Members tab), and the “members they can see” list is scrollable + loads on scroll.",
      },
      {
        type: "improve",
        text: "Privacy-level member picker now scales to large systems: a Members tab (by-subsystem or flat, with Select all / Clear all) and a Groups tab to assign a whole group/subsystem at once. Groups stay collapsed until you open them.",
      },
      {
        type: "feature",
        text: "Set a group's or subsystem's friends-sharing levels right from its profile page — “Friends sharing”, optionally including nested subsystems.",
      },
      {
        type: "improve",
        text: "Posts, comments and bulletins now turn web links — both [text](https://…) and pasted https:// URLs — into clickable links.",
      },
      {
        type: "improve",
        text: "Alters page: you can now expand several of an alter's subsystems at once, instead of only one at a time.",
      },
      {
        type: "fix",
        text: "Export members organized by group: a subsystem is now written out in full only once (repeats just say “listed above”) instead of repeating the whole thing wherever its owner appears.",
      },
      {
        type: "feature",
        text: "Friends: you can now manage a privacy level's members directly — add a whole group or subsystem (nesting respected) or individual members — from Friends → Member sharing → Manage by level.",
      },
      {
        type: "improve",
        text: "Friends privacy levels: selected pills are now clearly filled with a ✓ (vs outlined when off), and each friend's card lists exactly which members they can see right now.",
      },
      {
        type: "fix",
        text: "Recurring plan occurrences (including ones in the past) can now be marked done/partial/skipped/cancelled or rescheduled, and show up in your plan lists — they were wrongly treated as already logged.",
      },
      {
        type: "fix",
        text: "On a group/subsystem page, tapping a member who owns several subsystems now lets you choose which one to open (it used to jump to just one).",
      },
      {
        type: "feature",
        text: "Run several activities at once — active activities now show as their own “Active activities” row on the dashboard (tap one to end & log, adjust its start, or discard). Toggle/reorder it in Settings → Appearance → Dashboard layout.",
      },
      {
        type: "feature",
        text: "Accessibility mode, text size, and high contrast are now reachable from a button on the very first setup screens and all through the guided tour — no need to finish onboarding first.",
      },
      {
        type: "improve",
        text: "New “Active” toggle in Log Activity — start something now and end & log it later (keeps who's fronting + notes). Replaces the separate Start activity button.",
      },
      {
        type: "improve",
        text: "Tap an active symptom — on the dashboard or its notification — to jump straight to its severity and end-session controls.",
      },
      {
        type: "improve",
        text: "Persistent activity & symptom notifications now have an “End” button so you can stop and log right from the notification.",
      },
      {
        type: "fix",
        text: "Persistent “active symptoms” notification now detects your symptoms and habits (it was showing none), and the persistent notifications only appear when something's actually active.",
      },
      {
        type: "fix",
        text: "Fixed a crash when turning on the “Current fronters” persistent notification.",
      },
      {
        type: "fix",
        text: "Export members: “Organize by group” now nests your groups, subgroups, and subsystems properly instead of listing everyone in one flat pile.",
      },
      {
        type: "feature",
        text: "Android app: optional always-on notifications you can pin from Settings → Notifications — current fronters, active symptoms, and an activity timer you can end & log from the tray.",
      },
      {
        type: "fix",
        text: "Friends: the “safety number” for verifying an encrypted connection now shows whenever you expand a friend's card (it was buried under Visibility), with a note when a friend hasn't set up encryption yet.",
      },
      {
        type: "fix",
        text: "Recurring plans: you can now manage each occurrence — including past ones — by opening it and tapping “Manage this occurrence” to mark it done/partial/skipped/cancelled or reschedule.",
      },
      {
        type: "improve",
        text: "“Start activity” now uses the same activity picker as logging an activity.",
      },
      {
        type: "feature",
        text: "Activity Tracker: a new “Start activity” button times an activity in real time, like start/end sleep — pick what you're doing and tap End to log it automatically with the elapsed time. It keeps running even if you close the app.",
      },
      {
        type: "improve",
        text: "Export members: selected members are now clearly highlighted (the checkmark used to vanish on white-coloured members), you can export as a PDF as well as HTML, and there's an option to organize the export by group/subsystem.",
      },
      {
        type: "improve",
        text: "Friends page: a new “Member sharing & privacy levels” section lets you create levels and assign members right there, instead of only from each profile.",
      },
      {
        type: "fix",
        text: "Bulletins: line breaks and paragraphs in a post now show the way you typed them — they were getting squashed into one block.",
      },
      {
        type: "improve",
        text: "Editing a bulletin now has the same Simple/Fancy formatting, image/GIF, and @mention tools as writing one — and editing no longer strips a post's formatting.",
      },
      {
        type: "improve",
        text: "Current Fronters always lists the primary fronter first.",
      },
    ],
  },
  {
    date: "June 10, 2026",
    changes: [
      {
        type: "improve",
        text: "Friends: a tour walkthrough now covers the new encrypted member-sharing, and the privacy explainer spells out that the shared member list is end-to-end encrypted while your live fronting status stays relay-visible so it can send notifications that name who's fronting (set a friend's fronting view to count-only or hidden for full privacy).",
      },
      {
        type: "feature",
        text: "End-to-end-encrypted member sharing is live: members you put in a privacy level are shared with the friends you grant that level, and opening a friend's card shows what they share with you — only the fields each level allows, and nothing the server can read.",
      },
      {
        type: "feature",
        text: "Groundwork for end-to-end-encrypted friend sharing: your device now has its own encryption key, and the Friends page explains how it protects your data (a plain-language and a technical version) plus a per-friend “safety number” you can compare to confirm no one's tampering.",
      },
      {
        type: "feature",
        text: "Privacy levels (groundwork): create privacy levels that each reveal different details, assign members to them (a member can be in several), and choose which levels each friend may see — with a simple slider or by picking exact levels. Members stay private until you add them to a level.",
      },
      {
        type: "feature",
        text: "New “Export members” feature — make a shareable document of your members (pick who, how much detail, and whether to anonymize names) to send to a friend. Export your whole list from the Alters page, or just one from a profile's Options tab.",
      },
      {
        type: "fix",
        text: "Insert-link: linking to a location now opens that location's page (it was landing on the analytics map).",
      },
      {
        type: "feature",
        text: "Insert-link: you can now link to a map layer too — it opens the inner-world map on that layer. Layers sit in a collapsed section in the picker.",
      },
      {
        type: "fix",
        text: "Daily Tasks: the preset “check-in” now clears when you open the app, not only when you open the Daily Tasks page.",
      },
      {
        type: "improve",
        text: "Journal entries: the “Signing as” authors are now removable — tap × to drop one you didn't mean to include.",
      },
      {
        type: "improve",
        text: "Comments now have the same 🔒 Whisper toggle as bulletins — pick exactly who can read a comment, hidden behind a tap-to-reveal bar for everyone else.",
      },
      {
        type: "feature",
        text: "You can now drag the floating support bubble (🫧) to the “hide” target at the bottom of the screen to turn it off, and bring it back from the Quick Support page (or Settings → Accessibility).",
      },
      {
        type: "improve",
        text: "Edit Bulletin: the author picker is now searchable and scrollable with removable chips, matching the rest of the app.",
      },
      {
        type: "fix",
        text: "Inserted links now land where they should: a link to a journal folder opens that folder, and the “Go to Safety Plan lesson” button opens the actual lesson (both used to drop you on the generic page).",
      },
      {
        type: "improve",
        text: "Insert-link picker: the categories (members, journals, folders, check-ins, locations) are now collapsible, so the list is easier to navigate.",
      },
      {
        type: "improve",
        text: "Accessibility: screen readers now announce in-app notifications and reminders, the formatting-toolbar buttons have proper labels, and several form fields gained labels.",
      },
      {
        type: "fix",
        text: "Bulletins: a new 🔒 Whisper toggle lets you pick exactly who can read a post — it's hidden behind a tap-to-reveal bar for everyone else. More reliable than typing “/w” (which still works).",
      },
      {
        type: "feature",
        text: "Each member's profile has a new Locations tab listing the inner-world locations they're in, with links to each location and to its spot on the map.",
      },
      {
        type: "feature",
        text: "Alters page: a new flatten button shows every member in one list (ignoring subsystem nesting), so you can see them all at once.",
      },
      {
        type: "fix",
        text: "Activity Tracker: the “show alters” toggle now actually shows who was fronting during each activity (it was using an old detection method and never showed anyone).",
      },
      {
        type: "improve",
        text: "Page titles now use one consistent heading style across the app (Activity Tracker, Timeline, Reminders, To-Do, and more), matching the more polished pages.",
      },
      {
        type: "fix",
        text: "Opening a page now starts at the top instead of sometimes appearing already scrolled down.",
      },
      {
        type: "fix",
        text: "Emoji aliases now sign posts: if a member uses an emoji as their alias, just including that emoji in a bulletin, message, or comment signs the entry as them. Mentions still put @ before the emoji (like @😀).",
      },
      {
        type: "improve",
        text: "The @mention picker in chat now matches and inserts emoji aliases too.",
      },
      {
        type: "feature",
        text: "Writing a bulletin or comment now shows a live “Signed by” list of who it'll be attributed to — tap × to remove anyone you didn't mean to include.",
      },
      {
        type: "fix",
        text: "Currently-fronting panel: a member's note/feelings panel now opens directly under the member you tapped, instead of below the whole list.",
      },
      {
        type: "improve",
        text: "Inner-world map: the layer name in the top-left now opens the layers & members panel (the separate corner button is gone), and there's a new full-screen button.",
      },
      {
        type: "fix",
        text: "Profile bios with hard-coded text sizes now grow and shrink with the Text size slider like the rest of the app.",
      },
      {
        type: "improve",
        text: "When your text size is very large, a tip suggests rotating your phone to landscape for easier reading.",
      },
    ],
  },
  {
    date: "June 9, 2026",
    changes: [
      {
        type: "feature",
        text: "New Accessibility mode for low-vision users (Settings → Accessibility) — it reconfigures the layout into a single column with larger tap targets and no cut-off text, instead of only enlarging content. More accessibility improvements are on the way.",
      },
      {
        type: "improve",
        text: "Accessibility mode: at very large text sizes the top header and bottom bar stay slim instead of ballooning, and the header shrinks further in landscape — so rotating your phone gives more room for content.",
      },
      {
        type: "improve",
        text: "“High contrast” (Settings → Accessibility) is now a true black-and-white scheme for maximum legibility, instead of a slight contrast boost.",
      },
      {
        type: "feature",
        text: "Inner-world map now has a List view (Canvas/List toggle) — a screen-reader-friendly index of every location grouped by map and layer, each opening its profile. Opens automatically when Accessibility mode is on.",
      },
      {
        type: "improve",
        text: "Accessibility mode: long passages of text no longer stretch too wide on big or landscape screens, with a little extra letter spacing for easier reading.",
      },
      {
        type: "feature",
        text: "Settings → Accessibility now has the Text size slider plus button-size and nav-bar-height controls right there — so you can make the font bigger without hunting through Appearance.",
      },
      {
        type: "improve",
        text: "Screen-reader support: added a “Skip to main content” link and spoken page names when you move between pages.",
      },
      {
        type: "improve",
        text: "Inner-world map: when the layers panel is collapsed it's now a small button in the bottom-left corner, so the map canvas uses the full width.",
      },
      {
        type: "fix",
        text: "Inner-world map: animated GIFs now keep playing as location backgrounds and backdrop images — they previously only moved while you were dragging or resizing.",
      },
      {
        type: "fix",
        text: "Inner-world map: a backdrop image's edit popup can be reopened again after you close it.",
      },
      {
        type: "improve",
        text: "Inner-world map: the Edit Location popup gained opacity, rotation, and stack-order (forward/back) controls, and the colour is now a single tappable swatch (no hex field) to keep it compact.",
      },
      {
        type: "improve",
        text: "The PluralKit connector is now import-only — the “Export to PluralKit” button has been removed.",
      },
      {
        type: "improve",
        text: "Data & Privacy settings have a cleaner layout: Backup & export, a new Import group (with Simply Plural & PluralKit nested inside it), Automatic backups, Storage & encryption, and Privacy cover. The “cache images offline / recompress images” tools moved down into Storage & encryption.",
      },
      {
        type: "fix",
        text: "Syncing from Simply Plural no longer pulls alters out of your local folders/subsystems or wipes their tags — a sync now only updates the info Simply Plural owns and leaves your organisation alone.",
      },
      {
        type: "improve",
        text: "Inner-world map: open a location's editor by tapping its name or double-tapping the location — and it now opens reliably. Added a button in the editor to lock a location's position.",
      },
      {
        type: "fix",
        text: "Inner-world map: you can now clear a location's width/height field and type a new number instead of it snapping back to 40.",
      },
      {
        type: "improve",
        text: "Inner-world map: in view mode, double-tap a location for a quick popup of its linked location, sub-locations, and the alters inside — with collapsible sections.",
      },
    ],
  },
  {
    date: "June 6, 2026",
    changes: [
      {
        type: "fix",
        text: "Syncing from PluralKit (“Update + add new”, including with “use display name”) no longer pulls alters out of your local folders/subsystems or wipes their tags — a sync now only updates the info PluralKit owns and leaves your organisation alone.",
      },
      {
        type: "improve",
        text: "Header extras now has a separate toggle for an alter's own custom fields (vs shared/system ones), and anything shown in the header is moved there — it no longer also appears in the body below.",
      },
      {
        type: "fix",
        text: "Pronouns in the profile header are back to hiding when the name already contains them; a new “Always show pronouns” toggle (in Header extras) forces them to show.",
      },
      {
        type: "improve",
        text: "Inner-world map: the Edit Location popup is now compact (name, colour, shape, background, width/height, link, delete). Description and other details live on the location's profile page — open it with the ↗.",
      },
      {
        type: "feature",
        text: "Inner-world map: in view mode, tapping a location shows a quick popup with its description, link, an expandable list of the alters there, and any sub-locations. Tap its name to open the full profile.",
      },
      {
        type: "improve",
        text: "Inner-world map: tap a backdrop image in edit mode to adjust it (opacity, rotation, stacking, replace) — the same way you edit locations.",
      },
      {
        type: "feature",
        text: "Alter profile headers can now show the alter's groups, subsystems, and custom fields as chips (icon, name, or both) — turn them on under “Header extras” in the profile editor. Group/subsystem chips link to their pages.",
      },
      {
        type: "fix",
        text: "An alter's pronouns now always show in their profile header.",
      },
      {
        type: "fix",
        text: "Swiping an alter in the list view to add/remove/change front now actually works — it was silently failing while the slide animation still played.",
      },
      {
        type: "feature",
        text: "Screenshot blur mode has a new “avatars only” option — blur icons/avatars but keep names readable. The toggle now cycles off → names → avatars → both.",
      },
      {
        type: "improve",
        text: "On the Alters page, the grid/list view and blur toggles now also apply to the Groups section — group folders blur and can switch to a grid, just like alters.",
      },
      {
        type: "fix",
        text: "On a location's profile page, “Open inner-world map” and the map/layer link now open the inner-world map focused on the right map (and layer) — they used to dump you on the analytics map.",
      },
      {
        type: "fix",
        text: "Swiping to add or change front works in the alters LIST view again (it had broken there — grid view still worked).",
      },
      {
        type: "fix",
        text: "“Who was fronting?” in Log Activity now uses the standard searchable Set Fronters picker, so the search actually works.",
      },
      {
        type: "improve",
        text: "Log Activity now has separate start-date and end-date fields, for activities that cross midnight.",
      },
      {
        type: "fix",
        text: "The emoji field is back in the alter profile editor (next to Alias), and alter emojis show on grid cards again.",
      },
      {
        type: "feature",
        text: "Alters can have an emoji again — it sits next to Alias when editing, with an option to use the emoji as the alias (mention with @ that emoji).",
      },
      {
        type: "improve",
        text: "Log Activity now defaults to ending at the current time and starting 30 minutes earlier, with quick 15m / 30m / 1hr duration presets and a “from end/start” toggle.",
      },
      {
        type: "feature",
        text: "Logging an activity with fronters now records a matching fronting session for them, with a “Still fronting now” toggle to keep it open. The fronter picker there is now searchable.",
      },
      {
        type: "feature",
        text: "Locations now have their own profile pages (like alter and group profiles) — see a location's description, which alters and sub-locations are inside it, and its map link. Open one from a location's editor, the Relationships & Locations list, or search.",
      },
      {
        type: "improve",
        text: "Location profile pages now use the same look and feel as alter and group profiles — themed banner, page background, custom fonts and colours, and a rich description editor.",
      },
    ],
  },
  {
    date: "June 5, 2026",
    changes: [
      {
        type: "fix",
        text: "Inner-world map: brought back the lock toggle for locations — a locked location can't be moved or resized until you unlock it.",
      },
      {
        type: "improve",
        text: "Inner-world map: Snap to grid now applies to locations and backdrop images too, not just placed members.",
      },
      {
        type: "improve",
        text: "Inner-world map: locations now show which map and layer they live on in the Relationships & Locations list and detail view.",
      },
      {
        type: "improve",
        text: "Inner-world map: following a location link to a specific layer now isolates that layer (hides the others), so it's meaningfully different from linking to a whole map. Tap \"show all\" to bring the rest back.",
      },
      {
        type: "improve",
        text: "Inner-world map: the group/subsystem filter and the location-link picker are now proper searchable, nested pickers (matching the rest of the app) instead of flat menus, and the toolbar is a tidy, consistent set of icons.",
      },
      {
        type: "fix",
        text: "Inner-world map: in View mode, backdrop images can no longer be selected or highlighted — it's display-and-navigate only, as intended.",
      },
      {
        type: "improve",
        text: "Image pickers now also let you paste a direct image URL, alongside choosing from your asset library or uploading.",
      },
      {
        type: "feature",
        text: "Inner-world map: a View mode (display & navigate only — switch hidden layers and follow location links without risk of moving anything), plus the ability to lock individual backdrop images or whole layers against accidental edits.",
      },
      {
        type: "fix",
        text: "Inner-world map: the backdrop-image editor no longer covers the whole map, its sliders actually slide now, and a placed image can be moved, resized, and adjusted.",
      },
      {
        type: "fix",
        text: "Inner-world map: tapping a placed alter to select it no longer risks deleting it — the remove × only appears once it's selected. Added search + group/subsystem filtering to the \"not on this layer\" list and a clearer indicator of which layer you're on.",
      },
      {
        type: "improve",
        text: "Image pickers (including inner-world backdrops & location backgrounds) can now choose from your asset library, not just upload new. The create-relationship type picker now shows nested relationship types properly (searchable & indented).",
      },
      {
        type: "improve",
        text: "Friends list now refreshes the instant a friend changes who's fronting (push-driven) and polls far less in the background — lighter on your data and battery.",
      },
      {
        type: "feature",
        text: "Inner-world map: you can now drop in backdrop images (placed behind everything — drag, resize, set opacity) and link a location to another map or layer (tap its ↗ badge to jump there).",
      },
      {
        type: "fix",
        text: "Inner-world map: your existing maps and locations now show immediately on first open after the update, instead of appearing blank until you tapped something. (Nothing was ever lost — it was a refresh timing issue.)",
      },
      {
        type: "improve",
        text: "Friends privacy notice now reflects push reminders: it explains that turning on reminder push also uses the relay, and how to keep the reminder's wording on your device (switch off \"Show reminder text in notifications\").",
      },
      {
        type: "feature",
        text: "The inner-world map now supports multiple maps and layers — make separate maps, add named layers you can show/hide and reorder, and place the same alter on more than one layer. Your existing inner world moves into a default map automatically. (More coming: backdrop images and location links.)",
      },
      {
        type: "fix",
        text: "Animated GIFs now stay animated when used as a bio image or an inner-world map background — they were being flattened to a single still frame. (Avatars, banners, and posts already kept them moving.)",
      },
      {
        type: "feature",
        text: "Reminders now fire as push notifications — arriving on time (and vibrating) even when the app is fully closed or swiped away, not just while it's open. A new Reminder-settings toggle controls whether the reminder's text shows in the notification or stays private.",
      },
      {
        type: "fix",
        text: "Restoring a backup with \"Replace All\" no longer deletes your Friends profile — your identity is kept, so friends stop seeing a duplicate \"ghost\" of you.",
      },
      {
        type: "fix",
        text: "PluralKit / Simply Plural sync no longer throws alters out of the folders and subsystems you organised them into — re-syncing now keeps your local grouping. (Use \"Replace all\" if you want the import to take over instead.)",
      },
      {
        type: "improve",
        text: "The push-notification test now shows the real error code when a send fails, making it easier to pin down a key or config problem.",
      },
      {
        type: "feature",
        text: "Instant friend notifications: when a friend you follow changes who's fronting, your phone is now alerted within seconds — even with the app fully closed — once you've turned on their bell and allowed notifications.",
      },
      {
        type: "feature",
        text: "New Settings → Alter setup → \"Find & remove duplicates\": cleans up duplicate imported alters (ones sharing a Simply Plural / PluralKit id), keeping the most complete copy and moving its fronting history onto it.",
      },
      {
        type: "fix",
        text: "Popups (colour picker, relationship editor, image/asset picker, link picker) no longer show the profile background image through them — they're solid and readable again.",
      },
      {
        type: "fix",
        text: "Profile style: profile sections are translucent again over a background image (only pop-ups stay solid) — and the doubled backing behind the editor is gone.",
      },
      {
        type: "improve",
        text: "Profile style: the Wave colour now opens a picker (choose one of your custom colours or a custom hex) and recolours the app's header wave while you're on that profile's page.",
      },
      {
        type: "fix",
        text: "Profile style: the \"Text\" custom colour now actually changes the page text — picking it recolours all the text instead of leaving it stuck white.",
      },
      {
        type: "fix",
        text: "Whispered bulletins now reveal when tapped from the dashboard and board, not just on the full bulletin page.",
      },
      {
        type: "improve",
        text: "Relationship types are now managed with a drag-to-nest tree (like the activity \"Customize\" menu) — nest, reorder, rename, recolour, and add sub-types.",
      },
      {
        type: "improve",
        text: "Profile style custom colours now show their current live colour instead of blank, so it's clear what each one controls — and you can clear any back to the app default.",
      },
      {
        type: "improve",
        text: "Profile style: the readable backing now extends fully behind the editor and the Notes/Board/Messages/Info tabs when a background image is set.",
      },
      {
        type: "improve",
        text: "Group profile: the Profile style section now sits under the bio (matching the alters page), and Undo/Redo sit beside the Save button on both edit pages.",
      },
      {
        type: "feature",
        text: "Press and hold a fronting chip on the dashboard for the full action menu — go to profile, pin, create subsystem, add to groups, and more — same as the alters page.",
      },
      {
        type: "feature",
        text: "New Relationships tab on each alter's profile to view and define their relationships (shared with the System Map).",
      },
      {
        type: "feature",
        text: "Alter and group edit pages now have Undo and Redo buttons next to Save.",
      },
      {
        type: "improve",
        text: "\"Create subsystem\" stays available in the press-and-hold menu even when an alter already has one — alters can have several.",
      },
      {
        type: "improve",
        text: "Profile style: custom colours are now laid out like Settings (four on top, four on bottom, wave on the right) and preview live as you change them; header/body sync is a compact control with a direction toggle and a live-link lock.",
      },
    ],
  },
  {
    date: "June 4, 2026",
    changes: [
      {
        type: "feature",
        text: "Profile style: the Header and Body each have their own full custom-colour palette now (like Settings → Appearance) — the header leaves out the wave colour, and the separate colours section is gone.",
      },
      {
        type: "feature",
        text: "Relationship types can now be nested under a parent to group them (e.g. Family → Sibling, Child).",
      },
      {
        type: "feature",
        text: "Alter-specific custom fields (in the Info tab) now support the same field types as system-wide fields — text, number, yes/no, and list — and format the same way.",
      },
      {
        type: "improve",
        text: "Archived alters now show an \"Archived\" tag (with one-tap Restore) on their profile, and archived members are tagged in a group's member list — so they're no longer mistaken for normal members.",
      },
      {
        type: "fix",
        text: "Fixed profile photos showing as broken images in several places — analytics, diary, system maps, fronting history and more.",
      },
      {
        type: "improve",
        text: "@mentions inside journal entries are now tappable and jump straight to that alter's profile.",
      },
      {
        type: "feature",
        text: "System Meetings: Open Dialogue now uses the real system chat — formatting toolbar, @mention and -signpost autocomplete — and you can keep it to the meeting or save it to a System Chat channel.",
      },
      {
        type: "improve",
        text: "System Meetings: there's now a single \"Notice who's near\" header, with the \"Choose who's near\" picker right under it.",
      },
      {
        type: "improve",
        text: "Profile edit: only the Profile-style card now gets a full colour backing over a background image — the rest of the form is backed per-section like the view page.",
      },
      {
        type: "improve",
        text: "Profile style now shows the full custom-colour palette — all 8 colours plus the wave colour — directly, instead of tucked behind a collapsed section.",
      },
      {
        type: "improve",
        text: "An alter's board / activity feed now shows post previews with their real formatting and images, instead of stripping them to plain text.",
      },
      {
        type: "improve",
        text: "System Meetings: present members now show as tappable cards like the \"Currently fronting\" widget — tap one to open its notes, emotions and symptoms.",
      },
      {
        type: "improve",
        text: "System Meetings: the Open Dialogue chat now stretches to the full width of the Invite Sharing card.",
      },
      {
        type: "fix",
        text: "An alter's profile photo no longer shows as a broken image at the top of their profile.",
      },
      {
        type: "fix",
        text: "Profile style: the in-profile Lineage tab and the \"System Fields\" label now take your colour backing over a background image, so they stay readable.",
      },
      {
        type: "improve",
        text: "System Meetings: \"Notice who's near\" is now a single section — the participants live inside the Step 2 block instead of a separate redundant card below it.",
      },
      {
        type: "improve",
        text: "Profile style: the nav tabs, Prev/Next/Edit buttons, group/subsystem labels, and your activity-feed cards now take your profile colour over a background image instead of floating transparently.",
      },
      {
        type: "feature",
        text: "Profile style: the header now has its own background-opacity slider, you can set all 8 page colours (plus wave) per profile, and there's a \"sync header ↔ body\" button.",
      },
      {
        type: "improve",
        text: "System Meetings: \"Notice who's near\" is now a single section — pick people through the Set Fronters modal, and each shows the same feelings / symptoms / note panel as Currently Fronting.",
      },
      {
        type: "fix",
        text: "System Meetings: the Open Dialogue space now works exactly like system chat (signposts, whispers, formatting), lives under Invite Sharing, and anyone you signpost is added to who's near. A note clarifies every field is optional.",
      },
      {
        type: "improve",
        text: "Settings → Appearance: the mobile bottom bar starts collapsed with a matching header, and the size sliders no longer get nudged while you scroll.",
      },
      {
        type: "feature",
        text: "System Meetings: turn on \"Open dialogue\" to get a chat space just for that meeting where alters can talk back and forth; the whole conversation saves with the meeting.",
      },
      {
        type: "improve",
        text: "System Meetings: pick who's present from a searchable list instead of typing each name.",
      },
      {
        type: "fix",
        text: "Appearance: the built-in preset, wave-colour, and font dropdowns no longer get cut off or covered — they open fully now.",
      },
      {
        type: "improve",
        text: "Appearance: the UI-size slider now shows a tick for every step; Dashboard, the bottom bar, and Upcoming plans are grouped into one \"Layout\" section, and the bottom-bar config autosaves.",
      },
      {
        type: "improve",
        text: "Settings → Appearance fully reorganised: UI size + touch/nav sliders up top, fonts as direct rows, a tidier Theme section (preset swatch dropdown, custom colours, wave colour), then Corner style, Presets, and Layout.",
      },
      {
        type: "feature",
        text: "Saving a theme preset now lets you pick exactly which parts to include — colours, fonts, UI size, corner style, layouts, system banner, terminology, and more.",
      },
      {
        type: "feature",
        text: "Profile style: set a full per-page colour palette (all 8 theme colours) that overrides the app theme on that profile — and the background colour now shows through as you lower the image opacity, filling the cards and inputs.",
      },
      {
        type: "improve",
        text: "The header wave colour can now be any of your palette colours or a fully custom colour.",
      },
      {
        type: "improve",
        text: "Removed the dashboard-grid editor from Settings — rearrange the dashboard grid directly on the dashboard page.",
      },
      {
        type: "fix",
        text: "Profile background colour no longer washes the whole page over a background image — it now fills the cards and entry windows (bio, sections, inputs) in both view and edit mode, with a \"Surface opacity\" slider to let the image show through.",
      },
      {
        type: "improve",
        text: "Removed the redundant \"labels in lists\" setting from Appearance — switch a name between display name, alias, or both from the toggle shown inline wherever alters are listed.",
      },
      {
        type: "improve",
        text: "Profile style: the Background and Text colour pickers now sit side by side to save space.",
      },
      {
        type: "improve",
        text: "Profile style: with a background image set, your background colour now fills the cards (bio, sections), and you can tune header opacity, image opacity, and a readability tint over the image.",
      },
      {
        type: "improve",
        text: "The alter profile's Edit page now matches the Add New Alter screen: avatar beside the name, and a single \"first appearance\" field replacing the separate birthday + origin-year fields.",
      },
      {
        type: "improve",
        text: "New alters no longer have a groups field while being created — you assign groups and subsystems from the profile once it's saved.",
      },
      {
        type: "improve",
        text: "In the Profile style editor, the Body options now sit directly under \"Profile style\" instead of in their own dropdown — only the Header stays collapsible.",
      },
      {
        type: "improve",
        text: "The Add/Edit alter screen now uses the same Profile style editor as everywhere else, gaining background-opacity and readability controls.",
      },
      {
        type: "improve",
        text: "Refreshed the first-run welcome screen with the app icon and a clearer description of what Oceans Symphony does.",
      },
      {
        type: "fix",
        text: "Colour pickers now respond to taps when opened from the Add New Alter / Group editors — previously the popup didn't register input and taps fell through to the page behind it.",
      },
      {
        type: "improve",
        text: "The first-run welcome and storage-setup screens are now a single screen, with a warmer, clearer intro.",
      },
      {
        type: "fix",
        text: "The \"choose root alter\" and \"parent group\" dropdowns in the alter/group editors no longer pop up in the wrong place or get cut off.",
      },
      {
        type: "improve",
        text: "The \"Parent group\" picker is now a nested, searchable dropdown that respects your group/subsystem nesting, and the members + subsystem options sit higher up the Add New Group form.",
      },
      {
        type: "improve",
        text: "Creating a group from Manage Groups now opens the full Add New Group screen (avatar, colour, bio, profile style) instead of just a name box.",
      },
      {
        type: "feature",
        text: "Triple-tapping to open the Grocery List privacy cover now shows a one-time \"What's this?\" explainer, with controls to change how many taps trigger it — or turn it off.",
      },
      {
        type: "improve",
        text: "Editing an alter's or group's profile from its page now uses the same tidy Header/Body style editor — including font choices — as the add-new screens.",
      },
      {
        type: "fix",
        text: "Profile background images no longer show a second, scrolling copy — the background is now a single fixed layer behind the whole page.",
      },
      {
        type: "improve",
        text: "The welcome intro now appears first, before the storage setup, when you open the app for the first time.",
      },
      {
        type: "improve",
        text: "Adding members while creating a new group now opens the full Manage Members picker (search, filters, grid/list) instead of a small dropdown — and all members stay visible there regardless of a group's hide settings.",
      },
      {
        type: "fix",
        text: "The colour pickers in the Add New Alter / Add New Group editors now open on top of the editor instead of behind it.",
      },
      {
        type: "improve",
        text: "Avatar buttons in the alter and group editors now wrap neatly under the picture instead of overflowing past it.",
      },
      {
        type: "improve",
        text: "Profile font choices now offer the same font list as Settings → Appearance.",
      },
      {
        type: "improve",
        text: "Assigning a new alter to groups now uses a nested, expandable picker that respects your group/subsystem nesting, instead of a flat dropdown.",
      },
      {
        type: "feature",
        text: "The Add/Edit alter screen is redesigned: name and avatar sit up top, a single \"first appearance\" field replaces the old birthday/origin-year pair, and there's a full bio editor.",
      },
      {
        type: "feature",
        text: "New Profile Style section when adding or editing an alter — set a header and background colour, image, text colour, and font, with the header styled separately from the body.",
      },
      {
        type: "feature",
        text: "Redesigned the Add New Group screen: avatar, subsystem root, parent group, a searchable member picker, bio, and the same Profile Style controls.",
      },
      {
        type: "feature",
        text: "New Group config (formerly member visibility): hide a group's members from Set Front, Friends, mentions/signposts/whispers, authorship lists, system maps, and analytics.",
      },
      {
        type: "feature",
        text: "First launch now opens with a short welcome explaining what Oceans Symphony is, before setup.",
      },
      {
        type: "fix",
        text: "The first-run disclaimer is no longer cut off at the top and bottom by the header and navigation bars.",
      },
    ],
  },
  {
    date: "June 1, 2026",
    changes: [
      {
        type: "improve",
        text: "The whole Settings menu now follows one clean layout — every section is a tidy list of collapsible subsections (collapsed by default), matching the redesigned Profile section.",
      },
      {
        type: "fix",
        text: "A group/subsystem's background image now fills the whole screen, not just the area behind the content.",
      },
      {
        type: "improve",
        text: "Profile settings polish: the view-count moved into the Profile header bar, the picture's buttons now wrap neatly under the picture, the banner preview tracks the height slider again, and the bio editor's Plain/Simple/Blocks/Raw switch is now icon-only.",
      },
      {
        type: "fix",
        text: "Press-and-hold menus (groups, alters, filters) no longer get cut off at the bottom behind the navigation bar.",
      },
      {
        type: "fix",
        text: "A group/subsystem's background image now stretches edge-to-edge instead of sitting in an inset, rounded box.",
      },
      {
        type: "improve",
        text: "Group/subsystem profiles can now set a Page text colour and Header text colour, the same as alter profiles.",
      },
      {
        type: "improve",
        text: "Settings section icons are now minimal, monochrome icons that follow your theme colour instead of colourful emoji.",
      },
      {
        type: "improve",
        text: "Profile settings rebuilt to match the new layout: picture and banner sit side by side with icon-only buttons, the terminology preset moved to the top and is now a dropdown, and banner options stay tidy in a collapsible section.",
      },
      {
        type: "improve",
        text: "Settings → Notifications now explains why out-of-app alerts (like a friend changing front) can lag or be missed when the app is closed, with steps to make Android background activity more reliable.",
      },
      {
        type: "improve",
        text: "Settings is getting a cleaner, more consistent layout. The Profile section is first: icon-only image buttons, and the banner options and terminology are now tidy collapsible subsections. More sections to follow.",
      },
      {
        type: "fix",
        text: "Friends: fixed friends sometimes seeing \"no one is fronting\" for your system even when someone was up front — the app was briefly sending an empty front while it loaded.",
      },
      {
        type: "fix",
        text: "Friends: friend-front alerts no longer come through twice. While the app is open you'll get an in-app toast; the out-of-app notification is handled separately so they don't double up.",
      },
      {
        type: "improve",
        text: "The bulletin Quick task's activity picker is now a nested, expandable list that keeps your category folders — the same as the Quick Check-In.",
      },
      {
        type: "improve",
        text: "Tidied the bulletin Quick task: Due date and Scheduled now share one pill, and Pin-to-dashboard + Mark-urgent moved inside the Priority pill.",
      },
      {
        type: "fix",
        text: "Activity day view no longer repeats your check-in emotions under every activity (and on every hour a long activity spans) — they now appear once, at the time you logged them.",
      },
      {
        type: "improve",
        text: "You can now choose how long \"infer presence from authored content\" counts around each post (30 minutes up to 6 hours) in Settings → Appearance.",
      },
      {
        type: "fix",
        text: "Custom fields on the Profile tab now show their rich text (colours, links, etc.) correctly instead of raw code.",
      },
      {
        type: "fix",
        text: "In the bio editor you can now apply a font and a text colour to the same text (and stack a highlight on top) — before it only kept one.",
      },
      {
        type: "improve",
        text: "Formatting toolbars now always open collapsed; tap \"More\" for the extra tools.",
      },
      {
        type: "improve",
        text: "PluralKit import no longer duplicates members you already imported from Simply Plural — it now matches on name, alias, or display name. Added an option to import using each member's PluralKit display name.",
      },
      {
        type: "fix",
        text: "Whispers are now clearly visible — they show a \"🔒 tap to reveal\" pill instead of a blank gap, so you can always see and tap them.",
      },
      {
        type: "improve",
        text: "The /w whisper now works partway through a message, not just at the start. The \"hide the whole thing?\" warning only appears if you use /w without [brackets] mid-message.",
      },
      {
        type: "feature",
        text: "Whispers now work in your notes too — \"/w @name [secret]\" hides the bracketed part in alter notes, to-do details, and activity/check-in notes, the same as in chat and bulletins.",
      },
      {
        type: "feature",
        text: "Whisper privately anywhere you post: type \"/w @name [secret]\" in chat, a bulletin, or a comment and only the bracketed part hides behind a tap-to-reveal bar. Leave the brackets off to hide the whole post.",
      },
      {
        type: "fix",
        text: "Links to other pages in the app now stay clickable after you send a chat message or post a bulletin — before they turned into plain text.",
      },
      {
        type: "improve",
        text: "The chat formatting toolbar now starts hidden — tap Format above the message box to reveal the bold/colour/etc. buttons. The channel list is no longer see-through, and the \"Direct Messages\" section is now \"Private channels\".",
      },
      {
        type: "improve",
        text: "On phones the chat channels list now slides in from the left as an overlay instead of replacing the conversation, and its button moved to the left of the chat header. Tap a channel or tap outside to slide it away.",
      },
      {
        type: "feature",
        text: "Private chat channels now double as a privacy safeguard: when none of their alters are fronting, the channel name is hidden in the sidebar and opening it asks \"this channel is private to X — view anyway?\". When a member is fronting it's fully open with no prompt.",
      },
      {
        type: "fix",
        text: "The \"Who's fronting?\" picker in Quick Check-In now has the same swipe gestures as the Set Fronters modal — tap to toggle, swipe-left (or hold) for primary, swipe-left-then-up to solo.",
      },
      {
        type: "improve",
        text: "Chat sidebar has an Edit button up top: turn it on to drag channels and categories into a new order (within their group) or tap any of them to edit. The new-channel/new-category toggle now reads plainly, and category colours use the app's full colour picker.",
      },
      {
        type: "feature",
        text: "System chat now has real nestable categories: the New button toggles to \"New category\" to make colour-coded, collapsible categories (up to 3 deep) and pick which channels go in them — channels show indented under their category, new categories sit at the top. Existing categories migrate automatically.",
      },
      {
        type: "improve",
        text: "The fronting shortcuts in the Quick Actions menu now use the same gestures as everywhere else: tap to set/add, swipe-left or long-press to make primary, swipe-left-then-up to solo, swipe-right to toggle front.",
      },
      {
        type: "improve",
        text: "The bulletin-board Quick task now has all the to-do options — due date, scheduled date, activity, priority, a goal, a note, plus Pin-to-dashboard and Mark-urgent toggles — each as an expandable pill so it stays tidy.",
      },
      {
        type: "improve",
        text: "You can now mark a to-do urgent straight from the bulletin board: press and hold the task and choose \"Mark as urgent.\"",
      },
      {
        type: "improve",
        text: "Formatting toolbar: added a \"clear formatting\" eraser button (strip styles / go back to plain text), and the \"?\" guide now explains that colours and Fun effects apply to text you've selected first.",
      },
      {
        type: "improve",
        text: "PluralKit member import now lets you choose how it reconciles — update + add new (default), only add new, or replace all — like the Simply Plural import.",
      },
      {
        type: "fix",
        text: "Export to PluralKit was silently failing: locally-uploaded avatars and HTML bios no longer break the upload (local images are skipped; bios send as plain text), and failures now tell you why.",
      },
      {
        type: "fix",
        text: "Emotion analytics no longer lists deleted or legacy alters as raw ID strings — unrecognized alters are skipped.",
      },
      {
        type: "improve",
        text: "The Plain bio editor — also used for journals and profile fields — now shares system chat's upgraded toolbar: toggle-style bold/italic/headings (tap once, keep typing styled), the tidy Basic/More/Fun layout with a \"?\" guide, the censor bar, and the template-field button.",
      },
      {
        type: "feature",
        text: "Analytics can now infer who was present from what alters write: posting a chat message, bulletin, or journal counts as being \"around\" for ~2 hours, so activities, emotions and symptoms get attributed to that alter even without fronting tracking. On by default — toggle in Settings → Customization.",
      },
      {
        type: "improve",
        text: "Each \"Coming up\" plans panel on the dashboard now keeps its own count/time-window — so you can have one showing just today and another showing the week. (It used to be a single shared setting.)",
      },
      {
        type: "improve",
        text: "Quick plans (no set time) now show in their own section at the top of the Activity Tracker's day view, instead of being tucked into the 11pm slot.",
      },
      {
        type: "improve",
        text: "Whisper messages now stay hidden (blurred) until tapped. If a recipient is currently fronting it reveals on tap; otherwise it first asks \"this message is only intended for X — display?\".",
      },
      {
        type: "improve",
        text: "Quick tasks from the bulletin board now expand into pills — set a due date, priority, note, or pin it to the dashboard without leaving the board.",
      },
      {
        type: "improve",
        text: "The \"Plan something\" box on the dashboard is slimmer so it takes up less space.",
      },
      {
        type: "improve",
        text: "The system picture and banner can now be picked from your saved Image Assets, not just uploaded or pasted as a URL.",
      },
      {
        type: "fix",
        text: "The system banner no longer shows on individual alter or subsystem profiles (they have their own background) — it stays on the dashboard and alters page.",
      },
      {
        type: "improve",
        text: "System chat composer now formats text inline as you type — bold looks bold, no raw tags — just like the Plain bio editor, with @mentions, -signposts, and /w whispers all still working.",
      },
      {
        type: "improve",
        text: "Chat formatting buttons now toggle like a normal editor: tap Bold and keep typing in bold until you tap it off (same for italic, headings, lists, etc.) — no need to select text first.",
      },
      {
        type: "feature",
        text: "Direct Messages in system chat: mark a channel \"Private\" to limit it to specific alters — it shows under a Direct Messages section with a lock, and only those alters can be picked as the speaker.",
      },
      {
        type: "feature",
        text: "System chat whispers: type \"/w @name your message\" to post a private, lock-marked whisper to specific alters in the channel.",
      },
      {
        type: "feature",
        text: "New Authorship analytics (Analytics → Authorship): see what each alter has written across chat, the bulletin board, comments, and journals.",
      },
      {
        type: "fix",
        text: "An alter's background image now fills the whole profile screen too (same fix as groups) — the header image still stays up top as the banner.",
      },
      {
        type: "fix",
        text: "A group/subsystem's background image now fills the whole screen instead of being trapped in the header — the separate header image still stays up top as the banner.",
      },
      {
        type: "improve",
        text: "System chat and the bulletin board now share the same smart @mention / -signpost picker, and it's newly available on alter notes and the dashboard status field.",
      },
      {
        type: "improve",
        text: "The @mention picker is smarter everywhere it appears (check-ins, tasks, activities, journals): it now works when you edit mid-text — not just at the end — and shows avatars, your custom alter labels, and respects \"hide from mentions\".",
      },
      {
        type: "feature",
        text: "New censor bar: wrap text in ||double bars|| (or tap the new toolbar button) to hide it behind a bar that reveals when tapped — handy for sensitive info, in bios, bulletins, and chat.",
      },
      {
        type: "improve",
        text: "Formatting toolbar: the \"?\" guide now shows the real button icons, the float/wave text effects actually animate now, and the bio-only \"make editable\" button no longer clutters the chat box.",
      },
      {
        type: "fix",
        text: "Editing a repeating plan's whole series no longer forces one occurrence's done/scheduled state onto the others — each keeps the status that fits its own date.",
      },
      {
        type: "hotfix",
        text: "Internal hardening: safer encryption-password changes, an image-block parsing fix, and grounding-preference import de-duplication.",
      },
      {
        type: "fix",
        text: "Front/primary pop-up messages and buttons now use your custom terms (e.g. \"headmate\" instead of \"fronter\") instead of the hardcoded defaults.",
      },
      {
        type: "fix",
        text: "The link button in the Plain bio editor now opens a proper input box (it used a browser prompt that did nothing in the app).",
      },
      {
        type: "fix",
        text: "Weekly goal progress now counts only this week's activities that actually happened (scheduled/skipped/cancelled plans no longer inflate it).",
      },
      {
        type: "fix",
        text: "\"Upcoming plans\" no longer shows an empty header for plans you've already marked done/skipped, and a same-day quick plan stays \"scheduled\" all day instead of flipping to logged late at night.",
      },
      {
        type: "fix",
        text: "@mentions no longer fire for the wrong alter — mentioning \"@Sam\" no longer also pings \"Samantha\" (and vice-versa).",
      },
      {
        type: "fix",
        text: "System banner no longer overflows the screen width (it was causing the whole app to scroll sideways).",
      },
      {
        type: "fix",
        text: "System Chat: the message box and formatting bar no longer get pushed off the bottom of the screen as messages pile up.",
      },
      {
        type: "improve",
        text: "Simplified the chat/text formatting bar: clearer icons and just the basics by default, with structural tools (headings, lists, quote, alignment…) under \"More\" and the decorative effects under a nested \"Fun\". A \"?\" guide explains them.",
      },
      {
        type: "fix",
        text: "Alter avatars now show everywhere again — the alters list, group/subsystem member lists, current-fronters chips, and the press-and-hold menu were showing a blank icon for some saved images.",
      },
      {
        type: "fix",
        text: "Deleting a bulletin comment no longer fails behind the scenes (it was throwing an error and not refreshing).",
      },
      {
        type: "fix",
        text: "Therapy report: the emotion check-in \"who\" column and the Sleep section now fill in correctly instead of coming up blank.",
      },
      {
        type: "fix",
        text: "Bulletin Board and To-Do List are now listed in the side menu.",
      },
      {
        type: "fix",
        text: "Your system banner no longer gets covered up on the Groups manager and Privacy pages.",
      },
      {
        type: "fix",
        text: "Front history: hovering a session shows its note text instead of raw code, and downloading the extra fonts now reports failure correctly when you're offline.",
      },
      {
        type: "hotfix",
        text: "Deleted chat messages no longer show up in search; separated reminder/plan notification id ranges; corrected the encryption detail in the privacy notice.",
      },
      {
        type: "fix",
        text: "PluralKit import no longer duplicates alters that came from Simply Plural — it now matches existing alters by name and links them to PluralKit, so re-imports update them in place. (Existing duplicates can still be merged via System History.)",
      },
      {
        type: "improve",
        text: "Formatting toolbar: added a \"?\" button that explains what each tool does (advanced tools tucked under \"More\"), and the font menu no longer hides behind other elements in the system chat.",
      },
      {
        type: "improve",
        text: "System banner: added a soft readability wash behind the top of the page so titles and headers stay legible over the image.",
      },
      {
        type: "fix",
        text: "The Activity Tracker no longer paints over your system banner — it now shows behind the top of the page like everywhere else.",
      },
      {
        type: "improve",
        text: "The banner height slider now previews the real height as you drag it.",
      },
      {
        type: "improve",
        text: "Your system banner now shows edge-to-edge behind the top of your pages, with controls for its height, image position, and which pages it appears on (Settings → System Profile).",
      },
      {
        type: "improve",
        text: "Merged the separate system description into the system bio — now just one place to write about your system.",
      },
      {
        type: "fix",
        text: "Activity tracker week view: the hour labels now line up with the top of each row (where the hour begins) instead of the middle.",
      },
      {
        type: "improve",
        text: "Bulletin board \"Plan something…\" is now a single line that expands when you tap it, with a Quick-plan toggle — and it now properly creates the plan in your Activity Tracker.",
      },
      {
        type: "fix",
        text: "Fixed editing a profile bio template: typing into a template field in the Simple editor now saves instead of being silently discarded.",
      },
    ],
  },
  {
    date: "May 31, 2026",
    changes: [
      {
        type: "fix",
        text: "Activity tracker day view: the hour labels now sit at the top of each hour's cell (where the hour begins) instead of floating in the middle.",
      },
      {
        type: "feature",
        text: "New \"Rich text\" custom field type — write formatted notes (bold, lists, links, images) on a profile and they show up formatted.",
      },
      {
        type: "feature",
        text: "Your system now has its own profile — add a banner image and a longer formatted bio (Settings → System Profile), shown at the top of the alters page.",
      },
      {
        type: "improve",
        text: "Added 14 more fonts (Quicksand, Comfortaa, EB Garamond, Bebas Neue, JetBrains Mono…) as an optional one-time download in Settings → Appearance, so they don't bloat the app for everyone.",
      },
      {
        type: "improve",
        text: "Groups and subsystems now show their name in their own colour across the app — in folders, breadcrumbs, profiles, and menus — kept readable against your theme.",
      },
      {
        type: "feature",
        text: "Make a quick plan right from the bulletin board — type a title to schedule it for today, with optional time, category, length, and more behind tap-to-expand pills.",
      },
      {
        type: "improve",
        text: "Bulletin board: the full post box now opens as soon as you tap the field, not once you start typing.",
      },
      {
        type: "improve",
        text: "Logging an activity: if your search doesn't match anything, you can now create that activity right there — everywhere activities are picked.",
      },
      {
        type: "fix",
        text: "System Chat: removed an empty gap that appeared below the channel list and message box until you scrolled.",
      },
      {
        type: "fix",
        text: "Alter profile background images now show behind the whole page again, not just the header — including ones that previously appeared blank.",
      },
      {
        type: "improve",
        text: "Ending a sleep log now works just like logging a past sleep — set interruption counts/times, save the note to your Dream Journal, and it records your notes correctly.",
      },
      {
        type: "improve",
        text: "Wider image support: WebP, AVIF and animated images now keep their transparency and animation instead of being flattened.",
      },
      {
        type: "fix",
        text: "Alters grid: expanding a nested subsystem no longer expands every other copy of that alter. Deeper subsystems now drill in with a breadcrumb (like the list view) instead of redirecting to their profile.",
      },
    ],
  },
  {
    date: "May 30, 2026",
    changes: [
      {
        type: "feature",
        text: "Group & subsystem profiles now have tabs: Profile, Board, and Notes. Each group gets its own private bulletin board (posts, comments, polls — just like the main one, but isolated to that group) and its own notes.",
      },
      {
        type: "improve",
        text: "Tapping a group or subsystem on an alter's profile now opens that group/subsystem's profile page.",
      },
      {
        type: "fix",
        text: "System Map: filtering by a group now correctly shows that group's members — it was collapsing to a single alter. You can now filter by subsystem too.",
      },
      {
        type: "improve",
        text: "Group & subsystem profiles: the members list now uses the same chips as the alters page (with correct avatars). Front/primary can't be changed from there, but press-and-hold opens the full menu.",
      },
      {
        type: "improve",
        text: "The press-and-hold alter menu can now remove an alter from a subsystem they belong to.",
      },
      {
        type: "feature",
        text: "Press and hold a pinned alter for the same quick menu as the alters list — open profile, set/remove front, make primary, unpin, add to groups, and more.",
      },
      {
        type: "fix",
        text: "Fixed a bug where a barely-started swipe on a pinned alter could leave taps unresponsive (only scrolling worked). Abandoned swipes now cleanly do nothing.",
      },
      {
        type: "fix",
        text: "The 🖼 \"choose from assets\" picker was showing empty — it now lists every stored image (avatars, backgrounds, uploads, and more), like the Assets page, sorted into folders.",
      },
      {
        type: "improve",
        text: "Image Assets page: folders are now collapsible, you can create/rename/reorder your own folders, and big folders load more images as you scroll.",
      },
      {
        type: "improve",
        text: "Global search now also finds grounding techniques and inner-world map locations.",
      },
      {
        type: "feature",
        text: "New Image Assets page (in the menu): every image you've stored in the app, auto-sorted into folders. Rename, organise into folders, bulk-upload, delete, and reuse any image anywhere.",
      },
      {
        type: "improve",
        text: "You can now insert images from your assets into bios, bulletins, comments and chat — tap the 🖼 button in the toolbar.",
      },
      {
        type: "improve",
        text: "Global search now finds subsystems (opening their profile) and your chat messages too.",
      },
      {
        type: "feature",
        text: "New image Assets library: upload images once (in bulk too), sort them into folders, and reuse any of them anywhere that takes a picture — tap the 🖼 button next to any image upload. No re-uploading or duplicate storage, and they're included in backups.",
      },
      {
        type: "improve",
        text: "Avatars, headers and backgrounds (on alter and group profiles, and the add-new form) now have a \"choose from assets\" button beside Upload.",
      },
      {
        type: "feature",
        text: "If an alter owns several subsystems, you can set a custom image for their combined subsystems chip — pick it from your assets in their edit profile.",
      },
      {
        type: "improve",
        text: "The alters page search bar and filters now sit just above the alters list (below the groups section).",
      },
      {
        type: "improve",
        text: "Groups and subsystems now show their own custom image (when set) everywhere their icon appears — folders, choosers, menus and chips — not just in a couple of spots.",
      },
      {
        type: "improve",
        text: "System Chat: the \"choose speaker(s)\" picker is now a clean centered popup with search, instead of floating behind the keyboard.",
      },
      {
        type: "improve",
        text: "Coming back from an alter's profile now returns you to where you were in the alters list — the nested subsystem or group you were browsing — instead of jumping to the top.",
      },
      {
        type: "improve",
        text: "In the alters list, deeply nested subsystems now \"drill in\" with a breadcrumb (like the groups section) instead of opening the subsystem's profile — so you can keep exploring on the same page and tap the breadcrumb to back out.",
      },
      {
        type: "improve",
        text: "Creating a member from a subsystem now opens the full \"Add new\" form prefilled into that subsystem, so you can fill out the whole profile at once. That form can now also drop the new alter into groups/subsystems.",
      },
      {
        type: "fix",
        text: "You can now set an alter's emoji from their edit profile page, not only when first adding them.",
      },
      {
        type: "improve",
        text: "In the alters list, expanding a subsystem now highlights its icon in a brighter shade of the subsystem's own colour instead of a blue ring.",
      },
      {
        type: "improve",
        text: "The groups section of the alters page now behaves like the alters section: swipe a member to set front, press and hold for the quick menu, names/icons blur with screenshot mode, and the grid/list view applies.",
      },
      {
        type: "feature",
        text: "Press and hold a group folder for a popup to manage members, assign a \"root\" (turn it into a subsystem), or open its profile.",
      },
      {
        type: "improve",
        text: "Group profile: the \"Owner\" field is now called \"Root\" and uses a searchable alter picker instead of a plain dropdown.",
      },
      {
        type: "fix",
        text: "Journals: the author filter's alter list can now be scrolled (it was getting clipped).",
      },
      {
        type: "improve",
        text: "Subsystems are now manageable like groups: press and hold one in the alters list (or tap its tile in grid view, or open it in Manage Groups) for a popup to manage members, create a new member, or open its profile.",
      },
      {
        type: "improve",
        text: "The alter press-and-hold menu can now pin or unpin an alter to the top of the alters page.",
      },
      {
        type: "fix",
        text: "GIFs now stay animated when set as a profile background (not just the header) — some uploads weren't being recognised as GIFs and got flattened.",
      },
      {
        type: "fix",
        text: "Member avatars now display correctly in the Manage Group Members picker.",
      },
      {
        type: "improve",
        text: "The bio editor's mode help now accurately explains Plain, Simple (edit only template-marked spots), Blocks, and Raw.",
      },
      {
        type: "improve",
        text: "The alters page filter is now a proper popup: switch between nested/flat lists, multi-select groups and subsystems (searchable pills), match Any or All of them, and Clear all.",
      },
      {
        type: "fix",
        text: "Fixed a bug where tapping a group in the groups section could carry through and open an alter's profile that appeared underneath it.",
      },
      {
        type: "feature",
        text: "Press and hold an alter on the alters page for a quick menu: open their profile, create or open their subsystem, add/remove from front, make/demote primary, or add them to groups.",
      },
      {
        type: "improve",
        text: "An alter's subsystems now show on their profile, just below Groups.",
      },
      {
        type: "improve",
        text: "The profile's group editor is now labelled \"Edit groups\" and splits Groups and subsystems into separate tabs.",
      },
      {
        type: "feature",
        text: "Bulletin comments and replies now have a Fancy mode too — tap the ✨ button by the box for a formatting toolbar plus image/GIF upload. Comments also show @mentions as links now.",
      },
      {
        type: "feature",
        text: "System Chat now supports formatting and image/GIF uploads — a toolbar sits under the message box. @mentions and -signposts work exactly as before.",
      },
      {
        type: "improve",
        text: "Press and hold a subsystem in the alters list (or a group in the groups section) to jump straight to its profile page. Holding is ignored while you're scrolling.",
      },
      {
        type: "feature",
        text: "Groups can now hide their members from the alters list and/or from @mention & -signpost suggestions — toggle these on the group's profile page.",
      },
      {
        type: "feature",
        text: "The alters page has a new filter next to search: show just one group's or subsystem's members, or list every alter flat (unnested).",
      },
      {
        type: "feature",
        text: "Bulletin board now has a Fancy mode — a formatting toolbar (bold, colours, headings, boxes, fonts) plus image and GIF upload. Toggle Simple/Fancy above the box; @mentions and -signposts work exactly the same either way.",
      },
      {
        type: "improve",
        text: "In the alters list, the subsystem expander now sits next to the activity bolt (instead of below the chip) and can show the subsystem's own avatar — matching the groups section.",
      },
      {
        type: "fix",
        text: "Member profile pictures now display correctly on group/subsystem profile pages.",
      },
      {
        type: "improve",
        text: "Expanding an empty subsystem in the alters list now shows an \"add a member\" slot so you can populate it right there.",
      },
      {
        type: "improve",
        text: "You can now open a group or subsystem's profile straight from Manage Groups (an open-profile button on the selected group).",
      },
      {
        type: "feature",
        text: "Groups and subsystems now have their own profile page — give them a name, emoji, colour, avatar, banner/background, description, an owner (which makes it a subsystem), and manage members, just like an alter's profile. Tap a subsystem to open it.",
      },
      {
        type: "fix",
        text: "You can now expand a nested subsystem right inside the alters grid — before, it only opened the profile.",
      },
      {
        type: "improve",
        text: "Subsystems are hidden from the Groups list by default now; a Subsystems toggle reveals them there when you want.",
      },
      {
        type: "improve",
        text: "In the alters list, the subsystem expander shows the subsystem's own folder icon (or its avatar, if you set one), matching the groups section.",
      },
      {
        type: "fix",
        text: "Animated GIFs now stay animated when set as a profile picture, banner, or background (they were being flattened to a still). Large GIFs show a quick storage warning.",
      },
      {
        type: "fix",
        text: "Tapping a subsystem on an alter's profile now opens the member editor right there, instead of jumping you to the Groups page.",
      },
      {
        type: "improve",
        text: "When adding members to a subsystem, alters that would create a loop are greyed out with a short explanation, so the nesting can't get corrupted.",
      },
      {
        type: "feature",
        text: "Alters grid view: a subsystem owner now has a \"Members\" chevron — expanding it shows the subsystem's members in a tinted card (in the owner's colour) right below them, so it's clear who belongs to it.",
      },
      {
        type: "improve",
        text: "Manage Groups now has a separate Subsystems tab, so alter-owned subsystems no longer mix in with your regular groups. Tap one to manage its members.",
      },
      {
        type: "feature",
        text: "Bio editor (Plain mode): an image button in the toolbar lets you upload a picture straight into your bio — no need to switch to the Blocks editor. Animated GIFs keep their animation.",
      },
      {
        type: "improve",
        text: "Bio editor: a help button (?) now explains what the Plain / Simple / Blocks / Raw editing modes each do.",
      },
      {
        type: "fix",
        text: "Opening a subsystem no longer lists every alter — it now correctly shows just that subsystem's members.",
      },
      {
        type: "fix",
        text: "The Manage Group Members picker no longer lists archived alters.",
      },
      {
        type: "improve",
        text: "Manage Group Members: tap anywhere on an alter's row to add/remove them — no need to hit the small checkbox.",
      },
      {
        type: "improve",
        text: "Pinned gallery: fronting alters are now shown with a larger icon (like the alters grid) instead of a glow.",
      },
      {
        type: "feature",
        text: "Subsystems now nest right in the alters list: an alter that owns a subsystem shows an expander on their row, and tapping it reveals the members indented beneath (deeper subsystems keep expanding, switching to an \"open\" link once the nesting gets too deep to stay readable).",
      },
      {
        type: "fix",
        text: "Alters listed inside a group on the alters page now render as a single clean row (matching the main alters list) instead of a doubled-up box-in-a-box.",
      },
      {
        type: "fix",
        text: "Hardened against a rare freeze where the app stopped responding to taps (but still scrolled) after the phone slept and woke. An interrupted drag of the floating Grounding bubble could leave touch handling wedged; that state is now always cleaned up when the app goes to the background.",
      },
      {
        type: "improve",
        text: "Pinned gallery: fronting alters now have a bold glowing ring so it's clear at a glance who's active.",
      },
      {
        type: "improve",
        text: "Pinned gallery: the sole-fronter gesture is now a deliberate swipe up, THEN left (not a loose upper-left diagonal), so it won't fire by accident.",
      },
      {
        type: "feature",
        text: "Subsystems: when an alter inside a subsystem owns their own subsystem, a folder button on their row lets you drill into it — nested navigation with breadcrumbs, like groups.",
      },
      {
        type: "fix",
        text: "The floating Grounding bubble can no longer be dragged up behind the top header where it got stuck — it now stays clear of the header, and any bubble already stuck there is freed on next open.",
      },
      {
        type: "feature",
        text: "Subsystems (first part): an alter can own a group as their subsystem. Create one from the alter's profile (Groups section → Create subsystem); when you open that group the parent alter shows at the top. More subsystem tools are on the way.",
      },
      {
        type: "fix",
        text: "Fixed the app becoming unresponsive — header and bottom nav not tapping — after pinning an alter. A pin popup could get stuck over the screen; that popup is gone, and pinning now lives as a Pin button on the alter's profile.",
      },
      {
        type: "improve",
        text: "Once you've pinned an alter, the pinned gallery now appears on the dashboard automatically, just below Currently Fronting. Hide it anytime in Settings → Appearance → Dashboard layout.",
      },
      {
        type: "improve",
        text: "Pinned gallery gestures: tap an alter to open them, swipe up to add to front (or toggle primary if they're already fronting), swipe down to remove from front, and swipe up-and-right to make them the sole fronter. The chip follows your finger — so if you grab one by accident while scrolling, you can move it back to the middle and nothing happens.",
      },
      {
        type: "fix",
        text: "Pinned gallery on the dashboard now lands just below Currently Fronting instead of at the bottom of the page.",
      },
      {
        type: "improve",
        text: "The pinned-alters gallery can now be added to the Dashboard too — turn it on under Settings → Appearance → Dashboard layout.",
      },
      {
        type: "fix",
        text: "Markdown in text custom fields now renders on the alter's Profile tab, not just the Info tab.",
      },
      {
        type: "feature",
        text: "Alters can have an emoji/symbol — set it next to the name in the edit screen, and it shows beside their name on the profile and in lists.",
      },
      {
        type: "feature",
        text: "Pin alters! Tap the Pin button at the top-left of an alter's profile and they appear in a quick-access gallery at the top of the alters page (and on the dashboard). It's just a shortcut — they stay in their group and list too.",
      },
      {
        type: "feature",
        text: "Text-type custom fields (and alter-specific fields) now support Markdown — use **bold**, *italics*, lists, and links in them. Other field types are unchanged.",
      },
      {
        type: "fix",
        text: "Removed the duplicate \"Back\" button on alter profiles — the app header already has one.",
      },
    ],
  },
  {
    date: "May 26, 2026",
    changes: [
      {
        type: "improve",
        text: "Bulletin posts and comments now show the actual day and time of day next to the \"N days ago\" — e.g. \"May 26 at 3:42 PM · 2 hours ago\".",
      },
      {
        type: "improve",
        text: "System Check-In feelings now save as a full Quick Check-In — the alters present in Step 2 attach as the check-in's fronting alters, and the sensations + notes text folds into the EmotionCheckIn note. Means analytics, therapy reports, and the Check-In Log all see the full context instead of just an unattributed emotion list.",
      },
      {
        type: "improve",
        text: "Therapy report: \"Diary Cards\" section relabelled to \"DBT tracking\" — the underlying data still flows through, but the standalone Diary Card feature is gone (it's collected automatically when you use Quick Check-In now). PDF, plain-text, and section picker all updated.",
      },
      {
        type: "improve",
        text: "System Check-In step 2 (\"Notice who's near\"): \"Feelings noticed\" is now the same emotion-wheel picker used in Quick Check-In, instead of a free-text box. Past notes still display correctly.",
      },
      {
        type: "feature",
        text: "Settings → Accessibility now has a toggle to hide the floating Grounding bubble. Grounding is still reachable from the sidebar when the bubble is off.",
      },
      {
        type: "improve",
        text: "Check-In Log analytics: hovering a day on any per-day chart now highlights the same day on every other per-day chart — Emotional Balance, Body States, Entry Frequency, Distress Rate, and Mood Trend all share a cursor so you can read across them at once.",
      },
      {
        type: "fix",
        text: "Check-In Log analytics distress rate now actually works — it counts check-ins that include an emotion you've marked distressing (Settings → Emotions), instead of relying on a flag that nothing in the app ever sets.",
      },
      {
        type: "improve",
        text: "Check-In Log analytics: new \"Body & Nervous System States\" card breaks every body-category emotion into Calm / Flight / Fight / Freeze / Collapse, with a balance bar and per-day stacked trend.",
      },
      {
        type: "improve",
        text: "Added a Discord support server link to the top of Settings, next to Template gallery and Latest releases.",
      },
      {
        type: "improve",
        text: "Quick plans always default to today — even when the quick-plan toggle was already on from a previous use. Regular plans still default to tomorrow.",
      },
      {
        type: "improve",
        text: "Check-In Log analytics: emotions now grouped by Good / Neutral / Bad / Body category (taken from the emotion wheel) with an overall balance bar + per-day stacked trend. New \"Time of Day\" chart shows when you check in and which hours skew distressing. Per-alter patterns table surfaces each alter's dominant emotion category, top emotion, and distress rate. New \"When Distress Showed Up\" section finds the symptoms, emotions, and activities that co-occurred within ±30 minutes of each distress check-in.",
      },
      {
        type: "improve",
        text: "Check-In Log analytics now pulls from check-ins, symptom check-ins, status notes, per-alter session emotions/symptoms, activities, and diary cards — not just diary cards. New \"Entry Frequency\" and \"Distress Rate\" charts replace the always-empty Intensity chart, plus a summary card with totals at the top.",
      },
      {
        type: "fix",
        text: "Check-In Log analytics now shows a helpful hint when your selected range is empty but you have entries outside it — and the Analytics button is now always available, not gated on diary cards.",
      },
      {
        type: "fix",
        text: "Changing the \"front\" terminology now auto-conjugates correctly — typing \"control\" as the base term gives you \"controlling\" / \"controller\" instead of leaving stale \"fronting\" / \"fronter\" overrides in place. (If you already saved a bad value, open Settings → Terminology → Advanced and clear the Fronting / Fronter fields manually.)",
      },
      {
        type: "fix",
        text: "Pinch-zoom no longer accidentally opens the grocery list cover — multi-finger gestures (pinching the Inner World map, etc.) now clear the privacy-tap counter instead of adding to it.",
      },
      {
        type: "improve",
        text: "Analytics map now runs its layout in a background thread, so very large systems no longer freeze the page while it builds. A \"Building layout…\" spinner shows while it works, and you can switch tabs or tap around freely in the meantime.",
      },
      {
        type: "feature",
        text: "New \"Show me around\" prompt appears the first time you open each page — explore one page at a time instead of taking the whole tour at once. Toggle or replay in Settings → About & help.",
      },
      {
        type: "improve",
        text: "Tour and welcome guide are less wordy — trimmed the repeated paragraph spelling out every possible way to interpret fronting.",
      },
      {
        type: "improve",
        text: "Default dashboard order: Pinned tasks now sit below the Quick Check-In button so the tour can scroll to the check-in without the bottom bar covering it. Existing custom layouts are untouched.",
      },
      {
        type: "fix",
        text: "Tour layout fixed when it opens a modal — the tour card no longer flies to the top of the screen, and highlights inside modals (sort, triggered, journal in Set Fronters) are now visible.",
      },
      {
        type: "improve",
        text: "Removed the dismissable \"no right way to set front\" hint that appeared every time the Set Fronters modal opened.",
      },
      {
        type: "improve",
        text: "Journals: \"New folder\" and \"New entry\" buttons are stacked vertically and a touch smaller, giving more horizontal room for the folder name and entry count.",
      },
      {
        type: "improve",
        text: "Dashboard: \"Pinned tasks\" now uses the same compact section-label header as Coming up, Pinned, and Active symptoms — no more outlier card with extra padding.",
      },
      {
        type: "improve",
        text: "Native app: top header is a bit shorter, removing the excess space below the title and icons.",
      },
      {
        type: "improve",
        text: "Dashboard: pinned to-dos now look the same whether they were pinned from the To-Do page or from the bulletin board.",
      },
      {
        type: "improve",
        text: "Dashboard: more breathing room between Active Symptoms and the Quick Check-In button.",
      },
      {
        type: "improve",
        text: "Settings → Data & privacy: Backup & Export and Auto-backup are now the first two items in the section, ahead of storage mode and other less-frequent controls.",
      },
      {
        type: "feature",
        text: "Coming-up plans on the dashboard now has its own settings cog — tap it to change how many plans show (count or time window) without opening Settings.",
      },
      {
        type: "improve",
        text: "Active Symptoms popup: severity can now be set to 0 (\"not bothering right now\") without ending the session — handy for quick adjustments while a symptom comes and goes.",
      },
      {
        type: "fix",
        text: "Very large systems no longer crash the Analytics Map. The Analytics tab now shows a friendly \"taking a breather\" message and the Inner World map stays accessible. Working on a better long-term fix for large systems.",
      },
      {
        type: "fix",
        text: "Importing a backup in \"Add new\" mode no longer creates duplicate copies of the default daily tasks.",
      },
      {
        type: "improve",
        text: "Privacy notice on the onboarding screen reads correctly whether you're in the app or in a browser.",
      },
      {
        type: "improve",
        text: "Onboarding screen is a little cleaner — removed the redundant \"Check releases on GitHub\" prompt above the privacy notice.",
      },
      {
        type: "fix",
        text: "Editing a fronter's symptoms from the dashboard no longer wipes symptoms you'd already saved on that session.",
      },
      {
        type: "fix",
        text: "Simply Plural import no longer fails with a network error — the data sync now goes through cleanly.",
      },
      {
        type: "fix",
        text: "Deleting all local data now returns you to the welcome/setup screen instead of an empty dashboard.",
      },
      {
        type: "fix",
        text: "Removed a Back button on the first-run setup screen that didn't go anywhere.",
      },
      {
        type: "improve",
        text: "Cleaned up the dashboard and settings — removed the older-version data-migration banners and the first-launch migration prompt.",
      },
      {
        type: "fix",
        text: "Notification position now works — in-app banners appear in the corner you pick under Notifications → Where they appear, instead of always at the top.",
      },
      {
        type: "fix",
        text: "Number fields (like the dashboard's \"show N bulletins\" and the System Map co-fronter count) can now be cleared and typed into — they no longer snap back to the old value.",
      },
      {
        type: "feature",
        text: "Set front: swipe an alter left then up to clear the current front and make them the sole fronter — handy if your system doesn't co-front. Works on the alters list, dashboard, and Set Fronters screen.",
      },
      {
        type: "fix",
        text: "Daily Tasks: the done/undone toggles no longer look oversized when large touch targets are turned on.",
      },
      {
        type: "fix",
        text: "Dashboard: tapping a pinned daily task now jumps to its page (Journal, Check-in, etc.), like it does on the Daily Tasks page.",
      },
    ],
  },
  {
    date: "May 25, 2026",
    changes: [
      {
        type: "fix",
        text: "System Map no longer freezes the app when opened by systems with a large number of alters.",
      },
      {
        type: "fix",
        text: "Activity Tracker: tapping an activity in the weekly grid now opens its info popover — on touch it often wouldn't appear before.",
      },
      {
        type: "improve",
        text: "Activity Tracker: pinch-to-zoom on the weekly grid is more responsive.",
      },
      {
        type: "feature",
        text: "Daily Tasks: one \"Hide completed\" toggle drops finished tasks from the list; tap it again (\"Show completed\") to reveal them. It sticks across sessions.",
      },
      {
        type: "improve",
        text: "Alter profile: the Alias field now notes that it's used as a shorthand for @ mentions and - signposts.",
      },
      {
        type: "improve",
        text: "Activity Tracker: switching the grid interval (1h / 30m / 15m) now keeps the hour lines in the same place — the row height scales so an hour always occupies the same space. Hour lines are solid and bold, 30-minute lines lighter, and 15-minute lines a light dashed line.",
      },
    ],
  },
  {
    date: "May 24, 2026",
    changes: [
      {
        type: "fix",
        text: "End sleep log: sleep quality is now set with tappable 1–10 buttons instead of a drag slider that wouldn't respond to touch, and the modal scrolls so Save stays reachable.",
      },
      {
        type: "fix",
        text: "Set Fronters: the Save button is no longer pushed off-screen when you expand the triggered-switch options — the toggles now scroll and the buttons stay pinned.",
      },
      {
        type: "fix",
        text: "Toggle switches no longer look oversized/broken when large touch targets are on.",
      },
      {
        type: "fix",
        text: "Chat: the default \"general\" channel no longer duplicates itself. Opening Chat on a fresh load could spawn a new \"general\" before existing channels finished loading.",
      },
    ],
  },
  {
    date: "May 23, 2026",
    changes: [
      {
        type: "feature",
        text: "Weekly Goals can now target a habit, not just an activity category — the goal circle counts that habit's session time. (#248)",
      },
      {
        type: "feature",
        text: "Sleep Tracker: \"Start sleep\" / \"End sleep\" buttons so you can log bedtime when you go to bed and wake time when you wake up, instead of entering both at once.",
      },
      {
        type: "feature",
        text: "New \"Pinned tasks\" card on the dashboard surfaces your recurring Daily Tasks — auto-by-frequency or hand-picked, with a tunable scrollable height.",
      },
      {
        type: "feature",
        text: "Double-tap a fronter chip (dashboard) or a session card (alter History tab) to jump to that session on the Timeline or edit it; jump-to pulses a glow so you can find it.",
      },
      {
        type: "feature",
        text: "Tapping a notification that opens another page now scrolls to and briefly glows the exact item it was about.",
      },
      {
        type: "fix",
        text: "Web app: fixed a \"blank screen of death\" that could appear a day or two after an update (stale cached page pointing at deleted scripts).",
      },
      {
        type: "fix",
        text: "Pinch-to-zoom on the Activity Tracker grid is now snappy instead of laggy.",
      },
      {
        type: "fix",
        text: "Timeline: scrolling down now flows continuously into the previous day instead of dead-ending at the bottom of each day.",
      },
      {
        type: "fix",
        text: "Pinned tasks widget no longer 404s when you tap a task or the \"All\" button.",
      },
      {
        type: "fix",
        text: "Quick Check-In's \"Who's fronting?\" list now shows your alters when opened from a reminder.",
      },
      {
        type: "fix",
        text: "Editing a check-in with a long note now loads the full journal text, not the truncated preview. (#229)",
      },
      {
        type: "fix",
        text: "Adding an Activities, Diary, or Location section to an existing check-in now actually saves. (#229)",
      },
      {
        type: "fix",
        text: "Lineage tab: Emergence events now show as \"Emergence\" (not \"Fusion\"), and co-emerged alters aren't shown as each other's predecessors/successors.",
      },
      {
        type: "fix",
        text: "Alter profile header no longer repeats pronouns/alias when they're already inside the alter's name.",
      },
      {
        type: "fix",
        text: "Group management and the alter Info tab now use your custom terms instead of hardcoded \"members\" / \"System\" / \"Alter\".",
      },
      {
        type: "fix",
        text: "Grocery list: \"New list…\" popup no longer flashes the layout before appearing.",
      },
      {
        type: "fix",
        text: "Preview Mode no longer overrides your text-size / accessibility settings.",
      },
      {
        type: "fix",
        text: "Wiki preview banner now honestly reports when it's behind the current app version instead of always claiming \"up to date\".",
      },
      {
        type: "fix",
        text: "Daily Task \"Sleep logged\" trigger now fires correctly when you end a sleep.",
      },
      {
        type: "improve",
        text: "Saved theme presets now capture every Appearance setting (colours, fonts, theme mode, text size, wave colour, corner style, alter-label mode, dashboard + navigation layout, terms) and restore them all in one shot.",
      },
      {
        type: "improve",
        text: "Quick Support: clearer \"Browse all techniques\" / \"Back to Quick Support\" buttons, a back button on the all-techniques page, and a calming breathing ring on the suggestions screen.",
      },
      {
        type: "improve",
        text: "Activity picker shows coloured \"follow the trail\" dots on parent rows when you've selected something nested inside them.",
      },
    ],
  },
  {
    date: "May 21, 2026",
    changes: [
      {
        type: "fix",
        text: "Activity Details modal: opening it for one activity after editing a different one no longer shows a blank modal — the stale editing-id was making the body render nothing. Edit state now resets when the modal opens or the underlying activity changes.",
      },
      {
        type: "fix",
        text: "Logging an activity with no end time now actually saves with no duration instead of forcing a one-hour-after-start fallback. The Activity Details edit form leaves the End field blank when there's no duration, and saving with a blank End writes `duration_minutes: null`. Read-only view shows \"—\" for End/Duration on instant-style logs.",
      },
      {
        type: "fix",
        text: "Web (oceans-symphony.app) was white-screening with a \"No QueryClient set\" error when boot landed on the unlock / firstrun / recovery screens. Those early-boot branches weren't wrapped in QueryClientProvider, so the grocery panel's useQuery hook crashed the render. Wrapped all three boot branches.",
      },
      {
        type: "fix",
        text: "Reminder banner X button now actually marks the reminder as dismissed in the database, so it (a) doesn't re-fire next session and (b) shows up in the Recently Handled list. Previously the X only hid the visual toast without persisting.",
      },
      {
        type: "fix",
        text: "Backup & Export now shows a clear \"the app needs to reload to pick up the latest assets\" message instead of a raw \"Failed to fetch dynamically imported module\" error when the WebView has a stale chunk reference from a previous build. Underlying problem is a one-time stale cache after an app update — closing + reopening the app resolves it.",
      },
      {
        type: "improve",
        text: "Wave-colour picker: the Background swatch is now an explicit \"Off\" option (with a ⊘ icon) that hides the header wave entirely. Picking the same colour as the page background used to look like a faintly-visible band; now it cleanly hides the wave.",
      },
      {
        type: "fix",
        text: "Contrast adjustment for alter / group / role chips no longer changes colours dramatically. It now shifts lightness by the smallest amount needed to hit the WCAG 3:1 readability bar instead of snapping to a fixed lightness target, so a deep navy stays a deep navy (just visible).",
      },
      {
        type: "fix",
        text: "Wave-colour picker: the Background swatch is now visible even when its fill matches the surrounding card. Added a checkered backdrop behind each swatch so any colour — including one that perfectly camouflages — still reads as a tappable target.",
      },
      {
        type: "feature",
        text: "Wave colour is now user-pickable. Under Settings → Appearance → Wave colour, choose which palette swatch (Background, Surface, Primary, Secondary, Accent, Muted, Text, Text 2nd) fills the header wave at 0.3 opacity. Defaults to Muted.",
      },
      {
        type: "feature",
        text: "Backup & Export now has two buttons: \"Save to device\" drops the file straight into Downloads/Oceans Symphony/ (no share sheet), and \"Share or send elsewhere\" opens the share sheet so you can route the backup to Drive, email, Send to PC, etc. Audited the backup coverage: every non-device-bound entity in the codebase is included.",
      },
      {
        type: "improve",
        text: "Header wave now uses your Muted palette colour at 0.3 opacity instead of Surface, so it reads as a chrome / divider tone rather than competing with the card-background.",
      },
      {
        type: "fix",
        text: "Friend-front-change banners (and a handful of other neutral toasts: reminder dismiss, reminder snooze, push-test progress, bio editor undo/discard, backup-canceled) now respect the Notification Settings toggles. They were bypassing the filter because they used the un-categorised toast() call; routed through toast.info so the Info Messages switch controls them.",
      },
      {
        type: "fix",
        text: "Settings: opening a section no longer makes the page jump to a different scroll position. The accordion now keeps the tapped section's header pinned to the same spot in the viewport even when collapsing an above-the-fold section underneath it.",
      },
      {
        type: "fix",
        text: "Backup & Export on the native Android build now actually saves the file to Downloads/Oceans Symphony/ instead of opening the share sheet. The previous fix wrote the file to MediaStore successfully but then mis-checked the result code (`media-store` vs the real `filesystem`), so every native export fell through to the share fallback even when the silent save had worked.",
      },
      {
        type: "fix",
        text: "Backup & Export on the TWA / web build now actually saves the file to the device's Downloads folder instead of opening the share sheet. The web pathway used to prefer `navigator.share` (which Android renders as a share UI); backup callers now prefer the anchor-download path, which the WebView's download manager writes straight to Downloads.",
      },
      {
        type: "fix",
        text: "Backup & Restore: Import can now actually pick a backup file from Google Drive (and any other cloud picker) — the `.json,.txt` filter blocked Drive entries whose MIME came through as octet-stream. Manual Export now writes straight to Downloads/Oceans Symphony/ on Android instead of forcing the share sheet; if MediaStore isn't available it still falls back to share, so nothing's lost.",
      },
      {
        type: "fix",
        text: "Header wave is now seamless — dropped the separate outline stroke that was overlapping the fill and creating a visible darker edge. Fill opacity dialled down to 0.3 for a barely-there wash.",
      },
      {
        type: "improve",
        text: "The wave block at the top of the header now uses your chosen Surface colour from Appearance → Custom Colors, so the header chrome matches the rest of your theme palette.",
      },
      {
        type: "improve",
        text: "Text & UI Size now appears in BOTH Appearance and Accessibility — same picker, same setting, reachable from whichever section you happen to be in. Font Family still lives only in Appearance.",
      },
      {
        type: "improve",
        text: "Settings page restructured: 11 top-level sections collapsed down to 8, reordered so commonly-tweaked things (notifications, accessibility) sit higher and the rarely-touched stuff (disclaimer, updates, bug report, preview mode) folds into a single \"About & help\" section at the bottom. Section labels are cleaner: \"Alters & Fields\" → \"Alter setup\", \"Tracking & Analytics\" → \"Tracking setup\". Profile stays first.",
      },
      {
        type: "improve",
        text: "Settings page is shorter to scroll: only one section opens at a time now (an accordion), so picking a section auto-closes the others. Reminders moved into the Notifications & toasts section (renamed \"Notifications & reminders\") so related controls live together.",
      },
      {
        type: "fix",
        text: "Notifications & toasts \"Where they appear\" position picker actually moves the toaster now. Sonner's `position` prop wasn't reactive on remount; we re-key the container so each new corner takes effect immediately.",
      },
      {
        type: "fix",
        text: "Set Fronters modal: the Name / Alias / Both toggle now actually changes how alters are labelled in the modal — the list rows, the grid-view cards, the selected-fronter chips at the top, and the avatar fallback initials all honour your label-mode preference. Names also fully use CSS truncation (no more 7-char chop).",
      },
      {
        type: "fix",
        text: "Toast notifications and modal dialogs no longer slide under the device status bar / Spotify pill / notification island at the top, or the gesture chin at the bottom. Toasts get a safe-area-aware offset, and the base Dialog now subtracts both insets from its max height + center calc — fixes every modal in the app at once.",
      },
      {
        type: "feature",
        text: "New Settings → Notifications & toasts: toggle which kinds of in-app banner messages appear (success / info / warning — errors always stay on), pick how long they linger (2s / 4s / 6s / 10s), and move them to any corner of the screen.",
      },
      {
        type: "fix",
        text: "Set Fronters modal: the Name / Alias toggle no longer overlaps the close X in the top-right corner, and the modal stays inside the device safe area so it doesn't slide under the status bar / notification island.",
      },
      {
        type: "fix",
        text: "Tapping an alter in the Set Fronters list no longer accidentally toggles the alter listed above (or below) it. Android's synthetic click after a touch sometimes lands on the neighbouring row — the tap-suppress logic now spans the whole page so the stray click can't fire a second selection.",
      },
      {
        type: "fix",
        text: "Set Fronters modal: the X button on a fronter chip now actually removes them on tap. Previously, on touch, the tap bubbled to the chip's swipe handler — which interpreted it as a primary-toggle — so the only way to deselect was a swipe-right. Same fix applied to FronterPicker.",
      },
      {
        type: "fix",
        text: "Activity Tracker weekly grid: tapping a small activity pill (like a quick-logged pill sitting on top of a Sleep block) now opens THAT activity's details instead of falling through to whatever larger activity sat in the same cell. Each pill has its own tap target now.",
      },
      {
        type: "fix",
        text: "\"You have X planned in N minutes\" banner no longer fires for plans you've already marked done / skipped / cancelled. The banner now only surfaces plans that are still actually scheduled.",
      },
      {
        type: "feature",
        text: "Activity Tracker → Planned now has an Upcoming / Past toggle. Past shows every plan you've already resolved (done, partial, skipped, cancelled), with a status badge next to the name and same horizon filters (today / week / month / year).",
      },
      {
        type: "fix",
        text: "Bio Import Template no longer drops the text from lines that also contain multiple images. A line like `![A](url) **Rinn** Frequent fronter ![B](url)` used to come out as just a 2-image gallery with no text at all; now the prose around the images is preserved as a text block right under the gallery.",
      },
      {
        type: "feature",
        text: "New Settings → Data & Privacy → Quick-tap privacy cover: pick how many quick taps open the Grocery List as a privacy overlay (2 / 3 / 4 / 5), or turn the gesture off entirely if it's been misfiring.",
      },
      {
        type: "fix",
        text: "Floating grounding / quick-support bubble no longer hides behind the bottom navigation bar. It now respects the bottom nav height + safe-area, and persisted positions from older builds get hoisted back up on the next launch if they were dragged into the nav.",
      },
      {
        type: "improve",
        text: "Simply Plural sync now sends explicit no-cache headers on every API call so an aggressive Android WebView or proxy can't serve a stored older response on a fresh import. (Won't fix SP-side caching, but rules out the local browser as a culprit.)",
      },
      {
        type: "fix",
        text: "Simply Plural import: alters no longer get force-archived (or slip through un-archived) when SP returns the archive flag in an unexpected shape. The old read was a loose `!!archived`, which mis-classified timestamps and alternate field names. Now only an explicit boolean true / \"true\" / 1 counts as archived; anything else lands in your active list so nothing gets lost. If a member was archived on SP and lands as active here, you can re-archive from the alter profile.",
      },
      {
        type: "feature",
        text: "Quick alter-label toggle: a small pill button now sits in the Alters directory header, the Set Front modal header, and the Polls page header that cycles the label mode through Name → Alias → Both without having to dive into Settings.",
      },
      {
        type: "fix",
        text: "Long alter names in the avatar grid + fronter picker no longer chop off at 12 characters of text. The hard slice is gone — names show in full and use CSS truncation (ellipsis) only when they actually run past the cell width.",
      },
      {
        type: "fix",
        text: "Simply Plural import: one bad alter no longer halts the whole import. Previously, if a single alter's write to local storage failed mid-way through, every alter after it was silently skipped — which is why some systems ended up with around half their members copied across. Each alter now imports independently, and the final toast lists how many failed (with details in the devtools console).",
      },
      {
        type: "feature",
        text: "System Chat: channels can now be grouped into categories — add an optional category when creating or editing a channel and channels with the same category stack under one header in the sidebar. Up / down arrows next to each channel let you reorder them within a category.",
      },
      {
        type: "fix",
        text: "System Chat: removed the duplicate \"Back\" button in the chat header and trimmed the empty band between the message composer and the bottom navigation bar.",
      },
      {
        type: "feature",
        text: "Bulletins are now editable — long-press any bulletin to find a new \"Edit content + author\" action. Rewrite the post text, change which alters get attribution, or re-attribute to the whole system. Works on regular bulletins and task bulletins.",
      },
      {
        type: "fix",
        text: "In-app mention notification banner no longer slides under the device status bar / Spotify pill. It now respects the device's top safe-area inset.",
      },
      {
        type: "improve",
        text: "Tapping a chat mention notification now opens the specific channel AND scrolls to the exact message that mentioned you, with a temporary highlight ring so you can spot it. Works for both new mentions and any older mention-log records.",
      },
      {
        type: "improve",
        text: "Therapy Report \"most frequently logged emotions / symptoms\" now shows the count alongside each item (e.g. \"hopeless (4×)\") and requires at least 2 occurrences to qualify. A one-off check-in is no longer summarised as a top emotion in the clinical narrative.",
      },
      {
        type: "fix",
        text: "Activity Tracker weekly grid: the page no longer scrolls during the drag part of long-press-drag-select. The grid now hard-disables touch-scrolling the instant the press fires, so dragging your finger after the half-second hold actually selects cells instead of scrolling the page underneath.",
      },
      {
        type: "fix",
        text: "Activity Tracker weekly grid: quick-plan chips no longer paint on top of activities. They now live in their own band right below the day-of-week row so the time grid below stays clear. Past + today columns work the same way.",
      },
      {
        type: "fix",
        text: "Activity Tracker weekly grid: pinch-zoom no longer zooms the entire page. The grid container now disables the browser's pinch gesture so only the in-app pinch (row-height zoom) fires.",
      },
      {
        type: "fix",
        text: "Activity Tracker weekly grid: long-press-drag activity selection actually works on touch now. The page no longer scrolls underneath the gesture once the press fires, the selection banner doesn't shift the grid mid-press, and small finger jitter during the half-second hold no longer cancels the press.",
      },
      {
        type: "improve",
        text: "Activity Tracker weekly grid: past / elapsed time cells now render visibly darker than future cells, so the boundary between \"already happened\" and \"upcoming\" is glanceable. The tint sits under logged / scheduled activity blocks, so coloured activities still show through fully.",
      },
      {
        type: "fix",
        text: "Activity Tracker weekly grid: long activity labels no longer overlap the next activity's label below them. When a longer activity is followed by another one starting partway through, the long activity's name now stops at the new activity's row instead of bleeding down on top of it.",
      },
      {
        type: "fix",
        text: "Toast messages (Save Plan validation, save confirmations, error reports, etc.) actually appear on screen now. The toast renderer wasn't mounted, so pressing Save Plan with no title / activity / linked to-do looked like the button was broken — really the \"add one of these first\" toast was firing but had nowhere to render.",
      },
    ],
  },
  {
    date: "May 20, 2026",
    changes: [
      {
        type: "improve",
        text: "Activity Tracker weekly grid: hold an empty cell for half a second to drop the activity-selection start there, then drag your finger to pick the end cell in one gesture. The current target highlights as you drag, releases as the activity's end on touch up. Moving the finger before the half-second elapses cancels (so scrolling doesn't accidentally start a selection).",
      },
      {
        type: "improve",
        text: "Activity Tracker weekly grid: pinch with two fingers to zoom row heights up or down. Same range as the Display menu's slider (6 – 80 px), live as you pinch.",
      },
      {
        type: "improve",
        text: "Activity Tracker weekly grid hover/long-press popup: each activity row is now tappable and opens that activity's details modal directly, so you don't have to dismiss the popup and find the cell again.",
      },
      {
        type: "improve",
        text: "Long-running fronting sessions (open >48 hours) are no longer silently capped at 48h in analytics. Their full duration is counted as-is; the banner just flags them so you can confirm or close any that aren't actually still active. Your data is yours to interpret — the app's job is to ask, not to rewrite the numbers in the background.",
      },
      {
        type: "feature",
        text: "Chat reply chip now has a Discord-style @ ON / OFF toggle. When ON (default), replying to a message mentions the alter being replied to so they get a notification; tap to mute the reply so it doesn't ping. Tapping the notification routes back to the reply in the channel.",
      },
      {
        type: "fix",
        text: "System Structure Map node sizing + co-fronting distances are correct again. The map was still using the legacy \"unclosed session counts to right now\" math the analytics rework already killed elsewhere, so every alter ended up about the same size (one stale-open session inflated everyone's totals equally). Now goes through the shared session normaliser like the rest of analytics.",
      },
      {
        type: "fix",
        text: "The Alters page grid + the row-style alter cards now respect your Settings → Appearance → Alter labels preference (Display name / Alias only / Both). They were hard-coded to alias-first regardless of the toggle.",
      },
      {
        type: "improve",
        text: "Get to know me custom-field questions now use the same input type the custom field was defined with — Yes/No fields show two buttons (no more typing \"yes\"), Number fields show a number keypad, List fields hint to comma-separate items. Text fields stay as a plain text input. Boolean and number answers replace prior values; text and list still append + dedupe.",
      },
      {
        type: "improve",
        text: "Get to know me's \"What colour feels most present right now?\" now shows your existing alters' colours as swatches at the top — tap one to pick it. The free-form gradient picker stays below for when you actually want to assign a brand-new colour.",
      },
      {
        type: "improve",
        text: "The \"From Get to know me\" section now also renders directly on the alter's Profile tab (not just the Info tab) so direct answers show up in the same place the old tag pills did. The legacy Tags pill cloud beneath it is now labelled \"legacy — Get to know me no longer writes here\" so it's clear that section is just for cleaning up old data.",
      },
      {
        type: "improve",
        text: "Replaced the Get to know me tag pills with a custom-field-style \"From Get to know me\" section. Each question (energy, body / head, role lean, dominant feeling) shows up as a labelled row of pills (e.g. \"Energy: High / wired energy, Calm / settled energy\"), one pill per answer, with an × to remove individual values. No more tag soup on the profile.",
      },
      {
        type: "improve",
        text: "Alter profile tags get a one-click \"Clear all\" button alongside the per-tag × so you can wipe legacy tag data in one go instead of pruning each tag individually. (The Tags section only shows up when there's still legacy data to clean up — new Get to know me answers no longer write here.)",
      },
      {
        type: "improve",
        text: "Get to know me tags are now context-stamped — picking \"High / wired\" on the energy question stores \"High / wired energy\" instead of a bare \"High / wired\" that didn't say what it was about. The alter profile's Tags section also notes \"sourced from Get to know me\" so it's transparent where they come from.",
      },
      {
        type: "fix",
        text: "Get to know me preset questions no longer auto-tag your alter with inferred concepts. Picking \"High / wired\" used to silently stamp high-energy, manic, and playful onto the alter — surprising and felt intrusive. Now only the literal answer you picked is stored. The Help me unblend matcher still respects pre-existing inferred tags so old data isn't ignored.",
      },
      {
        type: "improve",
        text: "Each tag on the alter profile now has an × delete button so you can prune ones that landed there automatically (or by mistake) without going through edit mode.",
      },
      {
        type: "fix",
        text: "Get to know me answers now actually fill in the matching custom field on the alter's Info tab — they were being written to the wrong field name, so values like \"Hyperfocusing\" set via Get to know me never appeared in the alter's profile. Existing alters lazy-migrate the next time you open their profile.",
      },
      {
        type: "fix",
        text: "Alter profile no longer crashes for alters whose custom-field values were saved by Get to know me or Help me unblend. The Info tab's \"per-alter ad-hoc fields\" section now ignores the unblend writeback's object-shaped data instead of trying to call .filter() on it — both features keep working, they just don't share the same field name's display surface anymore.",
      },
      {
        type: "fix",
        text: "Alter profile pages now show a readable error screen instead of a blank black page when something throws during render — useful for catching the \"tap a fronting alter and the app crashes\" class of bug. The error message and stack are printed so the issue can be reported and traced.",
      },
      {
        type: "feature",
        text: "New Settings → Appearance → Corner style toggle: switch every card, button, input, and pill to sharp corners across the app. Avatars and other intentionally circular elements stay round.",
      },
      {
        type: "improve",
        text: "Stale-sessions banner on the Analytics page is now a tappable review modal. Each open-too-long session lists the alters, start time, and three actions: close now, retro-close at a chosen date/time, or mark as still active. Sessions you mark as still active opt out of the 48h analytics cap so legitimately long-running fronts aren't truncated.",
      },
      {
        type: "fix",
        text: "Analytics rework: every chart that aggregates fronting sessions now goes through a shared session normaliser. The old code treated unclosed sessions as if they were still running right now, which is why a 30-day window could show \"5085h solo\". Sessions you forgot to close are capped at 48h and the page warns you so you can go close them.",
      },
      {
        type: "fix",
        text: "Co-fronting analytics: solo vs co-fronting time is now computed via overlap slices, not by adding the same session's duration twice. The numbers in the breakdown match what actually happened. Both the legacy group-session model and the per-alter individual model feed in consistently — the standalone Co-Fronting page previously ignored individual sessions entirely.",
      },
      {
        type: "fix",
        text: "Activity charts (frequency, time-of-day, trends, summary cards) no longer count scheduled / cancelled / skipped activities as if they happened. Only logged, done, and partial activities feed the totals now.",
      },
      {
        type: "feature",
        text: "New Insights tab on the Analytics hub composes plan completion rates, goal progress, check-in distress rate, to-do completion, reminder acknowledgement, sleep summary, top locations, and a mood-after-activity correlation block — all using data you already have.",
      },
      {
        type: "fix",
        text: "Check-In Log analytics now actually counts your check-ins. The Top Emotions chart was only reading diary cards, so users with lots of Quick Check-In entries saw a near-empty chart. Emotion check-ins are now included in the tally, and a new \"Check-In Intensity\" trend line shows average intensity per day from your check-ins (alongside the existing diary-card mood trend).",
      },
      {
        type: "fix",
        text: "Rescheduling a quick plan now asks for a new date only — no time picker — since quick plans are tied to days, not specific times. The end-of-day sentinel timestamp is reapplied automatically.",
      },
      {
        type: "feature",
        text: "New Settings → Appearance toggle: choose how alters appear in lists, dropdowns, and pickers — Display name, Alias only, or Both. Default is Display name (most distinguishable when alters share aliases). Wired into the alter pickers, the chat composer (speaker chip, mention popup, signpost popup), and message author labels. Other surfaces will migrate progressively.",
      },
      {
        type: "fix",
        text: "System Chat: alter names whose colour was too close to the page background were unreadable. Author labels, reply previews, the speaker chip, and @mention pills now run through the same contrast adjuster used elsewhere in the app — your chosen colour stays the same, the displayed text just shifts toward lighter/darker until it's legible.",
      },
      {
        type: "improve",
        text: "System Chat composer: typing @ in a message opens the same Mention popup as bulletins; typing - opens a Sign as author popup, with —system at the top. Pick from either to autocomplete. The speaker chip on the composer auto-updates to whatever the message will actually be attributed to, so what you see is what posts.",
      },
      {
        type: "improve",
        text: "System Chat composer: tap the speaker chip to open a popover that matches the Journals filter-by-alter UI — multi-select with avatars, search, \"—system\" pinned at the top. Pick one or more speakers for the next message.",
      },
      {
        type: "improve",
        text: "System Chat: messages now render alter avatars instead of a single letter, including stacked avatars when multiple alters co-spoke a message.",
      },
      {
        type: "feature",
        text: "System Chat signposting: typing -system or -aliasname inside a chat message strips that token from the text and attributes the message to those speakers, overriding the picker — same convention as bulletins and journals.",
      },
      {
        type: "improve",
        text: "Activity Tracker weekly grid: empty time slots that are already in the past now have a slightly darker tint so the current / upcoming part of the week reads as \"available\" at a glance. Cells with logged or planned content keep their own colours unchanged.",
      },
      {
        type: "fix",
        text: "System Chat page was rendering blank on mobile because the layout was overshooting the device viewport and pushing everything behind the bottom nav. Now fills the available area correctly with the composer always visible.",
      },
      {
        type: "fix",
        text: "Plan Activity modal: toggling Quick plan on now always snaps the date to today (was previously gated to new plans only).",
      },
      {
        type: "improve",
        text: "Dashboard menu list view now has the same edit pencil as the grid. In edit mode you can tap × to hide a row; hidden rows move to a \"Hidden\" section at the bottom (ghosted, tap to add back). Same saved config as the grid, so toggling in either view stays in sync.",
      },
      {
        type: "feature",
        text: "System Chat (/chat) — a Discord-style multi-channel chat for alters to talk to each other. Create named channels, send messages with an alter signpost on every line, @mention any alter by name, reply-quote inline, edit and delete your own messages. Chat content is intentionally NEVER included in therapy reports. Reactions, threads, and pinned messages are the next iteration.",
      },
      {
        type: "improve",
        text: "Privacy &amp; Data notice and Settings → Data Storage now spell out exactly what's stored where: which entities live in IndexedDB (encrypted when encryption is on), which preferences live in plaintext localStorage (theme, last-opened list ids, the friends identity, grocery lists you marked \"available when locked\"), what encryption actually covers (AES-256-GCM with a PBKDF2-derived key, salt embedded in the payload), and what's never stored (analytics, telemetry, account, server-side copies). Friends mode's exact share scope is itemised so it's obvious nothing else ever leaves the device.",
      },
      {
        type: "fix",
        text: "Help me unblend and Get to know me are now in the sidebar (under Tools) and the dashboard grid defaults. If you saved your dashboard layout before they shipped, open the dashboard menu's edit mode and drag them in from the ghost row.",
      },
      {
        type: "feature",
        text: "Grocery list now supports multiple named lists. Tap the list name in the header to switch lists or create new ones (wish lists, hardware, anywhere). Each new list has an optional \"Available when the app is locked\" toggle that stores it unencrypted in your browser — those lists stay accessible from the unlock screen so you don't have to enter your password while shopping. The other lists stay encrypted with the rest of your data.",
      },
      {
        type: "feature",
        text: "Grocery list now remembers when you bought things. Checking an item off groups it under the date you purchased it. Tap a green check again to mark the item as ran out (red X) — it stays under the purchase date but moves below the in-stock items so you can see when the broccoli in the fridge actually came from. Ran-out rows get Restore (back to the shopping list) and Remove buttons; bulk \"Clear all ran-out items\" leaves the in-stock history alone.",
      },
      {
        type: "feature",
        text: "Plan Activity modal: \"Create a new to-do from this plan\" toggle inline with the existing \"Link to a to-do\" picker. Saving the plan creates a fresh to-do with the plan's title, notes, and due date, then links it automatically. Mutually exclusive with picking an existing to-do — you'd only ever want one linked.",
      },
      {
        type: "fix",
        text: "Quick plans day popup: \"tap to open details\" actually opens the details modal now. The handler was silently swallowing the tap on mobile (and on any small cursor wobble on desktop).",
      },
      {
        type: "improve",
        text: "Plans needing review on the Dashboard: double-tap a row to open the Activity Details / Manage Plan screen (same as the pinned critical plans card). Single tap still does nothing so the Done / Partial / Skipped / Cancelled buttons stay the one-shot affordance.",
      },
      {
        type: "improve",
        text: "Custom Fields reordering is now drag-and-drop. The old up/down arrows would stop responding past a few rows because field orders had collided over time; reordering now always renumbers cleanly so the list stays movable end-to-end.",
      },
      {
        type: "fix",
        text: "Get to know me custom-field questions now include a text input so you can enter a new answer — previously, once any alter had filled the field, only the existing values were offered as pills with no way to type a new one.",
      },
      {
        type: "fix",
        text: "Adding a custom emotion (e.g. \"disgust\") from the per-alter session editor or the dashboard fronter quick-editor now actually saves and pre-selects it — previously typing one and hitting add did nothing.",
      },
      {
        type: "improve",
        text: "Alter profile History tab no longer auto-merges front history from alters you logged as a fusion / split source. There's a clear toggle (off by default) to fold that inherited history in when you want it.",
      },
      {
        type: "improve",
        text: "Alter history tab banner now explains exactly where \"from split source\" / pre-fusion entries come from (a fusion or split event you logged in System History) and how to remove them.",
      },
      {
        type: "fix",
        text: "Custom-field unblend questions now show \"Custom field: <name>\" instead of the raw field UUID. The Edit Question alter dropdown also sits anchored under its trigger button (the popover was jumping around the screen and blocking page scroll).",
      },
      {
        type: "improve",
        text: "Get to know me has an \"Include custom fields\" toggle to filter them out of the queue, and Manage Unblend Questions has Hide All / Show All buttons for the custom field section.",
      },
      {
        type: "improve",
        text: "Help me unblend now surfaces a custom-field / pronouns / role / colour question as soon as any one alter has data for it — previously the queue dried up after a couple of questions because the threshold was 2+ alters with 2+ distinct values.",
      },
      {
        type: "fix",
        text: "Get to know me preset choice questions (energy / body / role / dominant feeling) now actually save — they merge into each alter's tags (and set role for role lean when the alter has none) so Help me unblend's matcher picks them up next time.",
      },
      {
        type: "fix",
        text: "Get to know me choice questions: button now works even without a selection — it switches to \"Skip & next\" so you can advance past a question you don't want to answer. With one or more options picked it saves them all and shuffles.",
      },
      {
        type: "improve",
        text: "Custom fields auto-load as Help me unblend questions by default. New scrollable \"Custom field questions\" section in Manage Unblend Questions lets you hide / show each field individually. The Add Question modal no longer has a Custom Field response type since it's redundant.",
      },
      {
        type: "improve",
        text: "Active Symptoms popup now opens centered (no longer cut off behind the bottom nav) and has an Edit start time button so you can correct when a symptom session actually began.",
      },
      {
        type: "fix",
        text: "Task creation: assigning an activity / expanding a sub-activity no longer kicks you back to the prior page. The picker's buttons were defaulting to type=submit inside the task form.",
      },
      {
        type: "improve",
        text: "Get to know me: choice questions are now multi-select. Field questions show pre-existing values as a labelled \"already on file\" panel and append your new answer alongside — nothing gets overwritten when you select an alter.",
      },
      {
        type: "improve",
        text: "Day Total PER-ALTER section now renders each alter's emotions / symptoms / notes as individual coloured pills grouped under the alter's name. Main day-total chips no longer double-count per-alter session entries.",
      },
      {
        type: "improve",
        text: "Emotion analytics: new day-of-week, month-of-year, and season breakdowns, plus a chronological list of every emotion logged in the selected range.",
      },
      {
        type: "fix",
        text: "Deleting a reminder now cascades to its scheduled instances so the bell-icon badge clears properly. Lingering orphan instances from before are also auto-cleaned the next time the inbox refreshes.",
      },
      {
        type: "fix",
        text: "Create Poll Created By picker swapped to a single searchable dropdown — tapping an alter no longer ends up selecting a different one.",
      },
      {
        type: "feature",
        text: "Emotion analytics revamp: readable bar lists, common emotions per alter (same dataset Help me unblend pulls), emotions over time, co-occurring emotion pairs, and emotion↔activity / emotion↔symptom correlations. Now pulls per-alter session emotions alongside check-ins so nothing's missed.",
      },
      {
        type: "improve",
        text: "Editing a per-alter check-in entry now opens the same Note/Emotions/Symptoms/Trigger editor the dashboard uses — pre-filled with whatever was set, replacing on save instead of an awkward inline editor.",
      },
      {
        type: "improve",
        text: "Get to know me custom-field questions are now labelled \"Custom field: <name>\" instead of \"What's the <name>?\" — easier to recognise what they're about.",
      },
      {
        type: "fix",
        text: "Day Total PER-ALTER section now lists every alter-specific symptom, emotion, and note in one consolidated row per alter — previously only the first symptom in a group was shown.",
      },
      {
        type: "improve",
        text: "Check-in log: alter-specific notes, emotions, and symptoms are now editable inline (not just deletable). Per-alter emotions also feed into the Day Total emotion tally so nothing's missed.",
      },
      {
        type: "feature",
        text: "Manage Unblend Questions: every preset and auto-generated question can now be customised, duplicated, or hidden — not just user-created ones. Hidden ones move to a Hidden section where you can restore them.",
      },
      {
        type: "fix",
        text: "Alter Groups: editing a group's parent can no longer create a loop (group becoming its own ancestor). The parent picker also hides descendants of the group you're editing.",
      },
      {
        type: "improve",
        text: "Polls Created By / Voting As pickers now use the same Set Fronters / Associated Alters style picker, with a System-wide toggle alongside it.",
      },
      {
        type: "improve",
        text: "Get to know me shuffle now cycles through unseen questions before repeating — once you've worked through every available question, the pool resets.",
      },
      {
        type: "improve",
        text: "Add Unblend Question (multiple-choice): the per-option \"which alters does this match?\" picker is now a searchable dropdown instead of a wall of alter pills.",
      },
      {
        type: "improve",
        text: "Get to know me choice questions now have a Save & next button — picking an option only stages it; saving advances to the next question.",
      },
      {
        type: "fix",
        text: "Check-in log: edit + delete buttons are always pinned to the right edge, the check-in edit pencil is always visible (was hidden on mobile until you tapped), and dark alter-coloured symptom pills now have readable contrast.",
      },
      {
        type: "improve",
        text: "Check-in log: alter-specific notes / emotions / symptoms can now be deleted, and alter-specific symptoms feed into the Day Total tally.",
      },
      {
        type: "improve",
        text: "Quick plans popup: tapping a plan opens Activity Details (mark done, edit, delete). Press &amp; hold to jump straight to Manage Plan as before.",
      },
      {
        type: "improve",
        text: "Check-in log: every entry now has edit/delete affordances — standalone symptoms can have their severity tweaked or be removed, and location rows have a delete button. Changes reflect on the Timeline immediately.",
      },
      {
        type: "fix",
        text: "Editing or deleting a check-in now also updates the symptoms logged alongside it — they used to stay on the timeline as ghosts. Symptoms attached to the check-in pre-fill in the edit modal so you can toggle them off.",
      },
      {
        type: "fix",
        text: "Create Poll: alter picker is now a searchable dropdown instead of a tall avatar grid that broke modal scrolling.",
      },
      {
        type: "improve",
        text: "Get to know me alter picker is now the same as the Set front modal — search, sort, list/grid view, primary stars, swipe gestures. Sync-to-front toggle still controls whether tapping also mutates the live front.",
      },
      {
        type: "improve",
        text: "Get to know me cycles through every custom field even before data exists, with a text input plus quick-tap pills for existing values. Selected alters' current value pre-fills the input.",
      },
      {
        type: "improve",
        text: "Question search on Get to know me — type to jump straight to any question instead of shuffling.",
      },
      {
        type: "improve",
        text: "Add Question modal lets you pick any custom field (not just ones with data). Help me unblend hides questions whose answers couldn't narrow the list and prompts you to seed data via Get to know me when there's nothing useful left to ask.",
      },
      {
        type: "improve",
        text: "Manage unblend questions: your own questions can now be edited or duplicated, not just deleted. Add-question button moved out of Help me unblend's header into the manager.",
      },
      {
        type: "improve",
        text: "Help me unblend / Get to know me: 'Different' button renamed to 'Shuffle'.",
      },
      {
        type: "improve",
        text: "Get to know me: question now sits above the alter picker, and the picker uses the same avatar grid as the Set front modal instead of the previous chip list.",
      },
      {
        type: "feature",
        text: "New 'Get to know me' page — answer unblend questions to build up data over time. Pick which alters the answer applies to, with a 'Sync to current front' toggle that ties selection to fronting state.",
      },
      {
        type: "feature",
        text: "New 'Manage unblend questions' page — see every question (preset, auto-generated, your own) in one place, add or delete your own.",
      },
      {
        type: "feature",
        text: "New 'List' custom field type alongside Text / Number / Yes-No. Type items comma-separated; each gets stored + matched individually, and displays as pills on the alter page.",
      },
      {
        type: "improve",
        text: "Help me unblend list-type matching is now opt-in via the new field type — pre-existing text fields stay opaque, only fields you mark as List split per item.",
      },
      {
        type: "feature",
        text: "Help me unblend now lets you add your own questions. Pick a response type (custom field, multiple choice, color, pronouns, role, or age) and the engine wires up scoring for you.",
      },
    ],
  },
  {
    date: "May 19, 2026",
    changes: [
      {
        type: "improve",
        text: "Help me unblend 'dominant feeling' question now uses your actual emotion history. Options are the emotions you've logged most often, and scoring rewards the alter who's felt it the most.",
      },
      {
        type: "improve",
        text: "Help me unblend: color picker is now the full hex picker (not just swatches), and questions auto-generate from your alter data — pronouns, role, and every custom field with at least two distinct values becomes its own question.",
      },
      {
        type: "improve",
        text: "Help me unblend: 'Likely fronters' is now a full scrollable list of every alter sorted by likeliness, with the currently-fronting alters pinned to the top.",
      },
      {
        type: "feature",
        text: "New 'Help me unblend' page — a gentle question flow that helps figure out which alter is fronting. Time-of-day baseline + color/energy/age questions narrow a 'Likely fronters' list. Tap 'I don't know' a few times and it offers a grounding break.",
      },
      {
        type: "feature",
        text: "Activity Tracker quick-plan pills: double-tap opens a popup listing every quick plan for that day with full names. Tap a plan to manage/edit it.",
      },
      {
        type: "fix",
        text: "Plan Activity modal: turning on the Quick plan toggle now defaults the date to today instead of tomorrow.",
      },
      {
        type: "feature",
        text: "Groups Manager: new 'All groups (flat)' view + automatic rescue banner for groups that got buried under a broken parent chain. One tap moves them back to root.",
      },
      {
        type: "fix",
        text: "Groups Manager: drag-and-drop now refuses to move a group into one of its own descendants (which used to bury entire subtrees out of reach). Group rendering is also clamped to depth 8 and ignores self-parents.",
      },
      {
        type: "fix",
        text: "Check-In Log no longer splits a single Quick Check-In's emotions into one row per emotion. All emotions from a session render together as pills on one row.",
      },
      {
        type: "improve",
        text: "What's New bar opens as a slim banner by default — tap to expand. Existing entries trimmed to 1-sentence summaries.",
      },
      {
        type: "improve",
        text: "What's New bar is now collapsed by default — tap to expand and read the entries.",
      },
      {
        type: "improve",
        text: "What's New bar lazy-loads older changes via a 'Show older' button. Hotfixes are filtered out.",
      },
      {
        type: "feature",
        text: "Dashboard 'What's New' bar now actually shows the latest changelog entries, dismissible per version.",
      },
      {
        type: "fix",
        text: "Active Symptoms popup is no longer cut off at the bottom — safe-area inset moved to the right place + 80vh cap.",
      },
      {
        type: "feature",
        text: "Daily-task AUTO templates can combine multiple triggers with Any (or) / All (and) mode.",
      },
      {
        type: "improve",
        text: "Currently Fronting toggle in dashboard layout now has a note that the app works without a fronter.",
      },
      {
        type: "fix",
        text: "Dashboard 'rearrange tiles' pencil button now matches the column-count toggle styling next to it.",
      },
      {
        type: "feature",
        text: "New 'Quick plan' type — date-only plans, render as pills on the weekly grid, toggleable visibility.",
      },
      {
        type: "improve",
        text: "Activity Tracker: today's column now has a soft tint to stand out.",
      },
      {
        type: "improve",
        text: "Timeline symptom sessions now have an 'Edit session' button in their detail popup, matching alters.",
      },
      {
        type: "feature",
        text: "New /bulletins page with infinite scroll, search, and composer.",
      },
      {
        type: "feature",
        text: "Dashboard Bulletin Board batch size is now configurable from Dashboard layout settings.",
      },
      {
        type: "improve",
        text: "Dashboard layout settings now use real drag-and-drop instead of up/down arrows.",
      },
      {
        type: "feature",
        text: "New Dashboard layout settings under Appearance — toggle and reorder every dashboard block. Custom Status now stands alone, usable without Currently Fronting.",
      },
    ],
  },
  {
    date: "May 18, 2026",
    changes: [
      {
        type: "fix",
        text: "Timeline: scrolling over an activity icon no longer triggers its detail popup when the finger lifts. Only stationary taps open it.",
      },
      {
        type: "feature",
        text: "Therapy Report: new 'Preview & Customize → PDF' flow lets you exclude individual entries before final export.",
      },
      {
        type: "feature",
        text: "Analytics: new System-wide view alongside per-alter views in Co-Fronting Analytics and Alter × Symptom Correlation.",
      },
      {
        type: "feature",
        text: "Bulletins + bulletin comments now support `-system` signposting, with the system's avatar + name in the autocomplete.",
      },
      {
        type: "feature",
        text: "Journal entries now support `-system` (and your custom term) as a signpost — attributes to the whole system, no specific alter.",
      },
      {
        type: "fix",
        text: "Switch Log: tapping a symptom slider now dismisses the keyboard so the sliders aren't hidden behind it.",
      },
      {
        type: "fix",
        text: "Swipe-back chevron no longer gets stuck on screen after a multi-finger gesture.",
      },
      {
        type: "improve",
        text: "Activity Planner: long activities now show one status badge at their head and let their name wrap across the full duration.",
      },
      {
        type: "improve",
        text: "Check-In Log: collapsed day rows now show the Day Total summary inline so you can scan recent days without expanding each one.",
      },
      {
        type: "fix",
        text: "Quick Check-In modal: opening tap can no longer accidentally hit a button — touch-block overlay is now mounted on the first paint.",
      },
      {
        type: "fix",
        text: "Journal editor no longer loses co-authors on re-edit. All author markers rehydrate into the signpost field on load.",
      },
      {
        type: "feature",
        text: "Journal signpost field now autocompletes alters as you type (`-h` → dropdown of matching alters), matching the bulletin composer.",
      },
      {
        type: "fix",
        text: "CRITICAL: backup/export was failing with 'filter is not a function' for every user. Exports work again.",
      },
      {
        type: "improve",
        text: "Grocery privacy cover: turning OFF the lock-on-close toggle now requires your encryption password.",
      },
      {
        type: "fix",
        text: "Log Analytics 'Symptom & Habit Frequency' now includes symptoms logged via Quick Check-In, not just diary card entries.",
      },
      {
        type: "fix",
        text: "Daily Tasks 'hold to change' shortened from 2s to 1s, and now refetches latest progress before saving.",
      },
      {
        type: "fix",
        text: "Quick Check-In modal touch-block bumped from 200ms to 400ms so the opening tap can't auto-select Save/Cancel.",
      },
      {
        type: "fix",
        text: "Fixed a phantom header band that appeared above the real app header on Android in 0.17.24–0.17.27.",
      },
      {
        type: "fix",
        text: "Journals: Fronter view dropdown no longer scrolls the page horizontally when opened.",
      },
      {
        type: "fix",
        text: "Journal/block rich-text rendering now strips unsafe HTML before display.",
      },
      {
        type: "fix",
        text: "Journals: Fronter view dropdown labels no longer get clipped on the left edge.",
      },
      {
        type: "feature",
        text: "You can now rename and delete custom journal folders and subfolders. Long-press (or right-click) any folder card for a small menu with Rename and Delete. Deleting moves any entries inside to the parent folder (or to the root for top-level folders) — entries themselves are never deleted, and subfolder hierarchy is preserved.",
      },
      {
        type: "improve",
        text: "Added missing edit/delete options to a handful of create-only places: Custom Fields can now be renamed and have their type changed (previously only the name on the alter card was editable); weekly Activity Goals can now have their target minutes edited; and several existing Delete buttons (Custom Emotions, Trigger Types, Quick Actions, Custom Fields, Activity Goals) now ask for confirmation first.",
      },
    ],
  },
  {
    date: "May 17, 2026",
    changes: [
      {
        type: "hotfix",
        text: "Hotfix: renamed the 'Browser push' delivery-channel checkbox in the New Reminder dialog to 'Push notification' since on the native Android build the channel uses OS notifications, not browser push.",
      },
      {
        type: "hotfix",
        text: "Hotfix: silenced two Android 15 deprecation warnings the Play Console flags on every upload by switching to the modern EdgeToEdge.enable API and removing the deprecated statusBarColor / navigationBarColor theme attributes. No user-facing change — system bars still render the same way; this is purely a forward-compat housekeeping change.",
      },
      {
        type: "fix",
        text: "Fixed grounding techniques duplicating after a backup restore. Default techniques (Box breathing, Gentle movement, etc.) are no longer included in backups — they get re-seeded automatically on every device. Backups now only carry over the techniques you've created or customised yourself. Existing duplicates from older restores are cleaned up automatically the next time you open the Grounding page — your favourites, ratings, and custom techniques aren't touched.",
      },
      {
        type: "fix",
        text: "Moved the 'Top of Dashboard' and 'Bottom of Dashboard' upcoming-plans surfaces to actually render on the Dashboard (they were still rendering on the Alters page despite their labels saying Dashboard). 'Top of Dashboard' now sits above Currently Fronting; 'Bottom of Dashboard' sits below the bulletin board. Your toggle states carry over unchanged.",
      },
      {
        type: "feature",
        text: "You can now control how many upcoming plans show on the Dashboard — either pick a count ('next 5 plans') or a time window ('next 2 weeks', 'this month', etc.). Setting lives under Settings → Upcoming Plans Visibility.",
      },
      {
        type: "fix",
        text: "Settings → Upcoming Plans Visibility now correctly labels the two main surfaces as 'Top of Dashboard' and 'Bottom of Dashboard' (they were labelled 'Top of Home' / 'Bottom of Home', which was confusing because /Home is actually the Alters directory).",
      },
      {
        type: "fix",
        text: "Signposting now picks up multiple alters in one entry. Two new behaviours: type `-kyo/hex` to credit both kyo and hex with one tag (slash-separated), and short prefixes like `-hex` resolve to a longer alter name (e.g. hexandroga) when that prefix uniquely identifies one alter. Works the same way in Journals, Bulletin posts, and Bulletin comments — they all share one parser now.",
      },
      {
        type: "fix",
        text: "Fixed a bug where edits to a sleep record's dream notes didn't propagate to the linked dream Journal entry. New sleep records now link both ways; edits stay in sync going forward. Existing dream journals from before this fix remain — new edits to the underlying sleep will start linking them after the next edit.",
      },
      {
        type: "improve",
        text: "Picking an author for a journal entry now auto-fills the signpost field with that alter's name so you can sign the entry without retyping. Type your own signpost any time to override.",
      },
      {
        type: "feature",
        text: "Even more Daily Task auto-triggers (now ~35 events) — alter added, bulletin posted, poll voted, theme changed, grounding technique used, streak milestone hit, and more. The pts label on the leveling bar also now scales with the selected period: 'today / this week / this month / this year'.",
      },
      {
        type: "feature",
        text: "Daily Tasks now supports a much wider catalogue of auto-trigger events — set a task to auto-complete when you log an activity, complete a to-do, check in emotionally, record a switch, log a location, finish a planned activity, hit a weekly goal, and more. The full list is in the trigger dropdown when you edit a daily task template.",
      },
      {
        type: "fix",
        text: "Fixed the new-task form on Manage Tasks appearing far below the visible area when you tapped the + on a frequency section. The form now opens inline directly under whichever section header you tapped, so you can see what you're filling in without scrolling.",
      },
      {
        type: "hotfix",
        text: "Hotfix: documented the parallel-agent friction pattern in CLAUDE.md so future maintenance sessions know when to queue agents serially versus in parallel.",
      },
      {
        type: "hotfix",
        text: "Hotfix: the show/hide groups toggle on the Alters page now remembers its state across reloads.",
      },
      {
        type: "fix",
        text: "The 'Fronter view' button in Journals now actually filters entries to journals authored by currently-fronting alters. Tap the small chevron next to it to fine-tune the alter selection.",
      },
      {
        type: "feature",
        text: "Added permission-giving messaging across the app: there's no \"right\" way to use Oceans Symphony — it's your home. The Tour, Guide page, and a first-time hint near the Set Front button now explicitly invite you to use fronting however it shows up for your system, whether that's full executive control, co-consciousness, or just an alter coming to mind.",
      },
      {
        type: "improve",
        text: "Trimmed the bundled fonts to Latin + Latin Ext subsets only, cutting the app's download size by roughly 60%. Users typing in Cyrillic, Arabic, or other non-Latin scripts will see their chosen custom font fall back to the system default — full subset support will come back as an opt-in download in a future update.",
      },
      {
        type: "fix",
        text: "Fixed the Edit button in the journal entry viewer closing the modal without opening the editor — the close and re-open were racing on the same React tick and the editor's mount got swallowed by the closing modal's animation.",
      },
      {
        type: "hotfix",
        text: "Hotfix: expanded developer documentation in CLAUDE.md so future maintenance sessions can pick up the codebase without context loss.",
      },
      {
        type: "improve",
        text: "Quick Check-In rework: Save and Cancel now sit at the top of the modal so they're reachable without scrolling. Tapping outside the modal no longer dismisses it (use X / Save / Cancel) — that should kill the 'I tapped off and lost everything' frustration. Check-In Log entries are now editable: long-press (touch) or double-click (mouse) on a row to reopen it in the Quick Check-In modal, adjust anything, and save to update — no more duplicate entries.",
      },
      {
        type: "fix",
        text: "Some activity categories were invisible after the recent nesting recovery — a category that ended up pointing at itself as its own parent (a corruption mode produced by older drag-drop) was excluded from both the customize view and the Quick Check-In picker. Activity-category root resolution now surfaces self-parented rows the same way it already handles orphans, so missing categories reappear without any data change.",
      },
      {
        type: "fix",
        text: "Several Activity Tracker follow-ups: the Day view's header now respects Android edge-to-edge so the date/Add row no longer slides under the status bar; the SCHEDULED status chip on activity cards no longer overlaps the activity name (it sits inline above the title now); and the Log Activity dialog has a proper date picker plus an always-visible End time + duration field (the date used to be locked to whatever cell you tapped and the End time was hidden when there was no preselected range).",
      },
      {
        type: "fix",
        text: "Removed a redundant top-padding that was leaving a giant empty gap below the page header on the Activity Tracker — the layout wrapper was double-reserving safe-area-inset-top that AppLayout was already handling.",
      },
      {
        type: "improve",
        text: "Compacted the Activity Tracker header: the three primary buttons (New Plan, Log Activity, Manage Activities) now share a single row, and Week/Month/Year sits in the top-right. Also fixed Android edge-to-edge overlap on the top (header was sliding under the status bar) and on the Planned-tab list (last items were sliding under the bottom nav).",
      },
      {
        type: "feature",
        text: "Activity Planner Phase 3: a new Plan completion tracker surfaces how often plans get completed, cancelled, or skipped — broken down by category, time of day, and day of week, with plain-text insights underneath. Plan stats now appear in Therapy Reports automatically. Optional native reminders fire before upcoming plans (configurable 15 min / 30 min / 1 hour / 1 day, off by default). A few stragglers from Phase 1 — the Check-in Log and pinned critical plans — now respect the new lifecycle states properly.",
      },
      {
        type: "improve",
        text: "Activity Planner Phase 2: log and plan now have separate, focused dialogs instead of one mega-modal. Editing a recurring plan asks whether you mean this instance, this and future, or the whole series. Creating a new category warns you when the name matches an existing category instead of silently linking past activities. Setting added under Notifications to turn off the unresolved-plan reminder card.",
      },
      {
        type: "feature",
        text: "Plans are now first-class. Every scheduled plan (recurring or one-off) has a lifecycle — long-press a plan chip on the week grid (or use Manage Plan in details) to mark it Done, Partial (with optional actual time), Skipped, Cancelled, or to Reschedule. The week grid now distinguishes scheduled plans (dashed outline, 50% fill) from logged activities (solid fill); a plan visually fills in when you mark it done. Unresolved past-time plans surface on the Dashboard with one-tap resolution so nothing silently drifts into the tally. Done/partial count toward your activity tally — skipped, cancelled, and still-scheduled plans don't. Recurrence-instance editing, settings toggles, and analytics around completion rates are coming in the next phase.",
      },
    ],
  },
  {
    date: "May 16, 2026",
    changes: [
      {
        type: "fix",
        text: "Fixed the Activities page becoming unusable after nesting too many sub-activities (or after a cyclic parent reference, e.g. an activity that somehow ended up nested under itself). The tree now safely handles cycles, caps how deeply it renders, and shows a recoverable error per-row instead of blanking the whole page. If you were already locked out, opening Activities now shows a recovery option to flatten the offending nesting without losing any of your activities or their logged history.",
      },
      {
        type: "improve",
        text: "Global search (the 'Search everything' input on the Dashboard) now covers every alter — including dormant and archived ones — and matches against pronouns, custom fields, bio, group memberships, tags, birthday, and any other profile field. It also indexes journal entries, tasks, status notes, locations, emotion check-ins, system-change events, alter notes, reminders, and more; you can search by name, content, or even a date string.",
      },
      {
        type: "fix",
        text: "When a group or role chip's colour is too close to the page background, the chip now fills with a brighter version of your chosen hue (same colour family, lifted lightness) so the chip itself stands out — instead of just a thin outline around an empty-looking pill. Your saved colour is unchanged.",
      },
      {
        type: "fix",
        text: "Group and role chips now also swap their text colour to a readable foreground when the user-picked chip colour is too close to the page background — previously the contrast halo added an outline but the text inside the chip stayed in the original colour and could still be unreadable.",
      },
      {
        type: "fix",
        text: "Fixed restored system name, bio, and avatar appearing blank after importing a backup in 'Add new' mode — the import was being shadowed by an empty default record created on first run. Existing users on restored data: re-open Settings → System and your imported values should now appear; if anything is still missing, re-import the backup in 'Add new' mode and it'll take this time.",
      },
      {
        type: "fix",
        text: "The medical-scope disclaimer (Settings → Disclaimer) is now also reachable as a collapsed bar at the top of the Quick Support, Learn, and Resources screens — so anyone landing in those areas first sees that this app isn't a medical product without hunting through Settings.",
      },
      {
        type: "fix",
        text: "Added a subtle contrast halo behind alter/group/role chips when their colour is too close to the page background to read, and a soft outline behind role badges drawn over avatar photos. Your chosen colours don't change — only the visibility helper is added when needed.",
      },
      {
        type: "fix",
        text: "Cleaned up the Quick Support / grounding-techniques menu — merged the overlapping Imagery and Visualization sections into a single Imagery category, and removed a pair of duplicate techniques (Peaceful place visualization was the same exercise as Safe place visualization, and Bilateral tapping was the same exercise as Butterfly hug). Existing custom techniques you saved under 'Visualization' still appear — they now show up under Imagery automatically.",
      },
      {
        type: "fix",
        text: "Added a brief touch-block when the Grocery list or Quick Check-In modal first opens, so a stray finger doesn't accidentally check off a list item or tap a feeling slider before you've even seen the screen.",
      },
      {
        type: "fix",
        text: "Fixed the bottom navigation bar being partially hidden behind Android's gesture pill / 3-button system bar on phones with on-screen nav — the tab buttons are now properly inset above the system controls.",
      },
      {
        type: "feature",
        text: "Restored the **Copy/Paste Backup** workflow under Settings → Backup. Lets you export your data as text chunks (configurable number of parts) and re-import by pasting them back — useful when file downloads are blocked, e.g. when the app is opened from inside the Facebook or Instagram in-app browser.",
      },
      {
        type: "fix",
        text: "Fixed several rare cases where switching/fronting actions could either leave two alters marked as primary, silently promote a co-fronter to primary, or lose symptoms attached to switch-journal entries.",
      },
      {
        type: "fix",
        text: "More follow-up fixes to fronting/switching consistency: rapid-tap and dialog-race conditions could occasionally leave duplicate primaries or attach a switch journal to the wrong session. PluralKit and SimplyPlural imports no longer fabricate a 'primary' alter — they import everyone as a co-fronter, matching what those source systems actually track.",
      },
      {
        type: "fix",
        text: "Fixed reminder cards stacking up on the Dashboard when you haven't addressed the previous one (no more 'Checking in on the system' x3). Also smoothed out the System History page so it opens cleanly instead of stuttering or freezing.",
      },
    ],
  },
  {
    date: "May 15, 2026",
    changes: [
      {
        type: "improve",
        text: "Added a public account-deletion page at oceans-symphony.app/delete-account that explains how to wipe your on-device data and your Friends server profile, what gets deleted vs. kept, and how to reach us if you can't open the app. This is the URL referenced from the Play Store listing under Data Safety, but it works for anyone — bookmark it if it's useful.",
      },
      {
        type: "improve",
        text: "Custom terminology now supports word-form overrides. The auto-conjugator assumes the base term you set for 'Front' is a regular verb root — which works for 'front', 'shift', 'influenc', etc., but produced nonsense for adjective-ish terms like 'active' (yielding 'activing' / 'activer' instead of 'activating' / 'active fronter'). Settings → Terminology now has an 'Advanced word forms' expander where you can type the correct Fronting / Fronter / Switching forms explicitly. Leave them blank and the auto-conjugation runs as before.",
      },
      {
        type: "improve",
        text: "Alter birthday field is now free-form text instead of forcing a YYYY-MM-DD date picker — you can enter 'Age 7', 'around middle school', 'March 2018', or an exact date, depending on what fits each alter. The 🎂 line on the alter profile renders whatever you type. PluralKit sync still only sends the value when it's a valid ISO date so the API doesn't reject the upload.",
      },
      {
        type: "improve",
        text: "Birthday and Origin Year are now linked since they're the same 'when did this alter first appear' idea — both fields show up in the alter edit modal AND the inline profile editor. If only one is filled, the other auto-fills from it on load (and as you type). Once both have values, edits stay independent. A small 'Sync from birthday (YYYY)' button surfaces next to Origin Year whenever the years drift apart, so you can re-link them in one click.",
      },
      {
        type: "fix",
        text: "Home-screen quick actions (long-press the app icon on Android) weren't reliably triggering on the native build. Two bugs: (1) the 'Toggle a daily task' action type had no executor in the Dashboard's quick-action handler, so tapping that shortcut appeared to do nothing — added the missing handler so it now flips today's task completion (and awards/refunds XP) just like the in-app menu. (2) The Dashboard's quick-action effect used a one-shot ref guard, so after the FIRST shortcut tap of a session subsequent taps were ignored even when the URL changed via appUrlOpen — switched to watching the URL itself (cleared via router navigate so even tapping the same shortcut twice in a row works).",
      },
      {
        type: "improve",
        text: "Clarified the Birthday + Origin Year fields on the alter editor — they were reading as duplicate boxes because nothing told you what each one drives. They're now grouped under a 'When they first appeared' heading with inline hints: Birthday is free-form and shows on the profile's 🎂 line, Origin Year is the integer that feeds the Alter History timeline. The auto-link + sync button behavior is unchanged.",
      },
      {
        type: "improve",
        text: "Location features (Log Location quick action, the GPS button on Check-In, and the Get-GPS button on the Location History add modal) now request location permission properly on the native Android build. Previously the location permission was stripped from the manifest entirely (we'd removed everything the background-runner library injected because nothing was using them yet), so the Android permission dialog could never appear — feature would just silently fail. Now: foreground location permission is declared, @capacitor/geolocation prompts when needed, and a denial shows a clear toast pointing the user at Settings → Apps → Oceans Symphony → Permissions.",
      },
      {
        type: "fix",
        text: "Home-screen 'Log location' quick action used to silently create a record literally named 'Location' with no GPS data — because the OS-launcher path skipped the in-app row that collects category + coords. Tapping the shortcut now pops the in-app quick actions sheet so you can capture GPS and pick a category pill before saving, matching the long-press menu flow.",
      },
      {
        type: "improve",
        text: "Location entries in the Check-In Log now show the raw GPS coordinates beneath the pill with a tap-to-open-in-Maps link, matching the Location History page and timeline view. Previously the pill only showed the place name — useful for at-a-glance reading, but you couldn't see where exactly the GPS captured.",
      },
      {
        type: "fix",
        text: "TWA-to-native migration modal (the 'Welcome to the native Oceans Symphony' screen shown on the very first launch after the Play auto-update) was unscrollable on shorter screens — the explanation paragraphs pushed the Import/Start-fresh buttons off the bottom of the viewport with no way to scroll or dismiss, trapping users on the screen. The modal backdrop is now scrollable, with safe-area padding so the buttons stay clear of the gesture pill.",
      },
      {
        type: "fix",
        text: "Edge-to-edge follow-up: the Preview Mode banner and the Upcoming Plans 'You have X planned…' banner are now full-bleed — their amber/primary background stretches to the screen edges to match the header, instead of being inset 16px by the main content padding. The banners moved out of the scrolling content area to sit directly under the header bar (where the user expects them); the Base44 migration card stays inside the page padding because it's a rounded card that needs breathing room.",
      },
      {
        type: "improve",
        text: "Native Android build: app now renders edge-to-edge — the header background extends up under the system status bar and the bottom nav extends down to the screen edge, instead of the WebView being a boxed area below/above the system UI. Content (icons, text, tap targets) still respects the safe-area insets via env(safe-area-inset-*) paddings, so nothing ends up tucked under the clock or the gesture pill. Modern Android look.",
      },
      {
        type: "fix",
        text: "Banners (preview mode, upcoming-plans 'You have X planned in Y minutes', base44 migration) used to render in document flow ABOVE the sticky page header. Once the body became unscrollable in 0.16.7, those banners stopped scrolling out of the way and permanently pushed the header down — stacking awkwardly with the in-app notification popup at the very top of the screen. Banners now render INSIDE the main scroll area so they scroll with page content; the 'Oceans Symphony' header sits cleanly at the top in every state.",
      },
      {
        type: "fix",
        text: "PluralKit avatar imports now actually display. The PK API returns whatever avatar URL is set on each member — for migrated members that's pluralkit.me's CDN (works fine), but for older un-migrated members it's a Discord CDN URL, which expires under Discord's signed-URL policy and won't load from a browser. We now download each avatar at import time, save it to local image storage, and store a `local-image://` URL on the alter so it survives URL expiration AND works offline. Discord URLs are detected and skipped (the user is told to re-upload in PluralKit so it migrates to PK's CDN, then re-run import). Cached avatars are reported in the success toast.",
      },
      {
        type: "improve",
        text: "Native Android build: app icon and splash screen are now generated from the Oceans Symphony logo (the same one you see in the PWA / on the web), not the default Capacitor placeholder. Source PNGs live in assets/icon-only.png and assets/splash.png; running 'npx capacitor-assets generate --android' regenerates every mipmap and drawable density bucket from them.",
      },
      {
        type: "hotfix",
        text: "Hotfix: Play Console rejected the 0.16.7 build because @capacitor/background-runner declares ACCESS_BACKGROUND_LOCATION and several other sensitive permissions that we don't actually use (the runner could do geolocation, our task just polls a URL). Stripped the unused permission declarations from the merged manifest via tools:node='remove' so Play stops flagging them. Bumped versionCode to 101 for the resubmit.",
      },
      {
        type: "fix",
        text: "Header was STILL sliding off-screen on scroll despite removing the auto-hide hook in 0.16.4. Root cause: the app-shell root container was min-h-screen (could grow taller than viewport when content overflowed), which let the document body itself scroll and dragged the 'sticky' header up with it. Pinned the root to exactly h-screen with overflow-hidden — only inner <main> with overflow-auto can scroll now, and the header has nowhere to go.",
      },
      {
        type: "improve",
        text: "TWA-to-native migration prompt now appears on the first-run onboarding screen instead of as a modal that pops up on top of the Dashboard after setup is already complete. Users coming from the Play Store auto-update see the 'go grab a backup from oceans-symphony.app in Chrome' guidance before they make any storage-mode choices, so they don't accidentally start fresh and then get told mid-app that they should have imported something.",
      },
      {
        type: "fix",
        text: "Native Android build: corrected the production domain references throughout the app. The TWA was wrapping oceans-symphony.app (the canonical domain), not oceans-symphony.vercel.app (a staging URL). Chrome's storage is keyed by origin, so the migration modal pointing TWA users at the vercel.app URL would have sent them to an empty database. Fixed: the migration modal copy, the native-app Friends API base URL, the background-runner's Friends poll URL, and the CLAUDE.md notes future agents read.",
      },
      {
        type: "improve",
        text: "Native Android build: auto-backup now saves to the public Downloads folder (under 'Downloads/Oceans Symphony/') via a new MediaStore plugin instead of the @capacitor/filesystem Documents path that scoped-storage Android 11+ silently refuses. Backups survive app uninstall AND don't trigger a share-sheet prompt — they just land in a place every Files app shows. On Android 9 and below the plugin falls back to a direct legacy-storage write to the same place. Share sheet is now only used as a last-resort if both paths fail; we explicitly do NOT silently drop into the app-scoped External folder because that gets wiped on uninstall and defeats the point of a backup.",
      },
      {
        type: "fix",
        text: "Header auto-hide on scroll was still firing in portrait despite the landscape-only guard introduced in 0.15.4 — turned out to be Capacitor WebView quirks around how viewport dimensions get reported during scroll. Removed the auto-hide feature entirely so the header is now reliably pinned at the top in every orientation. If we want a landscape-only auto-hide back later it'll come as an opt-in accessibility toggle rather than default behaviour.",
      },
      {
        type: "feature",
        text: "Native Android build now ships as an UPDATE to the existing TWA Play listing instead of a separate co-installable app. Your closed-internal testers will get the native build automatically the next time they get the Play Store. A first-launch modal explains that their old TWA data is still safe in Chrome (open oceans-symphony.app in Chrome → Download Backup → import into the new native app). Bumped versionCode to 100 so the upload supersedes any prior TWA build.",
      },
      {
        type: "fix",
        text: "Alter colour wasn't applying to the row treatment (icon background, left border, role chip) for any alter whose saved hex value wasn't a valid CSS hex — most commonly a stray 5-digit value like '#8b5c1' instead of a 6-digit one. The validation in the list / folder / grid renderers was a naive `length > 3` check that accepted invalid values, which CSS then refused to parse, leaving that one alter looking unstyled next to the others. Now validated as a proper CSS hex (3/4/6/8 digits with a leading #). Invalid colours fall back to the default purple in grid view and to a neutral 'no colour' treatment in the list rows — consistent with alters that genuinely have no colour set. If your alter is still missing their colour after this update, open Aspects → that alter → re-save the colour from the picker; the picker won't let you save anything other than a valid 6-digit hex.",
      },
      {
        type: "hotfix",
        text: "Hotfix: Android build was failing on @capacitor/background-runner due to an outdated proguard-android.txt reference in the plugin's gradle config. Patched via patch-package so the fix applies automatically on every npm install.",
      },
      {
        type: "feature",
        text: "Native Android build: friends' front-change notifications now fire even when the app is fully closed — we wire @capacitor/background-runner up to Android's WorkManager, which wakes a tiny JS task every ~15 minutes to poll the Friends server and fire a local notification on any tracked change. Caveats kept honest: 15 minutes is WorkManager's floor (won't run more often even if we asked), and some OEM battery savers (Samsung One UI, Xiaomi MIUI) throttle background tasks aggressively — disabling battery-optimisation for Symphony in Android Settings fixes that. The in-app 30s polling still runs while the app is open, so foreground delivery stays snappy.",
      },
      {
        type: "feature",
        text: "Native Android build: notifications now route to one of two channels so you can configure each independently in system Settings → Apps → Oceans Symphony → Notifications. 'Reminders' (used by check-in nudges, scheduled / interval reminders, the backup reminder, etc.) defaults to high importance with sound, vibration, and a heads-up bubble. 'Switch updates' (used for own-system 'alter takes front' reminders and friend front-change notifications) defaults to low importance — silent and banner-only in the tray, no vibration, no heads-up. Each channel's sound, vibration, and importance can be customised separately in the OS Settings page.",
      },
      {
        type: "fix",
        text: "Auto-hide header was firing in PORTRAIT despite the 0.15.2 landscape-only guard — the orientation media query was returning wrong values in some Capacitor WebView builds. Switched to a direct innerWidth/innerHeight comparison so the gate is rock-solid. Portrait always shows the header; landscape still auto-hides on scroll-down.",
      },
      {
        type: "fix",
        text: "Native Android build: tapping an external link inside the app (GitHub releases, Notion template, Google Maps location pins on activities and check-ins, the CTAD Clinic YouTube link, the ISSTD / DID-Research / Infinite Mind resources, any URL someone pastes into a bulletin) now opens in a system Chrome tab you can swipe back from, instead of trapping you on that external page inside the Symphony app with no way back. A single global anchor-click listener catches every <a target='_blank'>, plus the handful of explicit window.open call sites switched to the new openExternalUrl helper. Web and TWA are unchanged.",
      },
      {
        type: "fix",
        text: "Native Android build: friends' front-change notifications now fire even though Web Push doesn't work in a Capacitor WebView. The Web Push pipeline that delivers these notifications on web/TWA never reached the native build, so toggling 'Notify on change' for a friend silently did nothing. Native now polls the Friends server every 30 seconds while the app is open, compares each friend's front timestamp against the last value we saw, and fires a local notification on change for any friend you've enabled. Honest caveat: this only runs while the app process is alive (foreground or recent-background) — fully-closed Android stops the polling, so friends who update while you've fully swiped the app away won't trigger a notification until you reopen.",
      },
      {
        type: "improve",
        text: "Auto-hide header on scroll now activates ONLY in landscape orientation (previously triggered at large font sizes regardless of orientation). Portrait keeps the header fixed in place so it never disappears mid-tap. Landscape gets the auto-hide so the chrome doesn't eat ~20% of the limited vertical viewport.",
      },
      {
        type: "fix",
        text: "Native Android build: Friends profile setup was failing with 'Unexpected token < … is not valid JSON' because /api/friends requests resolved against the WebView's private hostname (app.local.oceans-symphony) and returned a 404 HTML page instead of the real API JSON. The Friends client now points at the production Vercel deployment when running natively. Web and TWA continue to use same-origin relative paths.",
      },
      {
        type: "improve",
        text: "Online resources: the CTAD Clinic entry now links directly to the UK CTAD Clinic's YouTube channel (still useful content even if you're not in the UK). The blurb still notes that several clinics use the CTAD name regionally, so 'search CTAD clinic plus your region' for local treatment remains the right path.",
      },
      {
        type: "feature",
        text: "Native Android build: long-pressing the app icon on your home screen now shows YOUR configured Quick Actions (the same ones you get from long-pressing the in-app Quick Check-In button), not a single generic 'Quick Actions' entry. Tapping a shortcut opens the app and runs that exact action — log a feeling, set a fronter, start a grounding exercise, whatever you've set up. Reorder or rename them in Settings → Quick Actions and the home-screen list updates automatically. Android caps the menu at 4 shortcuts per app, so the first four (by your saved order) get surfaced.",
      },
      {
        type: "improve",
        text: "Native Android build: the 'Storage persistence' row in Settings → Auto-backup never did anything on the native app (the Web Storage API the button calls always returns false in a Capacitor WebView — the concept only applies to browsers). Replaced it on native with a 'Backup destination' picker: 'Documents folder' (silent — backups land directly in your Documents folder with no share-sheet popup, the new default) or 'Ask each time' (share sheet, the previous behaviour). On web/TWA the persistence row stays as-is because there it's actually meaningful.",
      },
      {
        type: "feature",
        text: "Dashboard edit mode now shows 'ghost' tiles for every nav item you've previously removed from the grid — they appear at the end of the live tiles, at a lighter opacity, with a green + badge instead of the red ×. Tap to add the tile back to your dashboard, no detour through Settings. Ghosts can't be dragged above live tiles (they're outside the drag region by design) so 'ghosts always at the end' holds even mid-edit.",
      },
      {
        type: "feature",
        text: "Native Android build: long-press the app icon on your home screen for a 'Quick Actions' shortcut that drops you straight into the same Quick Actions overlay you already get from long-pressing the in-app Quick Check-In button. Customise the menu items themselves from Settings → Quick Actions; the OS shortcut just opens whatever menu you've configured.",
      },
      {
        type: "improve",
        text: "At large accessibility font sizes (150% / 175% / 200%) the mobile header now auto-hides when you scroll down and slides back in when you scroll up. The chrome was eating more than a fifth of the viewport at those sizes — defeating the point of bumping the font for legibility. At normal sizes the header stays put as before, no surprise motion.",
      },
      {
        type: "fix",
        text: "Journals page: opening the Author filter dropdown no longer wrecks the layout (search bar truncated, header pushed off-screen left, etc). The dropdown was overflowing the right edge of the viewport, which let the page horizontal-scroll. Added a defensive overflow-x:hidden at the app root so any future stray-wide child can't trigger this same class of bug, plus constrained the dropdown to the viewport width.",
      },
      {
        type: "fix",
        text: "Native Android build: 'Download Backup' (the primary export in Settings → Data & Privacy → Backup & Export) and the Recovery screen's 'Save standard backup' / 'Save raw on-device file' / pre-reset auto-save buttons were ALL still using the old anchor-download path that no-ops in a Capacitor WebView. Routed every remaining file-save call site through the shared shareFile helper. The Backup & Export screen and the Recovery screen now pop the system share sheet on native exactly like 'Back up now' and 'Save PDF' do.",
      },
      {
        type: "fix",
        text: "Native Android build: 'Back up now' and the therapy-report 'Save PDF' button were both silently doing nothing. Same root cause — navigator.share inside the Capacitor WebView reports canShare({files}) as false and the anchor-download fallback is a no-op there, so the buttons appeared to do nothing with no error. Both now route through a shared file-share helper (src/lib/shareFile.js) that writes to the app's cache via @capacitor/filesystem and hands the file to @capacitor/share — the system share sheet pops up so you can save it to Files, Drive, email, etc. Failures now toast loudly instead of silently. Web/TWA users continue to use the existing Web Share / anchor download path unchanged.",
      },
      {
        type: "fix",
        text: "Native Android build (regression): 'Back up now' was silently failing because the previous build only opted into the native Filesystem write for the auto path, not the manual button — the manual button fell through to navigator.share / anchor download, neither of which work inside a Capacitor WebView. On native we now always try the Filesystem write first; if scoped-storage permission to write into the public Documents folder is denied, we fall back to writing to the app cache + handing the file to the system share sheet via @capacitor/share so you can still file it. Both successes and failures now toast explicitly — no more silent no-shows.",
      },
      {
        type: "feature",
        text: "Scheduled backups got a proper mode picker in Settings → Data & Privacy → Auto-backup. Three choices: Off (no scheduled backups), Back up automatically (runs when you open the app and a backup is due — on native Android, writes straight to your device's Documents folder with no chooser; on web/TWA, the share sheet pops up like before), and Notify me to back up (NATIVE ANDROID ONLY — the OS sends you a tray notification at your chosen interval, tap it to run the backup). The reminder mode also schedules itself with the OS so it fires on the right day even if you haven't opened the app, and survives reboots. Web/PWA shows a 'Native only' explainer for the reminder mode so it's clear why it's unavailable.",
      },
      {
        type: "improve",
        text: "Backup keys list (the set of localStorage preferences that get bundled into every backup) is now a single source of truth in src/lib/backupKeys.js, used by the manual export, the auto-backup, and the recovery raw snapshot. Previously each had its own copy and they had silently drifted — the auto-backup had been missing the same 8 keys the manual export was missing prior to 0.11.7 (journal folders, auto-backup interval, etc.). Auto-backups now capture everything the manual export captures.",
      },
      {
        type: "improve",
        text: "Native Android build: reminder notifications in the tray now show Snooze 10m and Snooze 1h buttons — tap one and the OS will re-fire the reminder at that time, without you needing to open the app. The snooze also writes a record into your inbox so you can see what's been deferred. For more detailed snooze options (tomorrow, next week, custom), tap the notification itself to open the in-app inbox.",
      },
      {
        type: "improve",
        text: "Native Android build: pre-scheduled reminders that the OS fires while the app is closed now honour each reminder's auto-resolve rule when they're back-filled into the inbox on reopen. Example: a 'check in if you haven't recently' reminder set to auto-resolve will no longer leave a stale 'fired' entry in your inbox if you actually had checked in just before it buzzed. The tray notification still appears (Android delivers it before we can evaluate), but the inbox stays clean.",
      },
      {
        type: "fix",
        text: "Landscape orientation: the mobile header was eating roughly a fifth of the viewport because it inherited the portrait 56px row height and the decorative wave block. The header row is now 44px in landscape (still meets the 44x44 tap target minimum) and the wave decoration is hidden in landscape — content area gets the breathing room back.",
      },
      {
        type: "feature",
        text: "Native Android build: reminders now fire even when the app is fully closed. We pre-schedule each upcoming `scheduled` (daily/weekly at HH:MM), `interval` (every N minutes), and `event` (calendar event) reminder with the OS up to 14 days in advance — Android's AlarmManager handles the wake-up, so a 9 AM 'morning check-in' will buzz your phone whether the app is open, backgrounded, or swiped away. On reopen, any reminders the OS fired while you were away are back-filled into the inbox so you don't lose track. Pure-context reminders (e.g. 'when no front update for 2h') still need the app open to evaluate — they keep the existing in-app polling. Pause-all and quiet-hours settings are honoured. Web and TWA users are unaffected.",
      },
      {
        type: "improve",
        text: "Native Android build: reminder notifications now have sound, vibration, and the heads-up bubble — they were silent before because the default Capacitor channel is IMPORTANCE_LOW. We now create a dedicated 'Reminders' channel at IMPORTANCE_HIGH on first launch. Per-channel sound/vibration can be customised in system Settings → Apps → Oceans Symphony → Notifications → Reminders.",
      },
      {
        type: "improve",
        text: "Landscape orientation now uses the mobile layout (top + bottom bars, full-width content) instead of trying to squeeze a 208px sidebar onto a phone landscape viewport — the previous behaviour squished the main content into a 500px-ish column with empty space on the right. The desktop sidebar layout now kicks in at the lg: breakpoint (1024px CSS px) so tablets in landscape and actual desktop browsers still get it; phones in any orientation get the mobile layout.",
      },
      {
        type: "fix",
        text: "Reminders onboarding: the 'Hi [{terms.alter} name]' preset showed the literal text {terms.alter} instead of your alter term, and the 'When a specific {alter} takes {front} — pick {alter} first' subtitle only replaced the first {alter} placeholder. Both now interpolate every occurrence using your customised terminology.",
      },
      {
        type: "fix",
        text: "Native Android build: the sticky page header no longer slides behind the system status bar when you scroll, and no longer collides with the system clock/signal/battery icons in landscape orientation. The previous fix only handled the at-rest position by reserving a separate spacer above the header — the safe-area inset is now baked into the header itself, so it stays clear of system UI in both portrait and landscape, scrolled or not. The bottom navigation bar and the in-app banners get the same treatment for the side and bottom insets. Web and TWA continue to render identically (the OS reports zero insets).",
      },
      {
        type: "fix",
        text: "Backup export now includes eight previously-missed user preferences and one piece of real user data that was being silently dropped from every backup: your journal folder structure (os_journal_folders), your auto-backup interval, the heading-font accessibility setting, the grocery cover privacy lock, and four small view-mode/display preferences. If you've ever restored a backup and noticed your journal folders were gone or your backup schedule had reset, that was why. Existing backup files don't contain these keys; new backups taken after this update do.",
      },
      {
        type: "feature",
        text: "Native Android build: reminders now appear as real system-tray notifications instead of being silenced. Web Push doesn't work inside the native WebView, so on the native app reminders go through Android's local-notifications channel instead. Tap Enable in Settings → Reminders → Push notifications to grant the OS permission; the Web-Push-specific 'VAPID not configured' warning is hidden on native. The 'Test push notification' and 'Show local test notification' buttons both work on native — the Deep-push test is web-only and is hidden. Web and TWA users continue to use the existing Web Push pipeline unchanged.",
      },
      {
        type: "improve",
        text: "Native Android build: the WebView no longer overlaps the system status bar, so the app header sits below the clock and signal icons instead of underneath them. Web and TWA builds are unaffected.",
      },
      {
        type: "feature",
        text: "First-run setup now has an 'Import a backup file' button. Useful when you're installing on a new device — instead of starting empty and then finding the Import option in Settings, you can pull in an existing backup before you've even finished setup. Accepts all three file shapes the app supports: a standard backup, a raw plain on-device file, or a raw encrypted on-device file (you'll be prompted for the password the file was encrypted with). Imported data is loaded as plain on the new device; you can re-enable encryption from Settings afterwards if you want.",
      },
      {
        type: "improve",
        text: "Auto-backup settings now say upfront that backups only run when the app is opened. If you don't open the app for a stretch, the schedule pauses for that gap — open the app at least as often as your interval, or hit 'Back up now' before a long break. Browsers and installed PWAs can't reliably run scheduled tasks in the background, so we want to be clear about it rather than imply set-and-forget.",
      },
      {
        type: "feature",
        text: "Raw on-device data files saved from the Recovery screen are now importable as backups. Settings → Data & Privacy → Import (and the Recovery screen's own Restore button) accept three formats now: a standard Symphony backup file, a raw on-device file (plain), and a raw on-device file (encrypted — you'll be prompted for the password the file was encrypted with). The Recovery screen also gains a new 'Save as standard backup file' button (alongside 'Save a copy of my raw data') so you can choose to download the on-device data wrapped in the standard backup envelope when it isn't encrypted — convenient for importing on another device without going through the raw-file path.",
      },
      {
        type: "improve",
        text: "Recovery screen's Restore step now has a Replace / Add-only toggle, matching the Settings importer — useful when you're recovering onto a device that already has some data you want to keep.",
      },
      {
        type: "fix",
        text: "Hotfix: clarified the Data Recovery screen copy. The previous wording said the saved raw file 'can be used to recover your data later, even if it's encrypted' — which was misleading, because the file is ciphertext and still needs your password to be decrypted. The new copy explains honestly that recovering encrypted data requires BOTH the saved file AND the password, so people don't reset under the false impression that the raw copy alone is enough.",
      },
      {
        type: "fix",
        text: "Major data-safety overhaul to fix a rare but serious case where reopening the app — particularly on Android after the OS or a device-cleaner app cleared part of the WebView's storage overnight — could send the user back into the first-run setup screen against their existing data and effectively wipe it. The boot path now inspects IndexedDB directly before deciding whether you're a new user, and refuses to treat anything that has data on disk as 'first run'. If your data is encrypted but the encryption flag in localStorage was lost, the app now restores the flag from the encrypted file itself and shows the unlock screen as expected. The encryption salt is now stored alongside the encrypted data (not only in localStorage) so a localStorage wipe alone can no longer make encrypted data permanently undecryptable.",
      },
      {
        type: "feature",
        text: "New Data Recovery screen. If the app ever boots into a state where it can see stored data on this device but can't read it (corrupted file, missing encryption salt, IndexedDB error, repeatedly-wrong password, etc.), it now shows a recovery screen instead of either crashing, showing a blank app, or sending you into setup. From there you can save a raw copy of the on-device data file (encrypted ciphertext and all — keep it for support / future recovery), restore from a previous Oceans Symphony backup file, or — only as a last resort — reset the device, which always saves a raw copy to your Downloads folder first before wiping. Reaching this screen no longer destroys anything until you explicitly confirm.",
      },
      {
        type: "improve",
        text: "Persistent storage is now requested before any data is read on app boot, instead of only after the dashboard has rendered. On installed PWAs / TWAs (Android Chrome especially) this gives the storage layer the strongest possible guarantee the OS won't evict it under memory pressure between sessions.",
      },
      {
        type: "improve",
        text: "Unlock screen: after three failed password attempts the screen now shows a 'Can't unlock? Open recovery options' link, so you don't have to keep guessing if something has actually gone wrong with the data file (e.g. the salt was lost) — you can go straight to saving a raw copy and getting help.",
      },
      {
        type: "fix",
        text: "Setup screen will now refuse to complete if it detects existing data on the device. Previously, in the rare wipe scenario above, completing setup again would write a fresh empty database on top of the user's real data. The setup screen now blocks that path and tells you to reload so the unlock / recovery flow can run.",
      },
    ],
  },
  {
    date: "May 14, 2026",
    changes: [
      {
        type: "feature",
        text: "New Auto-Backup feature under Settings → Data & Privacy. Pick a schedule (Daily / Weekly / Every 2 weeks / Monthly) and the app writes a full JSON backup of your data to your device's Downloads folder on that cadence. The Downloads folder lives outside the app's WebView sandbox, so a backup file there survives 'Clear app data', device-cleaner apps, app updates that reset storage, app reinstalls, and most other ways an installed PWA / TWA can lose its data. A 'Back up now' button forces an immediate write and the panel shows the timestamp of the last backup. The same panel also surfaces the browser's storage-persistence verdict (whether your data is eviction-resistant) and offers a button to re-request persistence if the browser hasn't granted it yet — on app boot we now automatically call navigator.storage.persist() so installed PWAs / TWAs get persistence by default. Backups are equivalent to the manual Export — every entity, all local images, and your local UI settings.",
      },
      {
        type: "feature",
        text: "Check-In Log entries can now be edited and deleted in place. The 💬 status-note rows (the 'What's happening right now…' Dashboard saves) get a pencil + trash pair: tap pencil to edit the text inline, tap trash once to arm, tap again within 4 seconds to actually delete (two-tap confirm so a stray finger doesn't lose a note). Formal check-in cards grow a small pencil next to their note text so you can fix typos in the quick-check-in note without re-doing the whole check-in. Edits and deletes propagate everywhere those records show up — the Timeline, the Dashboard's status preview, Therapy Report, etc. all refresh immediately.",
      },
      {
        type: "improve",
        text: "Polls can now be deleted from the detail view. A trash icon next to the Edit / Pin buttons asks for a second tap to confirm (4-second arm window) and then removes the poll record. For polls that originated from a Bulletin Board post, the bulletin's `poll_id` link is cleared too so the bulletin's poll block stops showing as a stale linked-poll.",
      },
      {
        type: "feature",
        text: "New system-wide profile picture. Upload an image (or paste a URL) under Settings → System Name section and it surfaces anywhere the app refers to the system as a whole — 'System' bulletin posts (no specific alter author), 'System-wide' polls in the Polls page (creator avatar + name in the header, system-vote chip next to options), and the AuthorsRow placeholder. Connecting Simply Plural OR PluralKit also auto-fills the system avatar from that account's system-level avatar (and a missing system name from PK), so SP / PK users don't have to upload it twice.",
      },
      {
        type: "improve",
        text: "Bulletin delete is now a two-tap confirm. The trash icon arms on the first tap (turns red and reads 'Confirm') and only deletes on a second tap within 4 seconds — the icon is small and easy to misfire on a phone, especially with how tightly it sits next to the pin. Auto-disarms if you walk away.",
      },
      {
        type: "fix",
        text: "The Guide modal (the welcome / overview cards reachable from the Guide button on the home page) no longer cuts off the dots and the Next/Skip buttons on the last few pages. The modal used `overflow-hidden` on its outer container, so when the body text was tall enough to exceed the dialog's max-height — Privacy & Data is the worst offender — the footer was clipped off the bottom and the user couldn't advance. The header + footer are now pinned, and the body scrolls inside the dialog. Same scroll fix applied to the Report a Bug modal so the Open-on-GitHub / Cancel buttons never get cut off either on shorter phones.",
      },
      {
        type: "fix",
        text: "After finishing the intro breathing exercise inside the 'Help me figure out what I need' flow on the Grounding page, the screen no longer drops you back to the main grounding entry. The state-check answers and the three suggested techniques are still right where you left them, so you can pick the technique you actually wanted after the breathing. Breathing exercises launched from anywhere else (the main entry, the breathing-only picker) still settle back to the entry screen, since those landing pages don't carry any state worth restoring.",
      },
      {
        type: "improve",
        text: "Editing a planned activity now opens the full Plan Activity modal (with start/end date+time, recurrence stays read-only, activity category picker, title, location, critical lead-step windows, fronting alters, linked to-do, and notes) instead of the lightweight Activity Details edit form that only let you change start/end/category/alters/notes. Tap a plan on the calendar or in the Coming Up list → Edit → all of the plan's fields are now editable in one place. (Logged activities still use the lighter inline edit since they don't have the full plan-only field set.)",
      },
      {
        type: "improve",
        text: "Plan locations are now tappable everywhere they show up — Activity Details, the Coming Up widget, and the Critical pinned-plan cards. Tapping opens Google Maps (web or your default Maps app on mobile) pre-filled with that location text. No more copy-paste-to-Maps shuffle when you're heading out the door.",
      },
      {
        type: "fix",
        text: "Buttons that navigate to another page inside the app no longer reload the whole page. Previously a handful of in-app navigations (the Quick Check-In 'open grounding' prompt, the Inner-World Map 'View full profile', the 404 page's Go Home button, and the Activity Tracker's row-click that routes to a linked to-do) used `window.location.href = '/path'` — which does a full page reload, and in some Android Chrome / PWA combinations a full reload can occasionally pop the standalone app out into the browser tab. Those calls now use the in-app navigation (react-router's `navigate`), so they stay client-side and shouldn't bounce out of the installed PWA anymore. (Intentional full reloads remain after destructive resets — Delete-all-data, logout — where the entire app state needs to clear.)",
      },
      {
        type: "improve",
        text: "Quick '+ Add option' button at the bottom of a poll's option list. Tap it on the detail view to reveal an inline input, type a new option, hit Enter (or the Add button) and it appends to the poll right away — no more bouncing through the Edit modal just to add a missing option. Same 8-option cap as the Edit modal. Hidden when the poll is closed.",
      },
      {
        type: "feature",
        text: "Polls page: 'Voting As' is now a button that pops a multi-select modal (instead of a tall inline grid). The modal defaults to whoever is currently fronting, and you can pick any combination of alters and/or System-wide. Each tap on an option then casts a vote once per selected voter, so multiple alters can cast their votes in one shot. Hit 'Reset to current front' inside the modal to snap back to the fronters; tap individual tiles to add or remove them. The button label summarises the picks ('Castiel + 2 others', 'System-wide', etc.) so you can see at a glance who's voting next.",
      },
      {
        type: "feature",
        text: "Polls can now be edited after creation. A pencil icon next to the poll's question opens an Edit modal where you can rename the question, edit existing option labels (votes stay attached), add new options (up to 8), remove options (with a confirm if there are votes that would be lost), and flip the voting mode between per-alter and anonymous tally. Re-keying of votes is handled automatically when options are added or removed, so vote counts stay aligned with the visible options.",
      },
      {
        type: "improve",
        text: "Critical pinned-plan cards on the Dashboard (the orange 'Critical · 15 min before / Therapy' style cards at the top of the page) now respond to a double-tap by opening that plan's Activity Details modal in the Activity Tracker. Single-tap is still a no-op so you don't accidentally navigate while reaching for the dismiss X. Upcoming-plans rows in the Coming Up widget also deep-link straight into the matching plan's details modal now (instead of dropping you on the calendar with no selection).",
      },
      {
        type: "feature",
        text: "Polls now have two voting modes: per-alter (the existing behaviour — one vote per alter, tap again to remove) and anonymous tally count (each tap on an option just adds 1, no toggle, no per-alter accounting). Toggle 'Anonymous tally count' at the top of the Create Poll modal or on any existing poll's detail view. Whichever mode you pick becomes the default for the next poll you make (each poll can still be flipped individually). In tally mode the 'Voting As' avatar grid is hidden (no voter to pick), the 'you voted' highlight goes away, and a − button appears next to each option so you can subtract a click that landed on the wrong option. Bulletin Board polls and pinned poll cards both honour whichever mode the linked poll is in, so voting from any surface stays consistent.",
      },
      {
        type: "improve",
        text: "Pinning a poll now surfaces it in the Bulletin Board's Pinned section (in a votable card) instead of the Dashboard's top Pinned section. Polls posted to the Bulletin Board auto-pin themselves there too, so the question is hard to miss right after you post it. Hit the pin icon again on the poll's detail view (or the small pin in the corner of the pinned card) to unpin from the board. The Dashboard's top Pinned section is back to just to-dos and bulletins — pinned polls live where the votes are, alongside the rest of the board.",
      },
      {
        type: "improve",
        text: "On the Polls page, the 'Voting As' and 'Created By' dropdowns are gone. They're replaced by an avatar grid that mirrors the Set Front modal — a circular tile per alter plus a leading 'System-wide' tile, with the selected one highlighted. Tap a tile to pick that voter; tap System-wide to vote/post as the system. No more scrolling a tall dropdown to find an alter.",
      },
      {
        type: "feature",
        text: "Bulletin Board polls now mirror to the Polls page. When you post a bulletin with a poll attached, a corresponding Poll entity is created automatically and shows up in the Polls page list. Voting from either surface updates the same record, so counts and your selected option stay consistent. Double-tap a bulletin's poll block to jump straight to its detail view on the Polls page (a small Open-in-Polls icon does the same with one tap). The Polls list and detail view label these as 'from Bulletin Board' so you can tell them apart from polls created directly on the Polls page. Existing inline-only bulletin polls (made before this change) keep working in-place; only new bulletins create the linked Poll record.",
      },
      {
        type: "improve",
        text: "Desktop / web header now reads 'Oceans Symphony' (not just 'Symphony') and stretches edge-to-edge: the logo + name sit flush to the left side of the window and the nav buttons sit flush to the right. Previously the header content was constrained to a centred max-width column, so on a wide window the title floated near the centre with empty space on either side. Mobile header layout is unchanged.",
      },
      {
        type: "feature",
        text: "New Display menu on the Check-In Log lets you choose which entry types appear in the log: check-ins, status notes (the 'What's happening right now…' Dashboard inputs), symptoms, activities, locations, per-alter entries, and diary data. Toggling one off only hides it from the Check-In Log view — your data is still recorded and still surfaces elsewhere (Timeline, analytics, etc.). The choice persists across sessions. Use 'Hide everything' / 'Show everything' at the bottom of the menu to flip the whole set at once. Replaces the long-standing request to be able to remove individual status note rows from the log; in practice, hiding the entry type is what most testers actually wanted.",
      },
      {
        type: "fix",
        text: "Voting on a poll posted to the Bulletin Board now works when no specific alter is fronting (or when fronters haven't been set at all). Previously the vote handler silently bailed out unless `currentAlterId` was truthy, which made the option buttons appear unresponsive — and because the app also has a triple-tap-anywhere panic gesture that opens the Grocery List privacy cover, mashing the option three times in quick succession would open the Grocery panel instead of voting. Votes are now stored against the active fronter or, when nobody is fronting, a system-wide identifier. The same fix also covers bulletin reactions (the +React button and the 'Add yours' button in the reaction list).",
      },
      {
        type: "improve",
        text: "Picking a specific alter is now optional everywhere it used to be required. On Polls, both creating a poll and voting on one no longer block you with 'Select an alter' — the dropdown defaults to a clear 'System-wide (no specific alter)' option so you can post or vote as the system as a whole. System-wide polls can be closed by anyone (poll-creator polls still close only via the creator). Vote counts include system-wide votes with a neutral system chip in the avatars row.",
      },
      {
        type: "fix",
        text: "Banners imported from Simply Plural and PluralKit now show up as the alter's profile header image. Previously the banner URL was stored on the alter but nothing displayed it, so headers stayed blank even when SP/PK had a banner set. The header image is wired to the same checkbox as avatars on SP import — uncheck 'Refresh avatars & banners on existing alters' if you've manually picked a different header in OS and want to keep it.",
      },
      {
        type: "fix",
        text: "Re-importing from Simply Plural no longer wipes locally-customised profile-style settings on existing alters. The importer was passing the full custom_fields object to update, which replaced any local-only keys (background color, background image, hide-header flag, header text color, header image, section background opacity, page text color) with just the SP custom fields. Local `_*` keys are now preserved across re-imports while SP custom fields stay authoritative.",
      },
      {
        type: "fix",
        text: "Re-importing from Simply Plural now refreshes avatars and banners on existing alters by default. Previously the 'Overwrite avatars on existing alters' checkbox defaulted to OFF, so if an alter's avatar URL changed on SP's side (e.g. you sync SP from PluralKit on Discord and PK migrated their image CDN from cdn.discordapp.com to cdn.pluralkit.me), the new URL was silently skipped and your local copy kept the stale URL — which now 404s because Discord's CDN started rejecting unsigned attachment URLs. The checkbox is now ON by default and is labelled 'Refresh avatars & banners on existing alters'; uncheck it before importing if you've manually customised avatars locally and want to keep them.",
      },
    ],
  },
  {
    date: "May 13, 2026",
    changes: [
      {
        type: "fix",
        text: "Friends who used to see 'No one fronting' even while you had an active alter up front should now see the right names. The cause: the friend-front sync was only reading the new per-alter session format and skipping the older grouped session format (one row with primary_alter_id + co_fronter_ids). Long-running sessions from before the schema change pushed an empty fronters list every time. Sync now handles both formats. A switch via any path will trigger a fresh push within 30 seconds; you can also open and save Set Fronters once to force one immediately.",
      },
      {
        type: "feature",
        text: "New in-app bug reporter under Settings → Report a Bug. Fill in a short summary, what happened, what you expected, and (optionally) repro steps. Tap 'Open on GitHub' and your phone's browser opens a fully pre-filled GitHub issue — your app version, current URL, screen size, and user agent are auto-attached so we don't have to ask. A mailto: fallback covers users without a GitHub account. All bug reports land in one place where they're labelled and triaged.",
      },
      {
        type: "improve",
        text: "Anonymize / screenshot-mode toggle (the camera icon on the Alters page) now also blurs the alters in the Dashboard's Currently Fronting widget — names blur in 'names' mode, names AND avatars blur in 'all' mode. Previously the toggle only affected the Alters page, so screenshots that included the dashboard's currently-fronting strip would still reveal identities. The mode persists in localStorage so it stays consistent across both surfaces.",
      },
      {
        type: "feature",
        text: "Two small icons (orange ⚠ Triggered, 📖 Journal) now sit next to the Switch button in the Currently Fronting widget on the Dashboard. When you switch via a method that doesn't go through the Set Fronters modal — long-press, quick action, etc. — you can still flag the switch as triggered and capture a category/label, or open the Switch Journal flow, after the fact. The trigger icon glows orange when the current switch is already flagged. Available whenever there's at least one active fronting session.",
      },
      {
        type: "improve",
        text: "Set Fronters modal: the selected-alter chips at the top now support the same gestures as the dashboard's Currently Fronting widget and the list rows below. Long-press a chip to toggle primary, swipe left to toggle primary, swipe right to remove the chip from the selection. Tap still toggles primary as before. Helpful preview labels now fade in above each chip as you start a swipe so you can tell what's about to happen.",
      },
      {
        type: "improve",
        text: "Feature Tour caught up to recent UI changes. The 'Notifications Bell' step is now 'Notifications Inbox' and references the inbox icon the header actually uses (which we picked deliberately to distinguish it from the bell used for reminders elsewhere). Older steps that mentioned 'a notification in the bell' have been updated to say 'in the inbox' to match. Also added a new step on the dashboard explaining how to open the sidebar — tap the logo in the top-left of the header.",
      },
      {
        type: "feature",
        text: "New Resources page in Support → Learn that credits the source workbooks the curriculum is drawn from (Finding Solid Ground primarily, with material from Coping With Trauma-Related Dissociation) and links to further reading and well-known online resources for the plural / DID community — Dissociation Made Simple, When Rabbit Howls, did-research.org, ISSTD, An Infinite Mind. Reachable from a new Resources tile alongside My Reflections and Needs Check-In at the top of the Learn tab. The Guide's Support & Learn slide and the Feature Tour now also mention the source workbooks so credit is visible from the very first run.",
      },
      {
        type: "hotfix",
        text: "Hotfix: Guide / Support & Learn card said '10-module curriculum' but the actual curriculum has 13 modules. Updated to match.",
      },
      {
        type: "hotfix",
        text: "Hotfix: renamed the welcome modal's 'Skip tour' button to 'Skip guide' — the modal is the Guide (overview cards on first run), and the Tour is the separate interactive feature walkthrough. Calling its skip button 'Skip tour' was confusing.",
      },
      {
        type: "fix",
        text: "Removed the misleading X close button on the first-run 'Choose your language' modal. The X never actually closed the modal — terminology selection is required to proceed — but its presence suggested otherwise. The Save & Continue button is now the only way forward, which matches reality.",
      },
      {
        type: "feature",
        text: "Simply Plural's custom fronts can now be imported as symptoms in addition to (or instead of) alters. Custom fronts often represent dissociative / emotional / physical states — anxious, depressed, in pain — which are usually a better fit for the Symptoms tracker than the alter list. Settings → Data & Privacy → Simply Plural → 'Custom Fronts → symptoms' is a separate checkbox from 'Custom Fronts → alters', so you can pick either, both, or neither. Each imported symptom is tagged with the SP id so a second import updates the label/color instead of duplicating, and your per-symptom is_positive flag is preserved across re-imports.",
      },
      {
        type: "fix",
        text: "PNG image uploads (avatars, banners, headers, inner-world backgrounds, journal block images, relationship images) preserve transparency now. The compression step was force-encoding every uploaded image to JPEG, which doesn't support transparency, so transparent PNGs ended up with black backgrounds. Uploads that come in as PNG now stay as PNG; everything else (JPEG, etc.) still gets JPEG-compressed as before.",
      },
      {
        type: "fix",
        text: "Push notifications were being silently dropped because two separate service workers were registered at the same root scope — the main offline-caching SW (sw.js) and a dedicated push SW (sw-reminders.js). Per the Service Worker spec, two registrations at the same scope conflict and alternate as the active one; after every page load /sw.js was the active SW, and pushes still routed to it but it had no push event handler, so they vanished. Local 'Show local test' notifications worked because they bypass the push event lifecycle. The push handler is now folded into the main sw.js so there's exactly one SW at the root scope, and old /sw-reminders.js registrations from previous builds are unregistered automatically the next time push is enabled. After the deploy, force-stop the app and reopen so the new SW activates (or uninstall+reinstall if you really want to be sure).",
      },
      {
        type: "fix",
        text: "Push notifications never appeared in the system tray even though every check in the diagnostic was green. Cause: the service worker's notification icon was pointing at /oceans-symphony-logo.png, which doesn't exist (the actual icon is /icon-192.png). When Chrome on Android handles a push event, a failing icon fetch during showNotification can silently abort the entire notification display — local 'Show local test' notifications don't go through the same code path, which is why those worked while real pushes didn't. Icon paths now point at /icon-192.png everywhere. After the new deploy is live, force-stop the app and reopen to let the new service worker take over.",
      },
      {
        type: "improve",
        text: "Settings → Custom Fields list is now scrollable when you have more than six fields. Previously a long list of custom fields pushed everything else on the Settings page way down; the list now caps at about six rows tall and scrolls within the card so the rest of the page stays reachable.",
      },
      {
        type: "feature",
        text: "PluralKit integration — connect your PluralKit account in Settings → Data & Privacy and (1) import members and groups, (2) import switch history (with selectable date range, last 7 days to all-time), and (3) export local alters back to PluralKit (new local alters get created on PK, existing ones get updated; switches and groups are NOT exported). Your PluralKit token is stored locally on this device only and (if storage encryption is on) encrypted at rest — it is sent only to api.pluralkit.me and never logged. PluralKit tokens are full read-write by design, so the connect dialog reminds you that you can invalidate a leaked token from Discord with `pk;token refresh`. Export is rate-paced to stay under PluralKit's 3-write-per-second limit.",
      },
      {
        type: "fix",
        text: "The in-app Back button (top-left chevron) sometimes did nothing when you tapped it — particularly after deep-linking into a page or reloading. The button was driven by a counter that incremented on every navigation including backward navigation, so it could think there was history to go back to when there wasn't, and React Router's navigate(-1) silently no-ops in that case. The button now reads React Router's own history index, and if there's no real history to pop it falls back to the Dashboard so the tap is never a dead end.",
      },
      {
        type: "fix",
        text: "Critical accessibility fix: the first-run disclaimer modal was unreadable / unsignable at large OS text sizes. The checkbox label was pushing the Continue button off the bottom of the visible area with no way to scroll to it, so anyone using accessibility text sizing was hard-locked out of the app after their first install. The whole disclaimer card now scrolls as one unit (header sticky at the top while you scroll), the Continue button is taller, and the layout works at any text scaling.",
      },
      {
        type: "fix",
        text: "Friend-request Accept and Decline buttons on the Friends page now give immediate visible feedback when tapped — a 'Accepting…' / 'Declining…' loading toast appears the instant you tap, then resolves to success or a real error message. Previously the buttons felt unresponsive if the network call was slow or failed silently. The tap targets are also a bit taller (36px min height) for easier finger placement and use the standard touch-manipulation hint so Android doesn't insert its own ~300ms tap delay.",
      },
      {
        type: "hotfix",
        text: "Hotfix: reverted the modal ghost-tap shield from v0.9.9 — it was breaking interactions in every dialog (Terms Setup wouldn't accept a selection, Set Fronters dismissed when you tapped the search field, etc.). Taps inside dialog content were falling through to the backdrop for the first 300ms after open. The original ghost-tap problem on the Dashboard's Quick Check-In button can come back, but a frozen modal is much worse than an occasional mis-selection — we'll re-do that fix more carefully in a future release with a different approach.",
      },
      {
        type: "feature",
        text: "Plans can now repeat on a schedule. When you create a new plan, a Repeat section lets you pick Daily / Weekly / Every 2 weeks / Monthly and how many occurrences (up to 52) — perfect for setting up a weekly therapy appointment or a daily standing meeting in one shot. Each occurrence is its own plan record so individual ones can be edited or skipped, and they all share a recurrence group so future versions of the app can offer edit-series / delete-series.",
      },
      {
        type: "improve",
        text: "Activity picker now has a search box that works just like the emotion search. Type to filter all activities (including nested ones inside categories like Self Care or Recreation) into a flat list — no more drilling through the tree when you remember the activity name but not which category it lives in. Each result shows the category path so you can tell similarly-named entries apart.",
        text: "Added a clear medical / scope disclaimer to the app. Oceans Symphony is a personal journaling and organisation tool — it is not a health app, not a therapy app, and not a substitute for professional care. The developers are a DID system, not licensed clinicians, and the app has not been reviewed or endorsed by any medical institution. A first-run modal asks new users to acknowledge this before continuing, and the full text is always available under Settings → Disclaimer (including crisis-line numbers in case the app is opened in an emergency it can't help with).",
        text: "Grocery list got a real upgrade. (1) Frequent items — tap the star next to any item to save it as a frequent purchase; saved items appear as one-tap chips above the list so you can re-add them without retyping. (2) Lock-on-close — if you have encryption turned on, a lock icon in the header lets you arm 'closing this list requires my password', turning the grocery cover into a one-tap hide-and-lock gesture. (3) The list now stays anchored when you tap the input — only the input slides up with the keyboard, so you can still see everything you've already written. The grocery list also got its own feature-tour step explaining the privacy-cover behaviour and the triple-tap gesture, since it's not just a grocery list. Frequent-item favourites are included in your data backup.",
        text: "Added a Play Store tester recruitment banner to the Dashboard. We need a handful of testers to graduate Oceans Symphony from internal testing to the public Google Play listing — drop your Google account email in the banner and tap Sign me up, and your phone's email app will open with a pre-filled message addressed to the developer. The banner is dismissable per device.",
      },
      {
        type: "hotfix",
        text: "Hotfix: belt-and-suspenders for the Android URL bar fix — the Vite plugin that copies the Digital Asset Links file into the build output works locally but may be unreliable on Vercel's build environment, so the build script now also explicitly copies the file as a postbuild step and prints the resulting directory to the build log so we can verify it ran.",
      },
      {
        type: "fix",
        text: "Fixed an annoying ghost-tap when opening modals on Android. Tapping the Dashboard's Quick Check-In button could auto-select whichever emotion chip happened to be rendered under your finger when the modal popped open — same thing for any modal triggered by a tap. Android Chrome (and the TWA wrapper) synthesises a click event ~300ms after each tap, and that click was landing on the freshly-opened dialog content. Modals now ignore taps for the first 300ms after opening, which catches the ghost click without being long enough to feel sluggish.",
      },
      {
        type: "fix",
        text: "TWA URL bar across the top of the Android app is finally gone. Google's Digital Asset Links verifier was hitting the previous Vercel rewrite for /.well-known/assetlinks.json as a redirect, and the spec disallows any redirects when fetching the file. The asset links file is now served directly from the canonical /.well-known/ path in the build output via a tiny Vite plugin that copies it into dist/.well-known/ (Vite normally skips dot-directories under public/). Force-stop and reopen the app once the new deploy is live and Android will re-verify cleanly.",
      },
      {
        type: "fix",
        text: "Added Google Play's app-signing certificate fingerprint to the Digital Asset Links file. Play re-signs uploaded bundles with its own key, so the cert running on installed devices is different from the local upload key — without Play's fingerprint in assetlinks.json, Android can't verify the link and the Chrome URL bar shows across the top of the installed app. Both fingerprints are now listed (upload key + Play signing key). Force-stop and reopen the app once the new deploy is live to clear Android's cached verdict.",
      },
      {
        type: "fix",
        text: "The Android app was displaying a Chrome URL bar across the top instead of running fullscreen. The Digital Asset Links file at /.well-known/assetlinks.json was returning 403 because Vite doesn't copy dot-prefixed directories from public/ to the build output, so Android couldn't verify the link between the app and the site. The file is now served from /assetlinks.json with a Vercel rewrite exposing it at the well-known path Android looks for. Once the new deploy is live, the URL bar will go away on next app launch (verification re-runs automatically).",
      },
      {
        type: "fix",
        text: "PWA manifest was declaring the app under the 'health' category and describing it as 'built for dissociative systems', which Google Play's TWA classifier was reading as a medical-app declaration and rejecting the listing on Play Console Requirements grounds regardless of how the store listing was worded. Manifest category is now lifestyle/productivity/utilities, and the description and shortcut labels are reframed as a journaling/organizer app — the in-app feature names and behaviour are unchanged.",
      },
      {
        type: "fix",
        text: "The /privacy page was showing a blank screen instead of the privacy policy. The page bypasses the normal app setup so it stays reachable before login, but that bypass was missing the React Query provider that the terminology hook depends on, so the component crashed on render. The provider is now included in the bypass, and the privacy policy loads correctly whether or not the app has been set up.",
      },
      {
        type: "improve",
        text: "Dashboard grid defaults overhauled. Every page except 'Home' is now on the grid by default (added the missing To-Do List, System History, and Location History; dropped the redundant 'Home' tile since the grid lives on Home itself). Tiles are now ordered by intent — daily capture flow first (alters, meeting, timeline, journals, tasks, to-do, check-in log), then tracking, then system internals, then care, then sharing/reminders, then settings — instead of the previous random-looking order. Existing users with a custom layout keep their layout; the three new tiles get appended automatically.",
      },
      {
        type: "improve",
        text: "Timeline event column now packs co-timed entries into horizontal lanes instead of stacking everything vertically — a batch of quick-tasks logged within seconds of each other shows up as a single row of small icons rather than a tall ladder, so you can tell at a glance that they all happened at roughly the same moment. Each event still expands into a full detail popup on tap.",
      },
      {
        type: "fix",
        text: "Quick-task bulletins (the `📊 Quick task` button on the Bulletin Board) were appearing twice on the Timeline — once as a 📌 bulletin entry showing the raw `[task:abc123…] title` content, and once as a ✓ task entry. The bulletin half is now suppressed since the task already represents the same record, and any stray task-bulletin that does slip through has its `[task:ID]` prefix stripped from the detail popup so the raw identifier doesn't leak into the UI.",
      },
      {
        type: "fix",
        text: "Backup & restore was silently dropping the Grocery list (and a couple of other entities) — `GroceryItem` was registered in the entity allow-list but never assigned to any export category, and the export iterator walks the categories rather than the allow-list. Added a new 'Grocery List' category, plus folded the previously-missing `SymptomDefinition` into 'Symptoms & Tracking' and `QuickAction` into 'Settings & Custom'. Existing backups taken before this fix won't have those entities — re-export to capture them. Also documented the two-array trap in CLAUDE.md so future entities don't slip through.",
      },
      {
        type: "fix",
        text: "Stuck 'ghost' fronting sessions that wouldn't stay ended (a record with no end_time that re-appeared on the Timeline every time you reopened it) now have two escape hatches in the session popover. 1) The existing 'End session now' button additionally sweeps every other ghost session for the same alter that's older than 12 hours, so ending one stuck row clears the whole pile in a single tap. 2) A new red 'Delete session' button (two-tap-confirm) hard-deletes the FrontingSession record outright for cases where ending alone doesn't make it disappear.",
      },
      {
        type: "hotfix",
        text: "Hotfix: v0.8.8 changelog claimed the Accessibility text-size grid was expanded but the actual options array didn't get updated in that commit — fixing it now. The Accessibility page now genuinely exposes Tiny through Huge (200%).",
      },
      {
        type: "fix",
        text: "Accessibility settings page only had 4 text-size options (Small / Default / Large / Extra Large). The full set — Tiny through Huge (200%) — was added to Advanced Appearance but never made it onto the Accessibility page where it actually belongs. Accessibility now exposes all 11 sizes including the 175% and 200% options.",
      },
      {
        type: "improve",
        text: "Task-bulletin cards pinned to the Dashboard now inherit the urgent-orange styling from their linked to-do — so when an urgent to-do is the one being rendered as a bulletin card (the de-dup case), it keeps the amber border + 'Urgent to-do' label instead of looking like a regular pinned task-bulletin.",
      },
      {
        type: "fix",
        text: "Dashboard's Pinned strip was showing the same to-do twice when it had been pinned both from the To-Do page (Task.pinned_to_dashboard) and from the bulletin board (a task-bulletin's dashboard pin). Now it de-duplicates: if a task-bulletin pinned to the dashboard references the same task as a pinned-to-do, we render only the bulletin card (so the inline checkbox, comments, and rich actions are preserved) and skip the plain to-do row.",
      },
      {
        type: "improve",
        text: "Per-alter notes, emotions, and symptoms now also roll up into the Check-In Log's Day Total section under a new 'Per-alter' row, so the at-a-glance day summary reflects them too instead of only the per-entry list above.",
      },
      {
        type: "fix",
        text: "Check-In Log was including future-dated planned activities (e.g. an appointment scheduled for next Friday showed up on Friday's row before it had happened). The log is a history view, not a calendar — so planned activities whose timestamp is still in the future are now filtered out and only appear once their time has actually elapsed.",
      },
      {
        type: "feature",
        text: "Pinned and urgent to-dos on the Dashboard now have a checkbox you can tap to mark them complete inline — no more bouncing into the To-Do List page just to tick something off. Tapping the row still opens the task; tapping just the circle toggles complete. Completed tasks drop off the Pinned strip automatically.",
      },
      {
        type: "feature",
        text: "Timeline symptom and emotion rows now show a small alter-color dot stack indicating which alter(s) were fronting at the moment the entry was logged. Tapping the row opens the details popup, which lists the tied alters as full name + color chips. Symptoms use the active fronting session at start-time; emotions use the check-in's saved fronting_alter_ids.",
      },
      {
        type: "improve",
        text: "Accessibility: text & UI size in Advanced Appearance now goes up to 175% (XXXXL) and 200% (Huge) for low-vision users — the previous cap was 150%. Also swept the codebase replacing fixed-pixel font sizes (`text-[10px]`, `text-[9px]`, etc.) with rem-equivalent classes so the small text inside chips, badges, and metadata labels now scales properly with the accessibility setting instead of staying tiny at any zoom level.",
      },
      {
        type: "feature",
        text: "Per-alter notes, emotions, and symptoms — the things you log via the fronting-alter dropdown on the Dashboard, and the 'Note for X appears as 💬 on their timeline' field — now surface read-only in two new places: (1) the Check-In Log shows them on the same day timeline as your regular check-ins, with the alter's name + color chip on each entry; (2) the alter's Board tab gets a new 'Session' filter that lists every per-alter note / emotion / symptom they're associated with. No data is duplicated — both views render directly from the FrontingSession record.",
      },
      {
        type: "feature",
        text: "Long-press a to-do (on the dashboard's Pinned strip or on the To-Do List page) to open a quick-actions sheet with the two most-changed toggles — Pin to dashboard and Mark as urgent — without having to open the full edit form. Tap to navigate as usual; press and hold for ~500ms to bring up the sheet.",
      },
      {
        type: "fix",
        text: "Pin to dashboard / Mark as urgent toggles inside the to-do edit form were hand-rolled with `bg-muted-foreground/30` for the off-state, which rendered nearly invisible against the surrounding card on dark themes. Replaced them with the (now-fixed) shadcn Switch component so the off-state has a real border + visible thumb, matching every other toggle in the app.",
      },
      {
        type: "fix",
        text: "Simply Plural import was dropping avatars for any member whose avatar was stored as a UUID rather than a full URL (common in larger / older systems where mobile uploads were saved as `avatarUuid`). The importer only read `avatarUrl` / `avatar_url`, so anything in `avatarUuid` was silently discarded. Added a CDN URL composer that builds `https://spaces.apparyllis.com/avatars/{system_uid}/{avatarUuid}` when only the UUID is present, falling back to an empty avatar if neither field is set. Applies to both regular alters and custom fronts.",
      },
      {
        type: "fix",
        text: "Toggle switches (e.g. Pin to dashboard / Mark as urgent in the to-do form) were nearly invisible in their off-state on dark themes — the shadcn Switch was using the `--input` CSS variable for the unchecked track, but the app's themes never define `--input`, so it fell back to a near-black default that blended into the card background. Switched the unchecked track to `bg-muted` with a visible border, and brightened the unchecked thumb to `bg-foreground/80`, so the off-state stays visible on every theme without changing the on-state.",
      },
      {
        type: "fix",
        text: "Alter profile role pill was unreadable when the alter's color was similar to their header background color (e.g. a deep-purple alter with a deep-purple header wash) — both the soft tint and the text were the same hue, so the role chip disappeared into the backdrop. The pill now does a WCAG contrast check: if the role-text color and the header background are too close (ratio < 3:1, AA-large), it switches to a solid pill using the alter's color as the background and an automatically-picked black/white text color, so the chip stays visible while still showing the alter's color identity.",
      },
      {
        type: "fix",
        text: "Grocery list / privacy cover header was being clipped under the iOS status bar on iPhones — the panel is `fixed inset-0` and didn't account for `env(safe-area-inset-top)`. The X close button and \"Grocery list\" title were overlapping the time / battery indicators. Added safe-area padding to the panel's top and bottom so the header clears the status bar and the input clears the home indicator.",
      },
    ],
  },
  {
    date: "May 10, 2026",
    changes: [
      {
        type: "fix",
        text: "Tapestry preview's daily task templates weren't showing up on the Daily Tasks page — the records used the old schedule_days / schedule_time / priority schema instead of the current frequency / mode / is_active / points shape, so the is_active filter dropped every row. Rewrote them with the proper schema (10 templates, six daily + four weekly, with descriptions and point values).",
      },
      {
        type: "fix",
        text: "Sleep tracker preview data was crashing the Sleep page — bedtime / wake_time were stored as HH:MM strings, but the page expects full ISO datetimes. parseISO returned Invalid Date and format() threw. Rewrote the 14 sleep entries with proper ISO datetimes built from a (daysAgo, bedHour, wakeHour) helper, quality values on the 1–10 scale, plus a couple with extra flags (interrupted, dreamed, had_nightmare) so the Sleep page has variety to show.",
      },
      {
        type: "improve",
        text: "Pinned bulletins, pinned to-dos, and critical-plan banners now show only on the Dashboard, not on the Alters / Home page. The Alters page is the directory; the dashboard is the at-a-glance home. Surfacing the same pins on both made the alters list cluttered.",
      },
      {
        type: "fix",
        text: "System Meeting page crashed when opened in preview mode (and for any check-in created before the date column existed). The list and detail views both read `checkIn.date.split(\"-\")` without checking whether `date` was set; `undefined.split` threw and unmounted the page. Both sites now fall back to `created_date` when `date` is missing, with an \"Undated check-in\" label if both are absent or unparseable.",
      },
      {
        type: "fix",
        text: "Two more places had the same naive `${task.due_date}T23:59:59` string-concat that silently mis-counted (and could throw on) tasks with full-ISO due_dates: the To-Do nav badge in both the AppLayout sidebar and the dashboard quick-nav grid. Both now branch on whether the string already contains \"T\" and NaN-guard the result so a corrupt timestamp doesn't poison the count.",
      },
      {
        type: "fix",
        text: "Tapping the upcoming-plans banner used to crash the app the moment it navigated to /activities. The activity grid's task-synthesis step did the same naive `${t.due_date}T08:00:00` string-concat that crashed the Dashboard last release — for tasks with full ISO due_dates that produced garbage and Invalid Date, which `ts.toISOString()` threw on. Parser now detects both shapes (YYYY-MM-DD vs full ISO) and skips genuinely broken records instead of unmounting the page.",
      },
      {
        type: "fix",
        text: "Dashboard crashed in preview mode (and any time a pinned to-do had a full-ISO due_date) because the Pinned strip's row was naively appending \"T00:00:00\" to the date string and feeding the result to `new Date()`. For ISO timestamps that produced \"…ZT00:00:00\" — Invalid Date — and `format()` threw, taking the dashboard with it. Now uses a robust parser that handles both YYYY-MM-DD and full ISO shapes.",
      },
      {
        type: "fix",
        text: "Set Fronters modal was rendering empty (just the title bar) during the feature tour because the tour disables Radix's modal backdrop so the tour buttons stay tappable — without the backdrop, the page behind bled through and the modal looked broken. The dialog now paints its own scrim at z-40 while the tour is active, so modals stay readable as proper modals during walkthrough steps.",
      },
      {
        type: "improve",
        text: "Filled out the Tapestry example system (the non-wiki preview) so screenshots have more to show: reminders rewritten in the modern schema with a mix of trigger types (scheduled, interval, contextual, event) and inline actions; ~18 more activities scattered across the past month so the Month + Year views render populated; a couple of pinned and urgent to-dos so the Dashboard Pinned strip surfaces something interesting, plus one with a scheduled_at so it shows on the activity grid as a real block.",
      },
      {
        type: "improve",
        text: "Moved the 🛒 Grocery list button from the dashboard header into the sidebar drawer header (next to the X close button). One less icon at the top of the dashboard. Still openable via triple-tap anywhere on the screen, and via the View/Add grocery list quick actions if you've configured them.",
      },
      {
        type: "fix",
        text: "App Wiki: the mini-toolbar walkthrough alter had pages of text rendered as one giant strikethrough block, because the code-chip helper inserted example HTML tag text (\"<s>\", \"<strong>\", \"<em>\", etc.) without escaping — the browser parsed them as real formatting tags. Code chip examples now properly escape `<`, `>`, `&`, `\"`, so the wiki reads as documentation instead of as one long crossed-out paragraph.",
      },
      {
        type: "fix",
        text: "App Wiki preview alters were rendering blank and weren't grouped — the alter entity uses `description` (not `bio`) for the bio HTML, and groups own their members via `member_alter_ids` (not the other way round). Both are corrected and the 17 wiki bios + 7 group folders now show up properly.",
      },
      {
        type: "fix",
        text: "\"Revert to preset\" in Settings → Appearance no longer crashes the app. The crash was reading `colors.bg` when the resolved theme was undefined (e.g. when selectedTheme was still \"custom\" and customColors had just been cleared). The reading is now null-safe, and Revert falls back to a real preset if the captured originalTheme was also \"custom\".",
      },
      {
        type: "fix",
        text: "Picking a built-in preset after using Custom Colors used to revert to the custom colours every time the app reopened. The persistence effect only wrote customColors when set and never removed the localStorage entry when cleared, so the stale custom-color blob would override the preset on next load. Switching presets now properly clears the custom-color persistence.",
      },
      {
        type: "fix",
        text: "Grocery list \"Clear checked items\" now requires two taps within 4 seconds — first tap shows \"Tap again to clear\" in red, second tap actually deletes. Prevents accidental taps from wiping the list. The list still persists across sessions otherwise.",
      },
      {
        type: "improve",
        text: "Push notification diagnostics: added a \"Deep push test (30s)\" button next to the existing test. It sends a real push tagged with a unique ID, then listens for the service worker to echo it back via postMessage. Three possible outcomes: **delivered** (whole pipeline works — if no tray notification, the OS is suppressing display only), **sw_only** (server accepted the push but the SW never woke up within 30s — stale subscription or VAPID key mismatch or battery saver), or **send_failed** (server rejected the send). The regular Test push diagnostic also now compares build-time VITE_VAPID_PUBLIC_KEY against the server's VAPID_PUBLIC_KEY and surfaces a clear MISMATCH row if they differ — that's the silent killer where pushes look successful but never get delivered.",
      },
      {
        type: "feature",
        text: "**App Wiki preview** — Preview Mode now has a new \"App Wiki\" example system whose alters' profiles are a walkthrough of the whole app. 17 wiki alters across seven categories: Start Here (Welcome + Gestures cheatsheet), Dashboard, Alter profiles (page tour + edit modes + mini-toolbar reference + fields & tabs + fronting), Tracking (Timeline + Activity Tracker + Quick Check-In + To-Do), Sharing & relay (Bulletin Board + Friends Mode), Notifications (Reminders + push diagnostics), and Personal (Settings & themes + Privacy & backup). Tour preserved as a second option. Wiki banner shows the app version the walkthrough is current with.",
      },
      {
        type: "improve",
        text: "Preview Mode banner now shows which app version the walkthrough text is up to date with — currently v0.6.0. The wiki-style walkthrough preview (built on top of the existing example system) will roll out in follow-up commits, with each preview alter dedicated to one app area: Dashboard, the alter profile edit modes, the mini-toolbar, bulletin board, timeline, activity tracker, reminders, friends mode, and so on. The banner version tag tells users when a wiki section was last refreshed.",
      },
      {
        type: "improve",
        text: "Bio Blocks editor: blocks now actually reorder by dragging the grip handle at the left of the block header. Up/down chevron buttons are still there as a keyboard fallback. Powered by @dnd-kit/sortable.",
      },
      {
        type: "fix",
        text: "The \"Message\" button at the top of an alter's Board view used to do nothing — it set state with no listener. It now jumps to the alter's Messages tab and auto-opens the compose form.",
      },
      {
        type: "improve",
        text: "Lineage tab now also shows the alter's explicit relationships (\"trauma holder for\", \"twin\", \"split from\", etc.) alongside the system-change events, with arrows reflecting direction.",
      },
      {
        type: "improve",
        text: "Alter profile birthday field is just labeled \"Birthday\" now (was \"Birthday / Split date\"). Board tab has a short help line explaining it's the alter's activity feed — every bulletin, comment, journal, check-in, and mention they're part of.",
      },
      {
        type: "fix",
        text: "Bulletin posts, tasks, and comments now stay permanently tied to whoever wrote them — the front at post time, the signposted alters, or System if neither. Previously, when the record had no saved author it fell back to *current* fronters, so a post made by Kane would visually re-author itself to whoever was fronting when you scrolled past it later. The fallback is removed everywhere (BulletinCard, TaskBulletinCard, the standalone BulletinPage, and the comment thread).",
      },
      {
        type: "fix",
        text: "Light mode looking dark when the phone was in dark mode (and vice-versa) was actually Android Chrome's force-dark feature inverting the page, not our theme logic. We now set `color-scheme: only light` / `only dark` explicitly on the root element, which opts out of the OS-level inversion entirely. Light is light, dark is dark, regardless of the phone setting. The Sonner toast component also now uses our ThemeContext (was importing next-themes which wasn't wired up).",
      },
      {
        type: "improve",
        text: "Sidebar drawer header now has the app icon on the left of \"Navigation\" — tapping the logo/title closes the drawer and goes back to the Dashboard, so you don't need to hunt for the Dashboard row.",
      },
      {
        type: "improve",
        text: "Settings page now shows the build version + an \"alpha\" chip in the top right. The version (currently 0.5.1) bumps with every changelog entry so testers can reference the exact build when reporting issues.",
      },
      {
        type: "fix",
        text: "Reminders that only had \"Browser push\" as the delivery channel could go silent when push wasn't actually enabled on the device. Two changes: (1) saving a push-only reminder while push is off now auto-adds the in-app banner channel, and (2) every fired reminder is now also recorded as an in-app delivery, so the toast/inbox always surfaces it even if push silently fails.",
      },
      {
        type: "improve",
        text: "Quick Actions hold-menu (long-press Quick Check-In) now stays open when you scroll through it — previously every pointerdown anywhere on the page closed it, even when that pointerdown was the start of a scroll inside the menu. Outside-tap detection is now a real tap test (pointerdown → pointerup at roughly the same coordinates), so a scroll gesture is ignored. The long-press that opens the menu also cancels if your finger moves more than ~12px during the hold, so an accidental scroll during the press no longer triggers the menu.",
      },
      {
        type: "improve",
        text: "Brought back the System (follow OS) theme mode as a third state in the cycle (Dark → Light → System → Dark). When set to System the app now correctly mirrors `prefers-color-scheme` and updates live if the OS flips. The earlier light/dark mismatch bug was about how the saved mode was being read — that path is rewritten so 'system' really tracks the OS now, while 'light' and 'dark' still ignore the OS entirely.",
      },
      {
        type: "fix",
        text: "Front session sweep now runs proactively on app load, not just when the Set Fronters modal opens. Users who never open that modal would otherwise sit with stuck state forever — duplicates per alter, multiple is_primary rows, or ghost-active sessions (is_active flipped to false but end_time left null). The same three reconciliations the modal already does (per-alter dedupe, multi-primary demotion, ghost-active end_time fill) now run once per page load with a 1.5s delay.",
      },
      {
        type: "improve",
        text: "Reminders settings now has a \"Test push notification\" button. It runs through the full push pipeline — service worker support, PushManager support, VAPID key present, browser permission granted, service worker registration, active subscription, and a real call to /api/push/send — and surfaces the specific failing check inline. If everything passes it sends an actual test notification. Saves the \"I enabled push but never get notifications\" guessing game.",
      },
      {
        type: "fix",
        text: "Bulletin posts, bulletin comments, and quick tasks were sometimes attributed to \"System\" with no avatar even though someone was clearly fronting — this happened when the parent query was still hydrating (e.g. a post made right after page load) and the in-memory `frontingAlterIds` was momentarily empty. All three paths now do a defensive live-fetch of active fronting sessions before falling back to System, so authorship reflects who's actually fronting.",
      },
      {
        type: "fix",
        text: "Dashboard's \"primary fronter\" detection now picks the session marked `is_primary`, not just the first row sorted by start-time. With co-fronters joining/leaving, the most-recent row was sometimes a co-fronter rather than the actual primary, which leaked through into downstream consumers.",
      },
      {
        type: "fix",
        text: "Editing a fronting session via the Timeline popover used to silently fail — there was no error toast on save, so if the backend rejected the update the modal stayed open with no feedback. Errors now surface as a toast, and a successful save shows \"Session ended\" / \"Session saved\". Added an \"End session now\" one-tap button on the popover itself so sessions stuck without an end time can be closed without going into the full Edit flow.",
      },
      {
        type: "fix",
        text: "Sweep \"ghost active\" fronting sessions on Set Fronters open and on clear-via-Unsure. These were rows where `is_active` had been flipped to false but `end_time` was still null — they appeared as Active in the Timeline popover but couldn't be ended via the Set Fronters modal because the modal's query only sees `is_active: true`. The sweep sets `end_time = now` for any such orphan so they stop displaying as Active, and the Timeline popover now also shows \"— (no end time)\" instead of \"Active\" for rows that are no longer is_active.",
      },
      {
        type: "fix",
        text: "Set Fronters modal no longer shows the previously-fronting alter as still selected after the front has been cleared. The modal's open-time refresh refetches active sessions, but if there were none, it used to leave whatever was already in state — so the last primary kept appearing as selected. Now it explicitly clears the in-modal primary / co-fronter selection when no active sessions exist.",
      },
      {
        type: "improve",
        text: "Smaller gap between the header and the page content (mobile header shrunk back to h-14, Dashboard top padding removed). The Tour button on the Dashboard no longer trails a sparkle emoji.",
      },
      {
        type: "fix",
        text: "Made the Dashboard's \"notification history\" button visually distinct from the global Reminders bell — it now uses an Inbox icon instead of a bell, so the two buttons at the top of the screen are easier to tell apart.",
      },
      {
        type: "fix",
        text: "Notification History modal: \"Clear all\" no longer overlaps the dialog's own close (X) button — the header reserves padding on the right so the two controls don't collide.",
      },
      {
        type: "improve",
        text: "Header wave block tuned: the wash is now visible enough to clearly read as a sky / water boundary instead of a near-invisible tint (fill opacity ~2× higher, edge stroke noticeably darker). Wave extends a bit lower in the header so its trough sits just under the centre of the title rather than slicing through it. Restored a thin bottom border on the header to match the divider style used on the bottom tab bar.",
      },
      {
        type: "improve",
        text: "Header redesign, take two. The top bar now has a faint primary-tinted wash on its top half with a wavy bottom edge that scrolls very slowly sideways — calm-waves motion, behind the title and icons so the wave line passes through the middle of them. The \"Oceans Symphony\" title is centered. New default heading font: DM Serif Display (similar high-contrast serif to Playfair, but distinct so the app doesn't look like every other Base44 template). Playfair is still selectable in Appearance → Heading Font for users who prefer it. The animation respects `prefers-reduced-motion` and pauses for users who've asked for less motion.",
      },
      {
        type: "improve",
        text: "Sweep through the codebase to honour user-configured terminology. Reminders (warnings, scope labels, instance cards), the activity log/plan modal (\"Who was fronting?\"), session popovers (\"Primary fronter\", \"Triggered switch\"), the alter card title tooltip and demote toast, the Set Fronters modal, the data backup category list, the report builder/preview section labels, the noteworthy thresholds page, the Privacy page (Simply Plural + Friends sections), the dashboard fronters panel, and the sidebar's history link — all now respect your custom words for system, alter, fronting, fronter, switch, etc.",
      },
      {
        type: "feature",
        text: "To-Do List ↔ Activity Tracker integration. (1) To-do categories now use your real activity categories instead of a hardcoded Work/Health/Personal list — same picker, same colours, same analytics. (2) Tasks can be marked **urgent** or **pinned to dashboard**; both surface in the Pinned strip at the top of the Dashboard and Home page, with urgent ones styled like critical plans. (3) Tasks have a new **Scheduled** datetime field, separate from the Due date — Due is a deadline (\"must be done by\"), Scheduled is a deliberate plan (\"I'll do this at\"). (4) Tasks with a Scheduled time or a Due date appear directly on the Activity Tracker week/month/year grid as pills (amber for urgent, indigo otherwise) — tapping one opens the to-do. (5) The To-Do nav button (sidebar + dashboard quick-nav) shows an amber count badge for tasks that are urgent OR have a due date / scheduled time within the next 72 hours. (6) Priority is now a chip group instead of a native dropdown so the selected state is readable on every theme.",
      },
      {
        type: "improve",
        text: "Moved the alter count display (\"46 active alters · 71 archived\") from the top of the Home page into Settings → Profile. It's hidden by default behind a \"View alter count\" button — tap to reveal, tap \"hide\" to put it away again. Each visit starts hidden.",
      },
      {
        type: "feature",
        text: "Plan Activity now integrates with the To-Do list. (1) Double-tapping a time range that's in the future on the Activity Tracker week view now opens the Plan modal directly, so you get the planning fields (title, location, critical, to-do link) instead of the leaner log-a-past-activity form. (2) The Plan modal has a new \"Link to a to-do\" picker — pick any open to-do to schedule it for that time; the task's due date syncs automatically. (3) All three plan options — title, activity category, linked to-do — are now independently optional: pick any one (or combine them). (4) The Notes field is relabeled \"Description / notes\" in plan mode and has a richer placeholder, since plans often need more context than past-activity logs.",
      },
      {
        type: "improve",
        text: "Privacy & Data Notice now explicitly calls out Friends mode: by default nothing leaves this device, and Friends mode is the only feature that transmits anything off-device — it's opt-in, off until you set it up, and only ever sends your system name, display name, and your current front status at the privacy level you choose (full / count only / hidden, with per-friend overrides). Updated wherever the notice appears: Settings, first-run setup, intro tour, and feature tour.",
      },
      {
        type: "fix",
        text: "Pinned tasks on the Dashboard / Home Pinned strip now render as proper task cards (with checkbox, title, etc.) instead of raw bulletins showing the literal `[task:UUID]` prefix in the content. The Pinned strip was discriminating on `bulletin_type` but tasks are identified by a content prefix.",
      },
      {
        type: "improve",
        text: "Privacy & Data Notice clarified everywhere it appears (Settings, first-run setup, intro tour, feature tour). Now spells out that local mode is private by design — every record stays on this device only, with nothing uploaded, synced, or sent to any server — and that password encryption is an additional layer of security on top, not the only thing keeping data private.",
      },
      {
        type: "fix",
        text: "Fix crash when picking an activity time range. Double-tapping to start adding an activity and then tapping an end cell was kicking the time-range modal into an infinite re-render loop, which then crashed the app. The modal now updates state via useEffect instead of mid-render, so the time pickers settle on the values you picked and the modal opens normally.",
      },
      {
        type: "fix",
        text: "Critical / urgent planned activities now surface on the Home page too, not just the Dashboard. Matches the new behaviour of the Pinned bulletin strip — both pinned posts and urgent plans appear at the top of both surfaces when their lead-step window opens.",
      },
      {
        type: "fix",
        text: "Bulletin \"Pin to top of dashboard\" now actually appears at the top of the dashboard. The Pinned section was only mounted on the Home page, so pinning from the action menu set the flag but the post never surfaced anywhere visible. The Pinned strip now renders on both the Dashboard (just above Current Symptoms) and the Home page.",
      },
      {
        type: "fix",
        text: "Activity Tracker week view: a single tap on a cell no longer opens the details sheet — you need to double-tap, like before. Single tap was firing the sheet by accident while scrolling or picking a time slot for a new entry.",
      },
      {
        type: "improve",
        text: "Triple-tap privacy gesture is now tighter — three taps within 500ms (was 700ms) to open the grocery-list cover, so it doesn't fire accidentally during normal interaction.",
      },
      {
        type: "improve",
        text: "Bulletin board: tapping the \"You were mentioned\" banner now jumps to (and highlights) the bulletin where you were mentioned, the same way clicking on a notification does. The X still just dismisses without navigating.",
      },
      {
        type: "feature",
        text: "Grocery list with privacy-cover mode. Tap the 🛒 icon in the dashboard header (or set up Grocery list / Add to grocery list as quick actions) to open a full-screen grocery list that covers the entire app, including the bottom tab bar — so a glance at the screen reveals nothing about the system. **Triple-tap anywhere** to open the cover instantly when you need to hide the screen fast. Items persist across sessions; tap to check off, swipe-friendly trash icons to remove, one-tap clear of checked items.",
      },
      {
        type: "improve",
        text: "Bulletin board: the Comments button now shows a count badge of how many comments a post has, so you can see active threads at a glance without expanding each one.",
      },
      {
        type: "improve",
        text: "Activity Tracker week view: tapping an activity cell now opens the details sheet directly, instead of expanding the cell in place. Long notes (like dream journals on a Sleep entry) used to push the rest of the day's column off-screen.",
      },
      {
        type: "feature",
        text: "Preview Mode rewritten as a tour of the alter profile editor's capabilities, with the rest of the app fully populated. Six demo alters — Welcome, Atlas, Mira, Echo, Iris, Halo — each show off a different bio mode (Plain / Simple / Blocks / Raw HTML) plus the Custom Fields tab and the Mini Toolbar. Every alter ships its own theme preset so the whole app's look swaps as you change primary fronter. Groups are organised hierarchically (Index → By Role / By Gender / By Age → leaf groups). Every entity table is filled — bulletins, threaded comments, polls, tasks, sleep, locations, inner world rooms, alter messages, alter notes, diary cards, support journals, mention logs.",
      },
      {
        type: "fix",
        text: "Bulletin reactions: tapping a reaction's count now opens a popover listing who reacted (with avatars + names), instead of removing the current alter's reaction. The popover has a small \"Add yours / Remove yours\" button if you do want to toggle.",
      },
      {
        type: "fix",
        text: "Friends \"Notify on change\" now fires for every fronting change, not just saves through the Set Fronters modal. Quick-action gestures (long-press, swipe, hold-menu) used to mutate the local front without pushing the new state to the Friends server, so opted-in friends were never notified. Front-status now syncs from a shared listener that runs on any path.",
      },
      {
        type: "hotfix",
        text: "Hotfix: Try Preview button silently failing — the preview tapestry referenced two alters (Thorne, Scout) that were removed in the recent profile-diversity pass, so build() threw and Preview Mode never started.",
      },
      {
        type: "fix",
        text: "Retroactive Quick Check-In: the activity AND the diary card are now stamped at the back-dated time you set, instead of being filed under today. Emotions, symptoms, and the journal note already used the back-dated time correctly; this catches the last two records that were leaking the wall clock.",
      },
      {
        type: "improve",
        text: "Bulletin posts now render basic HTML formatting (bold, italic, underline, lists, links, line breaks) and resolve term placeholders like {alter} / {alters}. Previously the raw tags showed up as text in the post body.",
      },
      {
        type: "fix",
        text: "Dashboard status-note buttons (Emotions / Symptoms / Triggered) are now icon-only with tooltips, so they no longer wrap labels mid-word on narrow screens.",
      },
      {
        type: "improve",
        text: "Preview Mode (Sample Tapestry) now ships with the full preset symptom catalogue — mood, energy, anxiety, depression, switches, habits — so the Quick Check-In sheet looks the way it does for a real user with defaults seeded. Also refreshed the alter line-up: trimmed redundant one-liner profiles and added four new richly-styled templates (recipe card, typewritten letter, daily planner, museum exhibit label).",
      },
      {
        type: "feature",
        text: "Long-pressing the Oceans Symphony icon on your home screen now shows quick-action shortcuts: Quick Check-In, Set Fronters, Journals, and Tasks. Tapping a shortcut launches straight into that flow. (Android home-screen icon menu — works on installed PWAs.)",
      },
      {
        type: "improve",
        text: "Set Fronters modal now shows a hint about swipe gestures (swipe right to toggle, swipe left to set primary) so the gesture controls are discoverable.",
      },
      {
        type: "fix",
        text: "Setting an alter as primary fronter (long-press on the Alters page, dashboard hold-menu, or the Set Fronters modal) now reliably promotes the right alter. Previously, stale duplicate active sessions or a mid-flight cache could result in the wrong alter showing as primary, or a 'ghost' alter appearing in the front. Every primary-toggle path now refetches fresh sessions, demotes every existing primary (not just the first), and the dashboard chip uses the actual is_primary flag instead of array position.",
      },
      {
        type: "feature",
        text: "Activity Tracker now has Month and Year views in addition to the existing Week view. Month view is a calendar grid (one cell per day) with a heatmap tint and dots for each activity; Year view is a 3x4 grid of mini-month calendars. Tap a day to drill into the day view, or a month header in Year view to jump into Month view.",
      },
      {
        type: "feature",
        text: "Activity Tracker has a new + Plan Activity button beside the Logged/Planned tabs. It opens a planning modal with date/time pickers so you can schedule any future activity without scrolling to its slot.",
      },
      {
        type: "improve",
        text: "Activity Tracker Display sliders (Row height, Col width) now move in 1px increments instead of 5px steps and have − / + nudge buttons on either side for precise tuning.",
      },
      {
        type: "improve",
        text: "Set Weekly Goal modal now uses the same nested category pills as the quick check-in's activity selector instead of a plain dropdown.",
      },
      {
        type: "improve",
        text: "Activity Tracker now defaults its column width to fit all 7 days within the screen, so you don't have to scroll horizontally on first open. You can still drag the Col width slider in Display settings to make columns wider.",
      },
      {
        type: "fix",
        text: "Custom Colors swatches in Appearance settings now update immediately when you switch built-in presets — they were previously stuck showing the colors of the previously selected preset.",
      },
      {
        type: "improve",
        text: "Appearance settings layout: Font Family and Heading Font are now side-by-side, the Theme Mode (light/dark/system) toggle moved below them, the Heading Font dropdown matches the Font Family one (searchable, categorised), and the heading-font list now includes every font available for the body text.",
      },
      {
        type: "improve",
        text: "Backup & Export simplified — Copy to Clipboard, View as Text, and paste-based imports are gone now that file download/import works reliably. The \"backup is large\" warning banner has also been removed; the Recompress Images button is still available if you want to shrink backup size.",
      },
      {
        type: "fix",
        text: "Modals (like Set Fronters) now stay centered above the on-screen keyboard. Previously the keyboard would cover the search field and results — now the dialog automatically lifts above it.",
      },
      {
        type: "improve",
        text: "Terminology preview (in Settings and onboarding) now shows one line per term with all of its forms together (e.g. \"front · fronts · fronting · fronter\") instead of splitting into separate Singular/Plural/Other rows.",
      },
      {
        type: "fix",
        text: "Custom fields on alter pages now preserve line breaks when displayed. Multi-line entries like bulleted lists no longer collapse into a single paragraph after saving.",
      },
    ],
  },
  {
    date: "May 8, 2026",
    changes: [
      {
        type: "improve",
        text: "Friends page now shows a privacy disclaimer explaining exactly what does and doesn't leave your device — full disclaimer on the no-profile setup screen, collapsible \"What gets shared with the cloud relay?\" panel once you have a profile.",
      },
      {
        type: "feature",
        text: "Edit Friends Profile modal now has a Delete profile button. Tap once to arm, tap again to confirm — your profile is removed from the relay, you're removed from every friend's list, and your local identity is wiped, returning the Friends page to the Set Up Profile state.",
      },
      {
        type: "fix",
        text: "Timeline horizontal scroll works again — when pinch-to-zoom was added it inadvertently locked the timeline to vertical-only scrolling. Both directions scroll now, and pinch-to-zoom still works.",
      },
      {
        type: "feature",
        text: "Edit Session modal now has a Delete session button at the bottom (tap once to arm, tap again to confirm). Removes the session entirely instead of leaving it on the timeline.",
      },
      {
        type: "improve",
        text: "Timeline default zoom is less zoomed-in — most of a day now fits on a single phone screen without scrolling. Pinch-to-zoom still works, and your saved zoom level is preserved if you've already set one.",
      },
      {
        type: "fix",
        text: "Timeline: alter and symptom bars no longer extend the entire day when a session was marked closed but had a missing end time. The renderer now treats those records as zero-length, and a one-shot startup repair backfills the missing end time on existing data so the timeline reads correctly going forward.",
      },
      {
        type: "improve",
        text: "Preview Mode is now a single, more fleshed-out example: The Tapestry. The two earlier examples (The Hearth, Inner Compass) have been retired. Atlas (the host) gets the constellation profile that was previously Self's, and the example now ships with more journals, activities, status notes, and check-ins — across more voices in the system.",
      },
      {
        type: "feature",
        text: "Activity Tracker now has a Planned tab. Schedule activities for the future (today / this week / this month / this year / all upcoming) — pick a future date in the compose modal and the activity is filed under Planned. Filter chips switch between horizons; an empty state appears when nothing's planned for the selected window.",
      },
      {
        type: "feature",
        text: "Upcoming plans can surface in lots of places — and you choose which. Settings → Appearance → Upcoming plans visibility is a multi-toggle: top of Home, bottom of Home, Currently-fronting alter panel (the inline panel that opens when you tap a fronting chip — defaults to ON, low-clutter and contextual), top of Bulletin Board, soft in-app banner near reminder window. The Activity Tracker's Planned tab is always on. Designed to help with dissociative amnesia: redundant surfaces so an alter with no recall still finds the plan when they touch a familiar part of the app.",
      },
      {
        type: "feature",
        text: "Long-press any bulletin or task on the Bulletin Board to open an action menu — Pin to top of dashboard (surfaces it on the Home page above the alters grid), Pin on board (the original board-pin), and Delete. The dashboard pin is independent of the board pin, so the same item can sit at the top of both surfaces.",
      },
      {
        type: "feature",
        text: "System History events can now be hidden — useful when an import (e.g. Simply Plural with merges) creates a flood of fusion / split events that clutter the timeline. Tap the eye-off icon on any event to hide it; a \"Show N hidden\" chip appears at the right of the filter row to bring them back. Hidden events also drop out of the Lineage tab on alter profiles.",
      },
      {
        type: "fix",
        text: "Pinned bulletin tasks now show a filled pin icon, matching pinned bulletin posts.",
      },
      {
        type: "fix",
        text: "The Home page heading was hardcoded to \"Your System\" — it now respects your custom term, so it reads \"Your inner family\", \"Your collective\", \"Your committee\", etc. when you've customised it.",
      },
      {
        type: "fix",
        text: "Dashboard nav grid no longer blocks page scrolling when you swipe over the tiles outside of edit mode. The Edit button next to the search bar is also a clean pencil icon now — no border, no label.",
      },
      {
        type: "improve",
        text: "In the alters grid view, swiping left on an alter who isn't fronting now starts a fronting session and sets them as primary in one go. Previously, swipe-left only worked if they were already fronting.",
      },
      {
        type: "improve",
        text: "Preview Mode now ships three new example systems: The Hearth (a small DID system with five alters), The Tapestry (a large polyfragmented DID system with 24 alters across hosts, protectors, caretakers, littles, teens, introjects, gatekeeper, persecutors, fragments, and dormants), and Inner Compass (a singlet using IFS — one Self surrounded by Manager, Firefighter, and Exile parts). Each preview also brings its own theme, font, and terminology so you can feel the app in three very different shapes. Several alters in each preview carry their own theme preset that takes over the entire app — colors, font, AND vocabulary — when they're the primary fronter. Swipe an alter's avatar to set them primary and watch the look-and-feel switch. Selected preview alters also have hand-styled profile pages — kid-coded with stickers, stark and edgy, ornate with quotes, monospace and clinical — to show what the profile editor's HTML bio + per-alter background colours can do.",
      },
      {
        type: "improve",
        text: "Pinch-to-zoom on the timeline: pinch with two fingers anywhere in a day's timeline to expand or compress the row height. Replaces the Zoom button + slider, which has been removed.",
      },
      {
        type: "fix",
        text: "Long-press popups on the timeline (the retroactive entry picker and the session-split menu) no longer fire when you're scrolling. They now cancel as soon as your finger moves more than a few pixels, so they only appear on a real press-and-hold in one spot.",
      },
      {
        type: "improve",
        text: "New gesture controls in the alters grid view: tap an avatar to open their profile, swipe right to add or remove them from front, and swipe left to promote or demote primary fronter (only when they're already fronting). The grid-view toggle and anonymize-mode toggle have moved out of the top toolbar and into the right side of the Alters section header — closer to where you'd actually use them.",
      },
      {
        type: "fix",
        text: "Reverted a recent timeline change that broke vertical scrolling, drag-to-resize row height, and the horizontal hour gridlines. The timeline is back to its previous, working layout.",
      },
      {
        type: "feature",
        text: "Added Preview Mode under Settings → Preview Mode. Pick one of three example systems (with their own terminology) and the entire app temporarily fills with curated demo data so you can explore how features feel when populated. Your real data is hidden but never touched — anything you change while previewing disappears the moment you exit. A persistent banner at the top of the screen makes it impossible to confuse demo and real data, and the tour now ends with a pointer to it for anyone feeling lost.",
      },
      {
        type: "improve",
        text: "Removed the unused PluralKit sync integration. PluralKit's API security model isn't a great fit for sensitive alter data, and the feature wasn't reachable from the app anyway. Simply Plural import (read-only) remains available.",
      },
      {
        type: "improve",
        text: "Privacy & Data Notice now clearly explains that data is stored unencrypted by default, and that enabling password encryption provides on-device encryption at rest (not end-to-end).",
      },
      {
        type: "improve",
        text: "Onboarding tour now mentions that the app is in active development and bugs may be encountered, and the Privacy & Data slide reflects the updated encryption explanation.",
      },
      {
        type: "fix",
        text: "Terminology settings previews now use the same pluralization, gerund, and agent-noun rules as the rest of the app — e.g. headmates, influencing, fronters — instead of naive string concatenation.",
      },
      {
        type: "feature",
        text: "Heading font is now customisable in Accessibility settings. Choose from 10 options — serif, sans-serif, handwriting, and display styles — to change the font used for page titles and the app name.",
      },
      {
        type: "fix",
        text: "Custom color swatches in Appearance now always reflect the colours actually rendered on screen (read from live CSS variables) instead of potentially stale preset data.",
      },
      {
        type: "improve",
        text: "The Privacy & Data Notice in Settings is now its own collapsible section at the top of the page, making it easy to find and dismiss.",
      },
      {
        type: "improve",
        text: "Backup downloads are now plain .json files instead of compressed binary — easier to inspect, store, and share.",
      },
      {
        type: "improve",
        text: "Timeline zoom is now controlled by a two-finger pinch gesture instead of a slider button — pinch in or out on the timeline to adjust row height.",
      },
      {
        type: "improve",
        text: "Alters list/grid view toggle and column count selector are now separate controls positioned just above the alters list, making them easier to find and use.",
      },
      {
        type: "improve",
        text: "Alters page: the currently fronting display now uses the same chip-grid style as the dashboard (with session notes, emotion/symptom panel, and hold-menu). Alters grid: swipe right to toggle front, swipe left to toggle primary, tap to open profile.",
      },
      {
        type: "improve",
        text: "The dashboard edit button is now a minimal icon with no border. Quick Actions settings moved to the top of the Tracking & Analytics section.",
      },
      {
        type: "fix",
        text: "The swipe-back arrow indicator no longer gets stuck on screen after a cancelled touch gesture (e.g. when iOS interrupts a swipe). Pinned bulletins now show a single solid pin icon instead of two pins.",
      },
    ],
  },
  {
    date: "May 7, 2026",
    changes: [
      {
        type: "fix",
        text: "Notification bell badge now only lights up when there are unread notifications for currently-fronting alters — it no longer stays lit after all notifications have been seen. Notification History also has a \"Clear all\" button to delete the full history.",
      },
      {
        type: "improve",
        text: "Friends front-change banners now appear live during your session (every 60 s) rather than only on the next app open. No push subscription required — changes show as an in-app toast whenever a friend's front updates.",
      },
      {
        type: "fix",
        text: "Custom front terms that need consonant doubling (e.g. \"control\" → \"controlling\", \"controller\") now produce correct English spelling. Previously all terms just appended -ing/-er without doubling.",
      },
      {
        type: "fix",
        text: "System History page now uses your custom system term throughout — page title, \"system birth\" marker, birth date label, and empty-state description all reflect your configured terminology.",
      },
      {
        type: "fix",
        text: "Record System Event modal now uses your configured alter term in event type descriptions (e.g. \"Two or more [alters] merge...\") and the dialog title uses your system term.",
      },
      {
        type: "improve",
        text: "Dashboard grid now supports drag-and-drop rearranging. Tap the pencil icon to enter edit mode, drag tiles to reorder, tap × to remove a tile, then tap Done to save. The layout and remove buttons are preserved across sessions.",
      },
      {
        type: "feature",
        text: "Per-friend alter visibility: expand any friend card and tap \"Visibility\" to control exactly which alters they can see, or override the privacy level (names / count only / hidden) for that friend specifically. Alters already hidden from all friends are shown as non-toggleable.",
      },
      {
        type: "fix",
        text: "Friends list now auto-refreshes every 30 seconds without needing to manually tap the refresh button. It also loads fresh data immediately whenever you open the Friends page.",
      },
      {
        type: "fix",
        text: "Co-fronter terminology was incorrectly derived from the alter term (showing \"co-alter\") instead of the fronter term. It now correctly shows \"co-fronter\" by default and respects custom front terms.",
      },
      {
        type: "fix",
        text: "Quick Action symptom logs are now tied to currently-fronting alters (matching what happens when you log via Quick Check-In), and the guide's \"notes from other parts\" now uses your configured alter term.",
      },
      {
        type: "improve",
        text: "Tapping a currently-fronting alter on the dashboard now opens their full profile page, consistent with tapping them in the alter directory.",
      },
      {
        type: "improve",
        text: "Group breadcrumb: each ancestor segment is now a tappable link that jumps back to that level — no more tapping Back repeatedly. The path also shows all levels instead of collapsing early, and the Members button is now icon-only to give the breadcrumb more room.",
      },
      {
        type: "fix",
        text: "Reminders scheduler: widened the firing window from 60 s to 90 s so reminders are never silently dropped when the scheduler runs slightly late. Also, push-only reminders now fall back to an in-app banner if browser push isn't subscribed yet, rather than disappearing silently.",
      },
      {
        type: "improve",
        text: "Quick Nav grid toggle on the home screen now cycles through list and 2–5 column grid layouts on each tap, matching the alter directory toggle.",
      },
      {
        type: "improve",
        text: "Daily task review: tapping a completed task now shows the time it was logged (e.g. \"Completed at 2:35 PM\") instead of the date, which was redundant since the date is already on the column header.",
      },
      {
        type: "fix",
        text: "Friends: \"Notify on change\" push notifications now work correctly. Fixed a bug where the notification preference wasn't visible to the friend's account when they updated their front. Also re-syncs your push subscription to the server automatically when you open the Friends page.",
      },
      {
        type: "feature",
        text: "Alter directory: view toggle now cycles through list → 2 → 3 → 4 → 5 columns → list on each tap, replacing the separate column-count button.",
      },
      {
        type: "feature",
        text: "Alter directory: new screenshot/anonymize toggle (camera icon) cycles through off → blur names → blur names & avatars. Useful for taking screenshots without revealing identities.",
      },
      {
        type: "improve",
        text: "Settings reorganized: \"System\" section renamed to \"Profile\"; Analytics grouping moved into \"Tracking & Analytics\" (was a separate section); Archived Alters list now scrollable when long.",
      },
      {
        type: "fix",
        text: "Archived Alters header now uses your custom terminology instead of the hardcoded word \"Members\".",
      },
      {
        type: "fix",
        text: "Reminder delivery channels are now respected: reminders set to \"Browser push\" only no longer incorrectly show an in-app banner. The push channel only fires when the reminder has it selected.",
      },
      {
        type: "feature",
        text: "Alter directory now has a \"hide grouped\" toggle (folder-minus icon in the toolbar). When active, alters that already appear in a group are hidden from the flat list below, keeping the directory uncluttered.",
      },
      {
        type: "fix",
        text: "Friends: front status now syncs to the server when you open the Friends page, so friends who were already fronting before setting up Friends will show correctly — not stuck on \"No one fronting\".",
      },
      {
        type: "feature",
        text: "Theme presets now save and restore your terminology. When you save a custom preset, your current system/alter/switch/front terms are captured with it. Applying the preset restores all four terms automatically — including when a preset is applied via a fronter-linked theme.",
      },
      {
        type: "feature",
        text: "Friends & Front Sharing — exchange friend codes with trusted people to share who's fronting in real time. Friends see your front status using your own terminology. Control privacy per-alter (hide individual alters from friends) and system-wide (names, count only, or fully hidden). Opt in to push notifications when a friend's front changes. Accessible from the new Friends page in navigation, sidebar, and dashboard grid.",
      },
      {
        type: "fix",
        text: "Alter options tab — 'Delete member' and the archived description now use your chosen terminology.",
      },
    ],
  },
  {
    date: "May 8, 2026",
    changes: [
      {
        type: "fix",
        text: "Polls page — 'Select an alter' labels and toast messages now use your chosen terminology.",
      },
      {
        type: "fix",
        text: "New Task modal and mention textarea — 'use @ to mention an alter' placeholder now uses your chosen terminology.",
      },
      {
        type: "fix",
        text: "Terminology audit — 23 hardcoded 'alter', 'system', 'front', 'fronting', 'fronter', and 'switch' strings replaced with user-chosen terms across 20 components: Switch Journal modal, Journal editor, Emotion check-in, Set Front modal, Archived alters settings, System map, Timeline session popups, Activity details, Relationship modal, Bulletin comments, Quick Actions config, Group member modals, and more.",
      },
      {
        type: "feature",
        text: "Native push notifications — reminders now deliver as real Android/iOS notifications via Web Push, appearing in your notification tray even when the app is in the background. Enable in Settings → Reminders. Requires VAPID keys set up in your Vercel project (see README).",
      },
      {
        type: "improve",
        text: "Check-In Log day total now aggregates all of the day's data — status notes, diary card values (joy, emotional misery, physical misery, skills, urges, meds), and all standalone entries. Wellness scores are averaged across multiple diary cards; urge values show the peak. The entry count in the total header reflects every tracked item for the day, not just formal check-ins.",
      },
      {
        type: "fix",
        text: "Reminder editor — 'Set who's fronting' and 'View system map' action labels now use your chosen terminology. Auto-resolve 'front updated' option also uses your term. Preset 'Checking in on the system' reminder is now created with your term for front in the button label.",
      },
      {
        type: "improve",
        text: "Alters grid view now has a 3/4 column toggle — tap the number button in the toolbar while in grid mode to switch between 3 and 4 columns. Your preference is saved.",
      },
      {
        type: "improve",
        text: "Onboarding guide flow — after completing setup (first run or after Delete All Data), the Guide now automatically opens so new users get an overview of Symphony. At the end of the guide, a tip points to the Tour ✨ button for a hands-on interactive walkthrough.",
      },
      {
        type: "fix",
        text: "Delete All Local Data now navigates to the home screen after onboarding completes, so the guide auto-opens correctly on the dashboard instead of leaving the user on the Settings page.",
      },
      {
        type: "hotfix",
        text: "Hotfix: removed inaccurate 'Settings → Feature Tour' note from terminology setup screen.",
      },
      {
        type: "fix",
        text: "Reminder toast 'Update front' button now reliably opens the Set Front modal. The previous approach created a fresh modal component on each tap which could fail to open; it now uses the same stable always-rendered pattern as the Reminders inbox.",
      },
      {
        type: "fix",
        text: "Therapy report templates — the old 'save as template' checkbox was tied to generating a report and didn't work on its own. Templates section is now always visible at the top of the report builder with a name field and a standalone Save button. Tap Save to save at any time without generating a report.",
      },
      {
        type: "fix",
        text: "Term pluralization — words ending in 'ch' or 'sh' now correctly pluralize with 'es' (e.g. 'switch' → 'switches', not 'switchs').",
      },
      {
        type: "improve",
        text: "Daily task review grid now shows the day of week (Mon, Tue, etc.) above each date column so you can see exactly which day a task was completed. Tap any completed ✓ cell to see the full completion date in a banner. Hold a cell for 2 seconds (with a fill animation) to toggle it complete/incomplete — prevents accidental record changes.",
      },
      {
        type: "improve",
        text: "Reminder inbox cards now show a default action button based on reminder category — Check In reminders show a 'Check In' button, Grounding reminders show 'Open Grounding' — even if no inline actions were explicitly configured.",
      },
    ],
  },
  {
    date: "May 7, 2026",
    changes: [
      {
        type: "fix",
        text: "Therapy report PDF save on Android — on devices where the Web Share API supports file sharing (Android Chrome, modern iOS), the Save button now opens the native share sheet instead of using a blob URL anchor click. Blob URL downloads are unreliable in standalone PWA mode and caused about:blank navigation; the share sheet lets you save to Files, Google Drive, send to apps, etc.",
      },
      {
        type: "fix",
        text: "Therapy report text export — journal entries, bulletin posts, and alter bios were showing raw HTML and CSS markup instead of readable text. All rich-text fields are now stripped to plain text before being included in the report.",
      },
      {
        type: "feature",
        text: "Therapy report item exclusions — within the Symptoms & Habits, Activities, and Member Profiles sections, expand \"manage exclusions\" to uncheck any individual symptom, habit, activity, or member. Excluded items are left out of that report without affecting anything else in the app. Exclusions are saved when you save a template.",
      },
      {
        type: "feature",
        text: "Therapy report overhaul — every section is now individually toggleable with per-section detail levels. New sections: Locations (GPS/manual), Sleep Log (duration, quality, nightmares), and Skills & Exercises (completed grounding exercises with optional written responses). Fronting history can now include a full session-by-session log. Emotion check-ins can show all entries. Diary cards can show all or noteworthy-only. Bulletins can show titles or full content. Member profiles appendix now shows full bios when requested (previously truncated to 200 characters).",
      },
      {
        type: "fix",
        text: "Therapy report PDF download now works — the PDF was being invalidated before the browser could save it. Download reliably completes on both mobile and desktop.",
      },
      {
        type: "fix",
        text: "Therapy report content cutoff — journal entries, alter bios, and the alter appendix were being clipped at the bottom of page 1. All sections now correctly continue across multiple pages.",
      },
      {
        type: "fix",
        text: "Backup & restore now includes appearance settings — theme, light/dark mode, custom colors, user-saved presets, alter-to-theme links, font family, text size, and other accessibility settings are all preserved in the backup file.",
      },
      {
        type: "feature",
        text: "Therapy report templates are now usable — saved templates appear at the top of the report builder with a Load button that restores all your sections, detail levels, and cover page settings. Templates can also be deleted from there.",
      },
      {
        type: "improve",
        text: "UI size range extended — Text & UI Size now goes from 50% (Tiny) to 150% (XXXL), adding six new size steps below and above the previous 87.5%–125% range.",
      },
      {
        type: "fix",
        text: "Bottom nav labels now center-align when they wrap to two lines (e.g. 'System Meeting' at larger text sizes).",
      },
      {
        type: "fix",
        text: "Guide and Tour buttons on the home screen no longer wrap awkwardly — they now stack vertically when the header is narrow.",
      },
      {
        type: "improve",
        text: "Removed the 'Offline Ready' status badge from the header — PWA offline support still works, it just no longer announces itself.",
      },
      {
        type: "hotfix",
        text: "Hotfix: removed legacy fronting data migration dialog — no longer needed, was showing a stuck 'Migrating data...' spinner for users without legacy data.",
      },
      {
        type: "fix",
        text: "Custom color editor — swatches now seed from the app's currently displayed colors instead of showing gray when no custom colors have been saved. Opening the editor always reflects your active theme.",
      },
      {
        type: "fix",
        text: "Custom color editor — editing colors while in dark mode now correctly updates the dark palette instead of being silently overwritten by the auto-generated dark theme.",
      },
      {
        type: "fix",
        text: "Custom color editor — Text and Text 2nd swatches were missing, making it impossible to change text colors. Both are now shown and editable.",
      },
      {
        type: "fix",
        text: "Tasks page crashed on load due to a variable used before declaration. Navigating to Tasks (including via the feature tour) no longer crashes the app.",
      },
      {
        type: "fix",
        text: "Alter-linked themes now switch correctly when primary fronter is changed via the long-press menu on the dashboard, not only through the Set Front modal.",
      },
      {
        type: "hotfix",
        text: "Hotfix: startup crash caused by missing useTheme() call in AppLayout after previous edit.",
      },
      {
        type: "fix",
        text: "Analytics section grid — descriptions for System Members, Co-fronting, and Patterns & Insights were using hardcoded words instead of your chosen terminology.",
      },
      {
        type: "feature",
        text: "Appearance overhaul — font family moved into Appearance settings with a searchable dropdown of 27+ fonts across 7 categories. Save named theme presets that capture your colors, font, text size, and light/dark mode. Link a preset to any alter so their theme auto-applies the moment they become primary fronter.",
      },
      {
        type: "feature",
        text: "GPS location auto-naming — when you tap GPS in any location log, Symphony checks if the coordinates match a previously named place (within ~150 m) and pre-fills the name. The most recently used name for that spot is always used, so renaming a place only affects future entries.",
      },
      {
        type: "improve",
        text: "Delete All Local Data now returns to first-run onboarding (privacy notice + encryption setup + terminology chooser) instead of just reloading the app.",
      },
      {
        type: "fix",
        text: "First-run onboarding screen (privacy & data notice, local encryption setup) was being skipped entirely — now correctly displays before the app loads on a fresh install.",
      },
      {
        type: "improve",
        text: "Check-In Log now shows all tracked data, not just formal check-ins. Days with standalone symptom updates, activities, locations, or status notes appear as their own entries in the timeline even when no check-in was done. Days with only standalone data now appear in the log at all.",
      },
      {
        type: "improve",
        text: "Bio editor Plain mode toolbar now matches the advanced Blocks toolbar: H1 heading, Nature gradient, inline code, styled boxes (dark/glass/purple/radial), visual effects (float, glow, spin, wave, faded, rotation), font family picker (Aa), and clear formatting.",
      },
      {
        type: "fix",
        text: "BioEditor Simple Mode — clicking static template text no longer opens an edit dialog. Only the dotted-underline span fields are tappable.",
      },
      {
        type: "feature",
        text: "Migration banner — users coming from the old base44 version are now shown a banner with a link to recover their data.",
      },
      {
        type: "improve",
        text: "Simply Plural import — Alters is now an optional checkbox. You can import polls, groups, or front history without touching your existing alters.",
      },
      {
        type: "fix",
        text: "Daily task review — AUTO tasks (Check-in, Journal entry, etc.) were always showing × in the history grid even when completed. Their IDs are now correctly saved so the grid reflects real history.",
      },
      {
        type: "feature",
        text: "Check-In Log improvements — locations logged during a check-in now appear per-entry and in the day total. Status notes and quick-action symptoms (logged outside the modal) also now appear in day totals.",
      },
      {
        type: "improve",
        text: "Activity terminology — 'Category' labels across Activity Tracker, Goals, Reminders, and the feature tour now correctly say 'Activity' or 'Activity Type'.",
      },
      {
        type: "feature",
        text: "Toggle daily task quick action — add any manual daily task to your quick actions to check it off or see its status without opening the Tasks page. Live state, stays open.",
      },
      {
        type: "fix",
        text: "Quick actions reordering — items that shared the same order value were stuck and couldn't be moved past each other. Now always uses index-based swapping.",
      },
      {
        type: "fix",
        text: "Ghost click — tapping the quick check-in hold button was also triggering the date picker in the modal that opened immediately after. Fixed with pointer event prevention.",
      },
      {
        type: "improve",
        text: "Quick check-in hold time reduced from 1.5 s to 0.5 s.",
      },
      {
        type: "fix",
        text: "Quick action symptom log now creates a SymptomSession (making it active on the dashboard) in addition to a SymptomCheckIn, matching what the modal does.",
      },
      {
        type: "hotfix",
        text: "Hotfixes on QuickActionsMenu: dropdown background was transparent; activity action schema mismatch.",
      },
    ],
  },
  {
    date: "May 6, 2026",
    changes: [
      {
        type: "feature",
        text: "Diary quick actions — individual diary fields (Joy, Skills practiced, Rx meds taken, Suicidal urges, etc.) can now each be added as separate quick actions.",
      },
      {
        type: "feature",
        text: "Add to front quick action — new 'Add to front' type adds an alter alongside existing fronters without clearing them. Visually distinguished from 'Set as front' with a green Add badge vs blue Set badge.",
      },
      {
        type: "improve",
        text: "Quick action symptom rows now exactly match the check-in modal UI — checkbox, label, '— 0 1 2 3 4 5' rating buttons with colour-matched styling, and a circular + log button.",
      },
      {
        type: "feature",
        text: "Simply Plural — custom fronts can now be imported as alters, with their front history resolved on import.",
      },
    ],
  },
  {
    date: "May 5, 2026",
    changes: [
      {
        type: "feature",
        text: "Quick Actions system — hold the Quick Check-In button for 0.5 s to pop up a customisable shortcut menu. Add actions for emotions, symptoms, activities, locations, diary fields, fronting, daily tasks, and more. Configure from Settings → Check-In & Tracking.",
      },
      {
        type: "feature",
        text: "Daily Tasks — task templates now support daily / weekly / monthly / yearly frequencies. Templates manager has drag-to-reorder and per-frequency sections.",
      },
      {
        type: "improve",
        text: "Set Front modal — long-press an alter pill to toggle between primary and co-fronting. Selected alters pinned to top of list.",
      },
      {
        type: "improve",
        text: "Front history sort — Alters page now has four sort modes for front history.",
      },
      {
        type: "hotfix",
        text: "Hotfixes on SetFrontModal: duplicate active sessions, duplicate fronter display.",
      },
    ],
  },
  {
    date: "May 4, 2026",
    changes: [
      {
        type: "feature",
        text: "Feature tour overhaul — 65 guided steps across 18 sections with per-element spotlight highlighting, auto-open modals, skip-section navigation, and demo data.",
      },
      {
        type: "feature",
        text: "To-Do List added to navigation configuration options.",
      },
      {
        type: "improve",
        text: "Accessibility fonts — Atkinson Hyperlegible and Nunito added as selectable app fonts.",
      },
      {
        type: "hotfix",
        text: "Hotfixes on Groups controls, tour card focus trap, activity category picker.",
      },
    ],
  },
];
