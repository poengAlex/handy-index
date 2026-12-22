# Handy kit changelog

What changed in `src/components/handy/`, newest first, for the apps that carry
a copy. `npm run kit -- pull` and `status` print every entry the app's copy
has not seen yet, together with its `Consumer action:` lines.

Format, which the CLI reads (`tools/kit/lib/changelog.mjs`):

- One `## <commit> — <summary>` heading per entry. `<commit>` is the brand-ux
  commit, or `unreleased` until someone stamps it. The summary identifies the
  entry, so keep it unique and don't reword it after release. Stamping the
  commit later doesn't announce the entry a second time. Since 2026-10-12 a
  commit is handy-playground's; the ones named before that are commits of the
  old poengAlex/brand-ux repository.
- Any number of `Consumer action:` lines, each an instruction an app's AI can
  carry out on its own. An entry without one is information only.

## unreleased — Pro mode is now Expert mode, and the Expert pill is now Caution

The owner, 2026-12-02: Pro mode is called Expert mode. The mode badge's
`mode="pro"` is now `mode="expert"` (still the default, still purple with
`workspace_premium`), and its word is Expert, which stays English in every
language like Debug. The kit label `proModeTip` is now `expertModeTip` ("An
Expert mode feature. You see it because Expert mode is on in Settings.").
`.text-pro-token` is now `.text-expert-token`. `HInfoCard` items and
`HLabeledSlider` take `mode: "expert"`. So that two things aren't both called
Expert, `HSectionCard`'s Expert pill is now the Caution pill: the prop
`expert` is now `caution`, its class `.h-section-card__caution`, its kit label
`caution` ("Caution"). No old names are kept.

Consumer action: replace every `mode="pro"` / `mode: "pro"` with `mode="expert"` / `mode: "expert"` (HModeBadge, HInfoCard items, HLabeledSlider).
Consumer action: replace `.text-pro-token` with `.text-expert-token`.
Consumer action: if the app translates kit labels, rename `proModeTip` to `expertModeTip` and say Expert mode in every language (the word Expert stays English), and rename the label `expert` to `caution` with a translated "Caution".
Consumer action: replace `HSectionCard`'s `expert` prop with `caution`.
Consumer action: rename the app's own Pro mode to Expert mode: the switch's label, tooltips, help, docs, tests, and the setting itself (with a migration that reads the old saved value once).

## unreleased — A labeled slider can wear the mode badge

`HLabeledSlider` takes `mode` ("pro" or "debug"): the compact `HModeBadge`
shows after the label and its ?. For a slider that is only there because a
mode is on and has no card heading of its own to carry the badge. Without
`mode` a slider is as it was, and one with it is the same height. The vanilla
kit's `<h-labeled-slider>` takes `mode` from 1.16.0.

Consumer action: if a card has a heading only to carry the Pro badge for the one slider in it, give the slider `mode="pro"` and drop the heading.

## unreleased — An info card row can wear the mode badge

`HInfoCard`'s items take `mode` ("pro" or "debug"): the compact `HModeBadge`
shows after that row's label. For a card where only some rows are there
because a mode is on; a card that is Pro as a whole keeps the badge in its
`action` slot. Without `mode` a row is as it was.

Consumer action: if a card marks its heading as Pro while only some of its rows are, give those rows `mode: "pro"` and take the badge off the heading.

## unreleased — Links and pictures no longer drag

The browser let every link and picture be dragged, with its address and a "+"
by the pointer, so a button or a tile with a link looked draggable. The kit
now stops those drags: `installHandyKit` installs `installLinkDragGuard`
(`link-drag.ts`), so an app has nothing to switch on. Anything with
`draggable="true"` still drags, and a drag that begins on a link or a picture
inside it now moves the whole thing (in Chromium and Safari; Firefox has no
`-webkit-user-drag`). Dropping files in is unchanged.

Consumer action: if the app needs a link or a picture to be dragged out, set `draggable="true"` on it. If the app already stops link or picture drags itself (`draggable="false"`, `-webkit-user-drag: none`, a `dragstart` handler for it), drop that.

## unreleased — HMediaTile lifts as one card on hover

The hover lift covered the picture alone, so the name and the caption under
it looked left out, and on dark the hairline switched on and off. Now a card
fades in behind the picture, the name and the caption together (180ms, as
design.md's hover timing says), reaching `--space-xs` past their edges so
nothing moves: the card fill and `--shadow-md` on light, the elevated fill
and a hairline on dark. Two new knobs: the `hovered` prop keeps it lifted
for a host that lays its own buttons over the tile, and
`--h-media-tile-hover-pad` sets how far the card reaches (half the gap, for
a grid tighter than 16px).

Consumer action: if the app lays its own buttons or overlays over an `HMediaTile`, pass `:hovered` while the pointer is anywhere on the tile, so the card doesn't flicker as it crosses them. In a grid with a gap under 16px, set `--h-media-tile-hover-pad` to half the gap, on the grid or on the tiles. If the app styled `.h-media-tile__poster`'s hover shadow or outline itself, drop that.

## unreleased — HList with a title: room under the last row

A ruling of 2026-11-20 (design.md 6.5, v4.26, S on /test/toggle-rows). An
`HList` with a `title` or a `hint` gives its last row 24px under its text
instead of 12px, so the text sits as far from the card's bottom as the
heading does from its top. The row takes the room itself, so its hover tint
still reaches the card's bottom edge and corners. Untitled and separated
lists are unchanged.

Consumer action: look for titled `HList`s whose last row the app pads or margins at the bottom itself, or cards that add bottom padding under a titled list, and drop that, since the kit now adds it.

## unreleased — HFatSlider emits change and pan, like HLabeledSlider

`HFatSlider` now emits `change` (the commit, on release and per keyboard
step) and `pan` (`"start"` / `"end"` around a drag) besides
`update:modelValue`, the same events as `HLabeledSlider`'s single track. A
wrapper that sends to a device (debounce during the drag, commit on release)
can now drive both sliders with the same handlers instead of guessing the
drag from pointer events. Nothing changes for an app that only uses `v-model`.

Consumer action: if the app wraps `HFatSlider` and detects its drag with its own pointerdown/pointerup listeners, listen to `@pan` and `@change` instead, as it does for `HLabeledSlider`.

## unreleased — HList hint: toggle rows in a card with a heading

A ruling of 2026-11-19 (design.md 6.5, v4.24). `HList` takes `hint`, one line
in small grey type under its `title`, 8px under the heading and 8px above the
first row. A titled list is the card: the heading, its line and the rows share
the 24px inset, so the hairlines line up with the text, a row's hover tint
reaches the card's sides, and the last row meets the card's bottom edge. One
or two toggles are better each their own card (`HList separated`), with what a
heading would say in the label and caption; three or more related ones go in
one titled list.

Consumer action: find every `HList` inside a section card or a card of the app's own (`HSectionCard`, an `o-card`, an `HInfoCard`) whose rows are pulled flush with `padding-left: 0` / `padding-right: 0`, and make the list the card instead: move the card's title and one-line hint to `HList`'s `title` and `hint`, drop the outer card and the padding override. If the card holds one or two toggles and nothing else, prefer `HList separated` with one `HToggleRow` per setting, putting the heading's words in the label and the hint in the caption. Leave cards that mix a list with sliders or buttons as they are and note them for the owner.

## unreleased — Skeletons, HMenuItem and menu items at 44px

Two rulings of 2026-11-18 (design.md 6.5 Menu, 6.6 Skeletons), built.

`HSkeleton` is one skeleton shape with the shimmer: `shape="line"` (as tall
as the line of text it stands in for, a bar in its middle), `"block"` (a
height or a `ratio`) or `"circle"`. The fill is the surface's chip fill, and
the shimmer holds still under reduced motion. `HSkeletonRow` is an `HListRow`
with bars (`icon`, `caption`, `labelWidth`, `captionWidth`), as tall as the
row that replaces it: 65px with a caption, 52px without. `HInfoCard` takes
`loading: true` on an item: the label shows, with a shimmering bar for the
value instead of the dash. `HListRow` has a `#caption` slot.

`HMenuItem` is one item of a `q-menu`: 44px, a 20px icon 12px before the
label, a `shortcut` or a chevron (`more`) at the end, `choice` + `selected`
for a check in the icon's place, `danger` in red, `disable` at 50%. The kit's
menu skin now gives a plain `q-item` in any `q-menu` (a select's options too)
the same line: 44px tall, also when `dense`, a 20px avatar icon in the
secondary grey 12px before the label, and the side section in the tertiary
grey. A `q-list` straight in a `q-menu` gets 8px above and below. `HListRow`
in a menu is left at its 52px.

Consumer action: open every `q-menu` in the app and look at its items: they are now 44px tall (a `dense` one was 32px), with 16px on each side and 16px text, so a long menu is taller and may need to scroll. Replace hand-built items (`q-item` with an avatar icon, a side shortcut, a hand-coloured delete, a check of their own) with `HMenuItem` (`icon`, `shortcut`, `more`, `choice` + `selected`, `danger`, `disable`), keeping the `v-close-popup` on each; drop icon sizes of 18px set on menu icons, and replace an `HListRow` used as a menu item with `HMenuItem`.
Consumer action: replace hand-built loading placeholders for lists, tiles and cards of values (still grey bars, Quasar's `q-skeleton`, a copied shimmer, a dash for a value not read yet) with `HSkeletonRow`, `HSkeleton` and `HInfoCard`'s `loading: true`; keep the spinner where the layout isn't known, and keep the dash only for a value that isn't available.

## unreleased — HSteps, HErrorPage and HPageHeader

Three new components, built to the design.md rulings of 2026-11-18.
`HSteps` (6.8, Steps) shows where you are in a setup of up to five steps:
numbered 32px circles joined by a line, each step's name under it, done in
the success colour with a check, the current step Brand Blue, the rest grey
(onboardingv4's numbered circles, option C on `/test/stepper`).
`HErrorPage` (7.4) is the full-page 404 or 500: the brand mark, a heading,
one line, "Error 404 · " and the address in small grey type, then the likely
fix and the other way out (C+ on `/test/error-page`). `HPageHeader` (6.8,
7.1) heads a page on a wide screen: its title, an optional lead, and its
actions as labelled buttons on the right (D on `/test/page-header`); below
600px it keeps only the lead, and the title and actions belong in
`HPageBar`. `HPageBar` itself is unchanged. Two new kit labels: `stepDone`
("{label}, done") and `errorCode` ("Error {value}").

Consumer action: an app that translates the kit's labels adds `stepDone` ("{label}, done") and `errorCode` ("Error {value}") to its translations, keeping `{label}` and `{value}` as they are; without them they read in English.
Consumer action: an app with its own 404 or 500 page (handy-index's NotFound, onboardingv4's `[...path].vue`, scripter4's stock Quasar page) may swap it for `HErrorPage`, with the words from the README's example; an app with its own numbered setup steps (onboardingv4's q-stepper with `StepNumber`) may swap them for `HSteps`; an app that heads its pages with its own title and lead on a wide screen may use `HPageHeader`. None of this is required.

## unreleased — HGraph's ramp is blue, purple, grey; small charts draw three level lines

`HGraph` follows the design.md 6.7 rulings of 2026-11-18. The series ramp is
Brand Blue, then Connected Purple (`#c86ee8` on dark), then Slate Gray (white
at 55% on dark), then Divider Gray (white at 30%). It was Brand Blue, Dark
Charcoal, Slate Gray, Divider Gray. The token names stay
`--color-chart-hero`, `-2`, `-3`, `-4`; the kit still defines none, so the new
ramp is the fallback in `graph-theme.ts`. A chart under 200px tall now draws
level lines at 0, 50 and 100 instead of five; 200px and taller keeps 0, 25,
50, 75 and 100 (`SMALL_GRAPH_HEIGHT` and `levelSplits()`, exported). A
region's `color` is optional: without one it is Connected Purple
(`--color-accent`, the new `GraphTheme.region`), at 14% and 30% as before.
The selection ring and the time axis (m:ss, or `x-mode="ms"`) are unchanged
and already match the spec. The vanilla `<h-graph>` does the same.

Consumer action: find every `HGraph` whose series leave out `color` and rely on the second, third or fourth ramp slot (or read `resolveGraphTheme().series[1]` for a legend or a matching colour): slot two is now Connected Purple, not Dark Charcoal, and slot three on dark is white at 55%, not 85%. Where purple there would read as "connected", give the series its own colour; update any legend text that names the old colours. (scripter4 gives every series its own colour, so its charts don't change.)
Consumer action: check each `HGraph` under 200px tall that leaves out `ySplits` (scripter4: the pattern editor's 120px preview strip): it now draws level lines at 0, 50 and 100 instead of five. Pass `:y-splits` only if that chart truly needs all five.
Consumer action: an app that gives its regions colours of its own (scripter4's bookmarks, capture and quick-reference spans) keeps them; to use the default, leave out `color`. An app that hard-codes `#a121ce` on its regions may drop it.
Consumer action: an app that writes its own x labels with `format-x` must not write a clock with milliseconds (`0:12.250`); use the default m:ss, or milliseconds (`x-mode="ms"`, or a format like scripter4's pattern editor's `123 ms`).

## unreleased — Chips are 40px tall, and a bare HandyBackground is a page's background

`HChip` is at least 40px tall (it was 39px), the least touch target on a
touch screen (design.md 8.7), for apps that wrap a chip in a button as a
filter. `HandyBackground` without a `scene` or a `config` is now a page's
background as design.md 6.11 has it: the Aurora look (`erin`), no entrance,
staying put and still. Before, it was the `handy` scene with its own motion,
entrance and parallax. A named scene still brings its own. design.md 6.11 is
ratified, so the background has a showcase use.

Consumer action: if the app renders `<HandyBackground />` without a `scene` and wanted the old moving `handy` look, pass `scene="handy"`; an app with a background setting passes `scene`, `attach` and `motion` from it every time (design.md 6.11 lists the choices).
Consumer action: check a row of chips that relied on 39px, such as a toolbar sized to it.

## unreleased — A row's icon is centred on all its text again

`HListRow` (so `HToggleRow`, `HRadioRow`, `HFileRow` and every `HList`) and
`HNavCard` centre their icon on all the text, label and caption together, as
they did before the compact rows: with a caption that wraps, the icon sits in
the middle of the lines rather than beside the label and the caption's first
line. The compact spacing stays (12px above and below, the caption right
under the label). The owner's pick: B with F's spacing on brand-ux
`/test/row-icon-align`.

Consumer action: look for a probe or test that checks where a row's or a nav card's icon sits; it is now in the middle of the row's text, not 8.4px (rows) or 2px (nav cards) below the top of it.

## unreleased — Rows and nav cards are more compact, their icon beside the label

`HListRow` (so `HToggleRow`, `HRadioRow`, `HFileRow` and every `HList`) and
`HNavCard` have 12px above and below the text instead of 16px (new token
`--row-pad-y`), and a row's caption sits right under its label without
q-item's 4px. A row with a one-line caption is 65px instead of 77px, a nav
card 68px instead of 76px; a row without a caption keeps its 52px least
height. The row's own icon (the `icon` prop, with a caption) and the nav
card's chip are centred on the label and the caption's first line and stay
there when the caption wraps, instead of sliding down beside the caption.
Without a caption, and for a `#leading` slot (a radio, a thumbnail), they stay
centred as before. On a phone `HToggleRow`'s switch follows the new padding.
The owner's pick: C with F's spacing on brand-ux `/test/row-icon-align`.

Consumer action: look for anything sized to the old row heights (a skeleton or placeholder for a 77px row or a 76px nav card, a probe or test that checks a row's height or its icon's position) and update it: a row with a one-line caption is now 65px, a nav card 68px.

## unreleased — HModeBadge's pill is centred

The full-size `HModeBadge` had 6px of padding before the icon and 16px after
the word (`--space-sm` is 16px, not 8px), so the pill looked pushed to the
left. It now has 8px on both sides (design.md 5.7: even padding, the owner's
pick), and the word's trailing letter-spacing is taken back. The pill is 6px
narrower.

## unreleased — HModeBadge marks what Pro mode or developer mode shows

New `HModeBadge` (design.md 6.6, 7.5) marks something that is only there
because a mode is on. `mode="pro"` (default) is purple with the
`workspace_premium` icon, `mode="debug"` warning yellow with `bug_report`. The
full size is the icon and the word in a pill, for where there is room;
`compact` is the coloured icon alone, for phones and for rows, readouts and
menu items. Both carry a tooltip from two new kit labels, `proModeTip` and
`debugModeTip`; `tooltip` overrides it. `HToggleRow` now forwards a
`#leading` slot, and two colour utilities, `.text-pro-token` and
`.text-debug-token`, colour a mode's icon elsewhere: the Pro mode switch shows
the Pro icon in purple.

Consumer action: if the app has its own Pro mode or developer mode marker (onboardingv4's `ProTag` and `DebugChip`), replace it with `HModeBadge` (`mode="pro"` or `mode="debug"`): the full size beside section headings where there is room, `compact` on phones and in rows, readouts and menu items, following design.md 7.5.
Consumer action: give the Pro mode switch the Pro icon in purple: `HToggleRow`'s `#leading` slot with `<q-icon name="workspace_premium" size="24px" class="text-pro-token" />`.
Consumer action: if the app translates kit labels, add `proModeTip` and `debugModeTip`.

## unreleased — HGraph zooms with a pinch on touch and in Safari

`HGraph` now zooms x when two fingers pinch on a touch screen. The zoom is
about the fingers' midpoint and follows them, so sliding both fingers moves a
static window too. It reports what the wheel reports (`zoom` in playback mode,
`zoom-range` in static mode) and arms where the wheel does. When the second
finger lands, a scrub, pan or marquee the first finger started stops. Two
fingers don't pinch while `editable`. A trackpad pinch in Chrome and Firefox
(Ctrl+wheel) now follows the fingers too: before, a whole pinch zoomed about a
third as far as the fingers moved. Safari's trackpad pinch (WebKit gesture
events) zooms the graph instead of the page. The maths is `pinchWindow` in the
new `graph-pinch.ts`.

Consumer action: where a page tells people they can't pinch-zoom an `HGraph` on a phone, or offers zoom buttons only because of that, update the text: on a graph that handles `zoom-range` (or `zoom` in playback mode) two fingers now zoom.

## unreleased — HModal takes an icon on the title's line

`HModal` has a new `#icon` slot. What goes in it sits on the title's line,
before the title, hidden from screen readers so the title alone names the
dialog. It shows only when the modal has a `title`. Without the slot nothing
changes.

## unreleased — the carousel leaves room for a card's hover lift

`HPeekCarousel` clipped the bottom 4px of a `--shadow-md` hover lift: the row
left 8px under its cards, and the shadow reaches 12px. The row now leaves 12px
there, so it is 4px taller. Nothing else moves.

## unreleased — separated rows hover like cards

`HList separated` rows that take a tap or a route now hover like the
navigation tile next to them: a `--shadow-md` lift on light and a hairline on
dark, in place of the row-hover tint. Grouped rows keep the tint. Toggle rows
in a separated list follow the same rule.

## unreleased — phones get their own rules

Below 600px a page built of cards has its own side spacing, through new tokens
in `styles/_tokens.scss`: `--page-gutter` 12px, `--card-inset` 16px,
`--modal-inset` 24px, `--row-icon-gap` 12px and `--row-trailing-gap` 8px. Every
kit card reads them. Also on a phone: `HToggleRow`'s caption runs under its
switch, `HIconTile` sizes to its content, `HSegmented` never leaves its parent,
and a centred dialog has a 16px margin. On a touch screen every `q-btn` and a
labeled slider's value have a 44px hit area, with no visual change. Body large
is 16px on a phone. New: `HPageBar`, the page header, and `HActionDock`, which
keeps a tool page's main actions on screen. From 600px up nothing moves.

Consumer action: delete any phone override of the kit's card padding, such as `--space-md` re-declared on kit cards, and any app-level `--page-gutter` or `--card-inset` that repeats the kit's values. Use `var(--page-gutter)` for your page column's side padding.
Consumer action: the new kit label `more` ("More") needs a translation where the app translates kit labels. `HActionDock` draws the `more_vert` icon, so an icon subset needs it.
Consumer action: on a phone, put each page's title in `HPageBar` and remove the page's second title, and move a tool page's main actions into `HActionDock` (design.md 7.1, 6.3).
Consumer action: a launcher on a phone can now hold three or four `HIconTile` to a row; set your grid's columns below 600px.

## unreleased — hover states only where a pointer hovers

A touch screen keeps `:hover` on the last thing touched, so on Android a tapped
`HListRow` stayed tinted, a tapped `HBtn` stayed in its hover colour, and a row
that came to lie under that spot after a page change looked hovered too. Every
hover state in the kit now sits under `@media (hover: hover)`: `HListRow`,
`HNavCard`, `HIconTile`, `HMediaTile`, `HProductCard`, `HBtn`, `HSegmented`,
`HSliderMenu`, `HDrawerItem`, `HHelpTip`, `HDropZone`, the toast's close button
and the global link underline. `HTextCard`'s faded expand button un-fades on
focus alone on a touch screen. Mouse behaviour is unchanged, and
`test/kit-hover.spec.ts` fails on a new unguarded `:hover`.

Consumer action: none. An app's own `:hover` rules stick the same way, so wrap
any on a tappable element in `@media (hover: hover)`.

## unreleased — List rows: the hover tint lies over the row's fill

A clickable list row's hover replaced its background with the translucent
row-hover tint. In a grouped list that was right, since the list is the card,
but a separated row is its own card, so on hover the card's fill went and
the page showed through. The tint is now a background image over the fill,
in `HListRow` (so `HRadioRow`, `HToggleRow` and `HFileRow` too) and in the
vanilla `.h-list-row` and `.h-file-row`. Grouped rows look exactly as before.

## unreleased — HConnectedDot: connected breathes, and a Bluetooth state

Connected no longer sends two rings outward (design.md 6.9, v4.14): two
rings always on their way out read as searching. The disc breathes instead,
swelling a little and settling. As it settles, one hairline ring lifts off its
edge and fades out on the connecting arc's outer edge, every 2.2s, so
connected reaches exactly as far as connecting. The owner picked it from
eighteen options compared on brand-ux's `/test/connected-dot`. The new
`state="bluetooth"` is the same breath in `--color-feedback-info`, for a
device connected over Bluetooth rather than online. Reduced motion is
unchanged: one still ring. The vanilla kit's `<h-connected-dot>` has both.

Consumer action: If the app translates the kit's labels, add `bluetooth` ("Connected over Bluetooth"). An app that doesn't translate them has nothing to do.

Consumer action: If the app's own words or tests say the connected dot pulses two rings outward, update them: it breathes, with one ring.

## unreleased — Files: HDropZone, HFileBtn, HDropOverlay with useFileDrop, HFileRow, HMediaTile and HFileName

The file picker and two ways of showing files (design.md 6.4 and 6.7, v4.13),
unified from what the apps had built. All new; nothing existing changes. Each
app picks how it takes a drop: anywhere on the page (`useFileDrop` with
`HDropOverlay`), or in a drop zone only (`HDropZone` on its own).

- `HDropZone`: the file picker as a place, after the Handyverse player's
  empty stage (onboardingv4's `EmptyStage`) with a dashed line a little inside
  its edge. The whole box opens the picker and it takes a drop on itself.
  While files are dragged anywhere over the window it lights up hard (3px
  dashes, a deeper tint, "Drop here"), and while mounted it refuses drops
  outside it.
- `HFileBtn`: the button that opens the system's picker and emits `files`, or
  with `folder` a folder's handle. Where the browser can't keep a folder it
  renders nothing. Its default words are new kit labels.
- `useFileDrop({ onFiles, enabled })` with `HDropOverlay`: the whole window
  takes a drop. The classifier's mechanics (enter and leave counted, a stale
  drag expiring, hidden files left out) plus scripter4's rule that the drop
  is read in its own turn: `onFiles(files, transfer)` runs inside the drop
  handler, so a folder's handle can still be claimed from the transfer. The
  overlay sits at z-index 9999, above every Quasar layer. Whatever takes a
  drag event marks it with `preventDefault()`, and the rest (`useFileDrop`,
  `installDropGuard`) leave a taken event alone; nothing stops propagation.
- `HFileRow`: `HListRow` with a file wired in. `HListRow` has a new `#label`
  slot for it.
- `HMediaTile`: a video or audio file as a grid tile, from onboardingv4's
  `MediaTile`.
- `HFileName`: a file name on one line, cut in the middle by measuring.
- `files.ts`: `pickFiles`, `pickFolder`, `canPickFolder`, `filesFromDrop`,
  `carriesFiles`, `installDropGuard`, `trackDrag`, `fileKind`, `fileKindIcon`,
  `FILE_KIND_ICONS`, `fileExtension`, `isHiddenFile`, `formatFileSize`,
  `formatDuration`, `splitFileName`.

The apps' own versions (scripter4's `.drop-overlay` and library rows, the
classifier's `DropOverlay` and `useDropzone`, onboardingv4's `EmptyStage`,
`MediaDropZone` and `MediaTile`) can move to these when their area is next
worked on; that is information, not an action. Showing a picked file's
picture or video needs `img-src data: blob:` and `media-src blob:` in a
page's CSP.

Consumer action: If the app translates the kit's labels, add the eight new keys: `chooseFile` ("Choose file"), `chooseFiles` ("Choose files"), `chooseFolder` ("Choose folder"), `dropToOpen` ("Drop to open"), `dropZone` ("Drop files here, or click to choose"), `dropZoneTouch` ("Tap to choose files"), `dropHere` ("Drop here") and `removeFile` ("Remove {label}", keeping `{label}`, which is the file's name). An app that doesn't translate them has nothing to do.

## unreleased — HLogo: Handy Onboarding is renamed Handy Companion

The onboarding app is called Handy Companion (design.md 5.1, v4.10). Its
three lockups are `handy-companion` (the gear pictogram with "handy
companion"), `handy-companion-wordmark` and `handy-companion-mark`, named
"Handy Companion". The pictogram is unchanged; "companion" replaces
"onboarding" in the same lighter lettering, at the same scale and baseline.
The art file is `handy-companion-logo-art.ts` (it replaces
`handy-onboarding-logo-art.ts`). The old names `handy-onboarding`,
`handy-onboarding-wordmark` and `handy-onboarding-mark` still render, as the
Handy Companion lockup of the same shape, and are deprecated.

Consumer action: Replace `variant="handy-onboarding"`, `"handy-onboarding-wordmark"` and `"handy-onboarding-mark"` with `"handy-companion"`, `"handy-companion-wordmark"` and `"handy-companion-mark"`, and any text naming the logo "Handy Onboarding" with "Handy Companion". An app that has none has nothing to do.

## unreleased — HLogo: the Handyverse pictogram and the Handy Onboarding lockups

`HLogo` draws the new product logos (design.md 5.1, v4.9). Each product is
three lockups: its pictogram with its wordmark, the wordmark alone and the
pictogram alone. A pictogram is the mark with a symbol set into a round
cut-out, drawn on the mark's frame, so at the same height it is the mark's
size.

- Handyverse: `handyverse` draws the Handyverse pictogram (a play button) in
  place of the plain mark, at the same width for a given height.
  `handyverse-wordmark` is unchanged. `handyverse-mark` is new: the
  pictogram alone.
- Handy Onboarding, all new: `handy-onboarding` (the pictogram, a gear, with
  "handy onboarding"), `handy-onboarding-wordmark` and
  `handy-onboarding-mark`, named "Handy Onboarding". The art is a new file,
  `handy-onboarding-logo-art.ts`, which `handy-logo-art.ts` spreads in; the
  logo art grows by about 9 KB.

Consumer action: If the app carries its own copy of the Handyverse or Handy Onboarding logo or pictogram (an SVG or PNG file, an inline svg), draw it with `HLogo` and the matching variant instead.

## unreleased — The circular progress ring is exactly as tall as its diameter

`HCircleProgress` left Quasar's ring svg inline. Quasar sets the ring's font
size to its size, so the svg sat on a line box that left a descender's room
under the circle: a 112px ring took 129px. Inside a scroll box such as
`HModal`'s body the extra 17px showed as a scrollbar. The svg is now a block,
so the ring is as tall as it is wide. Nothing else moves.

Consumer action: If the app worked around this with `display: block` on `.q-circular-progress__svg` (or a negative margin, or `line-height: 0` under an `HCircleProgress`), remove the workaround.

## unreleased — HPeekCarousel: v-model for the card at the start, and slideTo

`HPeekCarousel` takes `v-model`, the index of the card at the start of the
row: a host can start the row on a given card, move the row when its data
moves (a player whose row is the whole list, the playing video kept in view)
and read where the person dragged to. It also exposes `slideTo(index)`,
`next()` and `prev()`. Without the model the row behaves as before and starts
on the first card.

## unreleased — design.md 6.11: cards on the background have no edge at rest on dark

- design.md v4.8 says how cards sit on `HandyBackground` (6.11, still not ratified): on light, a 1px hairline at rest in 12% ink (`rgba(28, 43, 51, 0.12)`); on dark, none at rest, because the elevated fill carries the edge and a white hairline reads as a glowing rim along edge-to-edge media. The kit's dark hover hairlines are unchanged. Documentation only; no kit file changes.

Consumer action: if the app draws its own at-rest edge on cards over `HandyBackground`, make it transparent on dark (`[data-theme="dark"]` and `.section-dark`) and keep the light 12% ink hairline (design.md 6.11).

## unreleased — Typed values and resets commit like a drag; a disabled slider takes no input; dialogs carry their title

From an outside review (2026-10-23), owner-approved items only:

- `HLabeledSlider` emits `change` after `update:modelValue` for a typed value
  and for a label reset, as it already did for a released drag. Before, only
  the drag did, so a host that saved or redrew on `change` (scripter4's
  pipeline thresholds) missed every typed value. Nothing is emitted when the
  value did not actually move.
- An emptied value field no longer commits 0 (`Number("")` is 0, and the
  guard after it let that through). `HLabeledSlider` goes back to its `reset`
  value when it has one and otherwise keeps the old value; `HNumberStepper`
  keeps the old value.
- `disable` on `HLabeledSlider` now also disables the reset label and the
  click-to-type numbers, and closes an edit that is open when it turns on.
  The model can still be set from outside; only human input is blocked.
- `HLabeledSlider`'s track is named by its label for assistive tech, and
  `HModal` names the `q-dialog` around it with its title (unless the host
  already named the dialog).
- `HNavCard` without `to` renders `type="button"`, so it can no longer submit
  a form it sits in.

- Consumer action: Find every `HLabeledSlider` (and `HSliderMenu`) that listens to both `@update:model-value` and `@change`. If the app added its own save or redraw on `update:model-value` to catch typed values or resets, remove it; `change` now fires for those.

## unreleased — The slider menu's value keeps the width of the widest it can show

`HSliderMenu`'s button was as wide as its current value, so it grew and
shrank as the value moved ("1s" to "120s", "250ms" to "1m") and pushed
whatever sat beside it along (owner request 2026-10-21, design.md v4.7). The
value now keeps the width of the widest text it can show, as
`HNumberStepper`'s does: `widestSliderTexts`, new in `slider-format.ts` and
exported from the kit's index, works those texts out from the range, the
step and the format (`formatValue` included, sampled across the range), and
the button lays them out unseen under the value, so the font decides which
is widest. A value the range didn't predict (a preset off the step, one the
host sets) widens it once, and it keeps that width.

- Consumer action: Check every `HSliderMenu` where it sits. Its button is now as wide as the widest value it can show, not as its current one, so a toolbar or header that only just fitted it may need room. If the app gave an `HSliderMenu` a fixed width or a `min-width` to stop it moving, remove that.

## unreleased — The locked help tip's line is two plain sentences

The kit's English for `tipLocked` and `tipLockedTouch` loses its dash, as
onboardingv4's copy pass (its P5.111) already had it in its own messages:
"Locked. Press Esc or click outside to close." and "Locked. Tap outside to
close." (owner's rule for UI text, 2026-10-20: no dashes in running text).

- Consumer action: If the app's own messages carry the kit's old English for `tipLocked` or `tipLockedTouch` ("Locked — Esc or click outside to close", "Locked — tap outside to close"), replace it with the new wording, and give translations the same shape where they copy the dash.

## unreleased — The playhead is grabbed near its handle, looks held while dragged, and takes its sizes from the strip

`HPlayhead` answers a drag with more than a brighter glow, and a drag no
longer jumps the handle to the pointer (owner requests 2026-10-20, design.md
v4.5).

- **Held:** the cap scales 1.5 × 1.4 down from the strip's edge and its glow
  goes from 9px to 16px; the beam scales 1.5× wide and keeps 80% of its
  strength at 60% down and 30% at the floor (45% and 8% at rest). It eases in
  120ms, instantly under reduced motion. Scales rather than sizes, so a host
  that set `--h-playhead-width` or the cap's size keeps its proportions.
- **Grab radius:** new prop `grabRadius` (default 12px; a touch gets at least
  22px). Within it of the handle the cursor is `grab`, and a press takes hold
  of the handle where it is: it doesn't jump to the pointer, it moves by
  however far the hand does. Anywhere else on an interactive strip the cursor
  stays `pointer` and a press seeks to that spot, then drags from there, as
  before. `grabbing` while held either way; pointer capture keeps it when the
  drag leaves the strip.
- **New prop `held`:** draws the held look, and the `auto` label, on a
  playhead that isn't the one scrubbing. It is for an indicator over a strip
  that keeps its own gestures (the classifier's timeline, where a drag can
  also move a scene boundary) and does the dragging itself; that host gives
  the strip its cursors and its own grab radius.
- **Fix, per-surface theming:** `--h-playhead-width`, `-cap-width`,
  `-cap-height` and `-surface` set on the strip around the playhead were
  ignored, because the component declared its own defaults on its root and
  those shadowed the inherited values. Only the two colours worked from the
  strip. All six now work from the strip or on the component. This changes
  how the wash looks wherever a host already set `--h-playhead-surface` on
  the strip: scripter4's density heatmap sets it to `--color-bg-page-alt`, so
  its wash turns from the page colour to the strip's own, as intended.
- Consumer action: If the app sets `--h-playhead-width`, `--h-playhead-cap-width`, `--h-playhead-cap-height` or `--h-playhead-surface` anywhere, check the playhead after the pull: a value that was silently ignored before now applies.
- The showcase's graphs page puts it on a real script strip, scripter4's
  heatmap with its time ruler along the floor, in place of the banded
  stand-in: under the script's timeline with a script and a device to pick
  (Handy 1 at 400 mm/s, Handy 2 Pro OC at 800 mm/s), and the same script on
  both devices side by side. New specimens show each customisation: the
  label modes, no handle, a heavier wash, a bigger handle and another ink set
  on the strip, light and dark surfaces, keyboard steps and the `pan` event.

## unreleased — The fat slider leaves 0% without its corners jumping

`HFatSlider`'s track no longer switches its corners at the minimum (owner
request 2026-10-19). At exactly 0% the corners beside the handle were squared
so 0% read like 100%, and one step later they jumped back to the full 20px
curve, which showed beside the handle until the fill covered it.

- **The start corners follow the fill:** their radius along the track is the
  fill's length, from 2px at 0% to the track's 20px, so the corner rounds
  under the fill, the way the far end's cap comes out from under the handle
  near 100%. Across the track it stays 20px. Horizontal and vertical (the
  bottom corners) alike.
- It eases with Quasar's own fill animation (0.28s) and is instant mid-drag.
- The root carries `--h-fat-ratio` (0–1) for it; the `h-fat__slider--zero`
  class is gone.

## unreleased — The stepper's buttons hold still

`HNumberStepper`'s value keeps the width of the widest it can show, so the −
and + buttons no longer move as it changes (owner ruling 2026-10-19,
design.md v4.4, 6.4).

- **The widest value** comes from the bounds, the step, `decimals`,
  `maxDecimals` and the unit. It is laid invisibly under the number (a
  zero-height `::after` from `data-widest` on the readout), so the width is
  the font's own in tabular figures. A value with more places than that (a
  third reads 0.333) widens the readout, which keeps that width until the
  bounds, step or unit change.
- **Click-to-type keeps the box too:** the field takes the readout's width.
  It took the browser's default width, about twenty characters, and pushed
  the − button some 70px aside.
- An app that reserved the readout's width itself (a `min-width` on
  `.h-stepperctl__value`, as the classifier's settings do to line two
  steppers up) can keep it: a minimum still applies on top.

## unreleased — Segmented tracks show on Soft Gray and on dark cards

`HSegmented`'s track, `--h-segmented-track`, takes per-surface fills the way
the chip fill does, in `styles/_tokens.scss` (owner ruling 2026-10-17,
design.md v4.3, 5.2.2 and 6.4).

- **Every scope declares the track** and the two fills a surface picks from,
  `--h-segmented-track-page` (on the page and on cards) and
  `--h-segmented-track-page-alt` (on a Soft Gray surface), beside the chip's.
  The OS-dark block before `data-theme` is stamped declares both. Light is as
  before: Soft Gray on the page and on cards, card white on Soft Gray.
- **Dark is 10% white on every surface**, as the chip. It was the dark
  page-alt tint: 1.07:1 on a dark card, so every track in a dark card, panel
  or dialog nearly vanished, and 1.21:1 on the page. Now about 1.37:1 on the
  page, on cards and on Soft Gray. Only on pure black (`--color-bg-hero-dark`)
  is it lower than before, 1.21:1 against 1.52:1.
- **`.h-section--alt` sets the track** to the Soft Gray fill. A track on the
  band was the page-alt tint on page-alt, so only its hairline ring showed,
  in both themes. A card on the band (the same list as for the chip) takes
  the page's fill back. The list also names the vanilla kit's `.h-card` and
  `.h-feedback-card` now, which no Vue app uses; on the band, their chips,
  "?"s and tracks were white on white in light.
- `HSegmented` is unchanged apart from comments. Its `var()` fallback, the
  page-alt tint, now applies only on a page without the kit's tokens.

- Consumer action: If the app has a Soft Gray (`--color-bg-page-alt`) surface of its own with an `HSegmented` on it, set `--h-segmented-track: var(--h-segmented-track-page-alt)` on that surface, replacing any colour it sets there (`var(--color-bg-card)` is right on light only), and `--h-segmented-track: var(--h-segmented-track-page)` on any card that sits on it. Until then the track there is Soft Gray on Soft Gray in light.
- Consumer action: If the app lifts segmented tracks off dark cards, panels or dialogs with its own rule (a background on `.h-segmented`, or `--h-segmented-track` set on those surfaces), delete it: the kit's dark track is 10% white on every surface.

## unreleased — Chips show on the Soft Gray band and on an unstamped dark page, graphs follow the OS theme, and the playhead and carousel arrows translate

Three bugs the vanilla kit's port found and worked around, fixed at the source.

- **The chip fill (`--h-chip-bg`, which `HChip` and the `HHelpTip` "?"
  paint)**, in `styles/_tokens.scss`:
  - Before `data-theme` is stamped on a dark OS it was the dark page-alt
    instead of 10% white, so a chip on a dark card was card on card. In an
    app that stamps the theme at mount that was the first frame; on a page
    that never stamps one, it was every frame.
  - A card on a Soft Gray `.h-section--alt` band inherited the band's card
    white, so every chip and "?" on it was white on white. A card on the band
    (`q-card`, `HSectionCard`, `HInfoCard`, `HList`, `HProductCard`,
    `HTextCard`, `HFeedbackCard`) now takes the page's fill back.
  - On dark the band handed out the card colour too, darker than the band
    itself and close to invisible on it. It is 10% white now, as design.md
    5.2.2 has it for every dark surface.
  - New: every scope also declares the two fills a surface picks from,
    `--h-chip-bg-page` (on the page and on cards) and `--h-chip-bg-page-alt`
    (on a Soft Gray surface). A surface that names one of them instead of a
    colour is right in both themes and inside either island.
- **`.h-section--alt` sets `--h-slider-gap`** to its own colour. A slider on
  the band wore a page-coloured halo, white on light and the darker page on
  dark. A card on the band sets its own colour back.
- **`graph-theme.ts` follows the OS theme while `<html>` has no
  `data-theme`**, as the tokens do. A page that followed a dark OS without
  stamping one drew the light series ramp (Brand Blue and Dark Charcoal) on
  dark tokens. `watchGraphTheme` also re-runs when the OS theme changes. The
  new `test/graph-theme.spec.ts` covers both.
- **Three new kit labels.** `playhead` ("Playhead") names an interactive
  `HPlayhead` that is given no `ariaLabel` (the prop's default is now `""`;
  the inline English was the one kit string that bypassed `labels.ts`).
  `carouselPrevious` and `carouselNext` ("Navigate to previous slide",
  "Navigate to next slide", vue3-carousel's own words) name `HPeekCarousel`'s
  arrows: the button, its tooltip and its icon's title. Untranslated, nothing
  reads differently.

- Consumer action: If the app translates the kit's labels (it passes `labels` to `installHandyKit`), add `playhead`, `carouselPrevious` and `carouselNext` to every locale's kit block, with the English "Playhead", "Navigate to previous slide" and "Navigate to next slide". Until then those three stay English.
- Consumer action: If the app sets `--h-chip-bg: var(--color-bg-card)` (or another colour) on a Soft Gray surface of its own, set it to `var(--h-chip-bg-page-alt)` instead, which is right on dark too, and put `--h-chip-bg: var(--h-chip-bg-page)` on any card that sits on that surface.
- Consumer action: If the app works around any of these bugs (its own `--h-chip-bg` rule for `prefers-color-scheme: dark`, chip-fill or slider-gap rules for cards or sliders on `.h-section--alt`, a `matchMedia` check around `resolveGraphTheme`), delete the workaround.

## unreleased — The playhead is a light beam in the surface's ink, on the strip and the chart

- `HPlayhead` is a **light beam** (owner ruling 2026-10-16, picked from
  eight handles on scripter4's previews page): a small glowing cap at the top
  casting a 2px beam down the strip that fades as it falls. The cap glows
  brighter while the strip is dragged; the label still shows only while it
  is pointed at or dragged (`showLabel: "auto"`), and the ahead-wash is as
  before.
- It is drawn in the surface's **ink**, `--color-text-primary` — white on
  dark, near-black on light — instead of `--color-feedback-negative` red.
  `HGraph`'s playhead line (`graph-theme.ts` `cursor`) moves to the same
  token, so a chart and the strip under it still read as one instrument.
- The label's text is `--h-playhead-on-color` (default `--color-text-inverse`),
  so it reads on the ink. New: `--h-playhead-cap-width` (8px) and
  `--h-playhead-cap-height` (10px); `--h-playhead-width` is now the beam's
  thickness (2px). Gone, with the gap: `--h-playhead-gap-width` and
  `--h-playhead-inset`.

- Consumer action: If the app sets `--h-playhead-gap-width` or `--h-playhead-inset`, delete those lines; they no longer do anything. If it sets `--h-playhead-width` to thicken the old handle, delete that too unless a beam that thick is wanted.
- Consumer action: If the app sets `--h-playhead-color` to a saturated colour, also set `--h-playhead-on-color: var(--color-text-on-fill)` beside it, or the label's text is the inverse ink on that colour.
- Consumer action: If the app's own words or code say the playhead or the chart's cursor is red (help text, a legend, a comment, a test), update them: both are the surface's ink now.

## unreleased — Glass blurs in Chrome again, rings draw their track, and rows and tiles fit a phone

- **Every blur was missing in Chrome**, live too: the glass header, dialog
  and drawer backdrops, the carousel arrows. Rules that wrote the `-webkit-`
  form beside the standard `backdrop-filter` came out of the build with the
  prefixed one only, which Chrome ignores. The kit now writes the standard
  property alone and autoprefixer adds the prefix Safari needs.
- `HCircleProgress` draws its track: Quasar draws it only when a track colour
  is given, and the kit never gave one, so a ring at 0 was bare text.
- `HListRow`: a trailing control too wide to sit beside the text (a
  segmented control on a phone) wraps under it, right-aligned, instead of
  running over the caption.
- `HIconTile` grows taller than square when its label needs a second line;
  on a narrow tile the label was sliced in half.
- `HSegmented`: spread segments drop the natural width's extra padding, so
  three labels fit a phone's width.
- `HGraph`: a region's `label` is drawn, top left inside its shading, and a
  series of one point shows as a dot (uPlot draws nothing for a single point).

- Consumer action: If the app writes `-webkit-backdrop-filter` beside `backdrop-filter`, delete the prefixed line (and its entry in a `transition` list); otherwise its blur is missing in Chrome.

## unreleased — Menus on the card surface, quiet field helpers, an instant theme switch, and fixes from the kit review

- Every `q-menu` and `q-select` popup is on the card surface with
  `--shadow-lg`, as design.md 5.5 says. Quasar painted them white with its own
  shadow, and on dark in the page colour, so `HSliderMenu`'s handle wore a
  card-coloured halo there.
- A field's helper text is caption size in the tertiary ink; Quasar's dense
  fields set it at 11px. Errors keep Quasar's error colour.
- The theme switches in one frame: `useHandyTheme` turns transitions off until
  the new theme has painted, so labels no longer cross-fade between the two
  themes' colours (design.md 9.2).
- `HCircleProgress` never sets its number under 12px; `HIconTile` lifts on
  `--shadow-md`; `HGraph`'s axis labels name the variable Figtree first;
  `HHelpTip`'s scrollbar stops short of the sheet's corners; `HPlayhead`'s
  label size has a fallback.
- `HNumberStepper`: float dust in a computed `step` no longer lifts the
  decimal cap, and opening the field and leaving it untouched no longer
  rounds the value. `HInfoCard`: a `null` or blank value reads as a dash too.

- Consumer action: If the app restyles `q-menu` to put it on the card colour or give it a shadow, delete that rule unless it means to differ.

## unreleased — Handyverse has two lockups, and an empty info-card row reads as a dash

- `HLogo`: the Handyverse logo is two lockups now, `handyverse` (the mark and
  the wordmark) and `handyverse-wordmark`. The "the handyverse" concepts (V1,
  V4) are retired. The old names keep rendering: `handyverse-v2-horizontal` is
  `handyverse`, `handyverse-v3-horizontal` is `handyverse-wordmark`, and the
  retired ones fall back to the nearer of the two. The art table drops from
  about 46 KB to 27 KB of source.
- `HInfoCard`: a row with no value, yes/no or badge shows an em dash in the
  tertiary text colour instead of an empty cell, as design.md 6.5 says.
- Comments only: `HLabeledSlider`'s `editable` note (each end of a range can be
  typed), `HConnectedDot`'s colour name (Connected Purple).

- Consumer action: Replace `variant="handyverse-v2-horizontal"` with `variant="handyverse"` and `variant="handyverse-v3-horizontal"` with `variant="handyverse-wordmark"`.
- Consumer action: If the app uses `handyverse-v1-*` (with the mark), switch to `handyverse`; if it uses `handyverse-v4-*` (without), switch to `handyverse-wordmark`. A stacked one becomes a single line, about 1.7 times as wide at the same height, so check the space it sits in.
- Consumer action: Optional: where the app passes `"—"` as an info-card value by hand, it can drop it.

## unreleased — Modal and text-card scrollbars run down the card's edge, a closing sheet holds still, and the stepper rounds its readout

- `HModal`: the body's scrollbar sits on the card's right edge instead of 12px
  inside it. The body reaches across the card's side padding and takes it back
  as its own, so the content doesn't move.
- `HTextCard`: the same for its scroll area, with the thumb held 4px in from
  the edge. The text now keeps 24px on both sides; it used to keep 40px on the
  right to clear the thumb.
- Dialogs no longer slide sideways while they close, which was clearest on a
  bottom sheet. On Quasar up to 2.23 the page's scrollbar vanished under an
  open dialog (the kit's clip on `<html>` kept Quasar's forced bar off the
  window) and came back mid-animation as it left. The kit now lifts that clip
  for the length of the lock (`styles/_quasar.scss`), so the bar stays put.
  Quasar 2.34 reserves the bar's space itself and is untouched. Only classic
  scrollbars showed it.
- `HFeedbackCard`: the action moves to a row of its own, so it lines up with
  the close button at the card's right edge instead of stopping short of it.
- `HNumberStepper`: the readout shows at most three decimals (new prop
  `maxDecimals`, default 3; a `step` or `decimals` that needs more wins) and
  drops trailing zeros. A value the app hands in as `0.30000000000000004` reads
  0.3. A step now rounds the value to what the readout shows (it kept up to
  six places before), and a step with float dust in it, like
  `(1.1 - 0.4) / 100`, counts as the 0.007 it means.

- Consumer action: If the app styles `.h-feedback__action` as a child of `.h-feedback__content`, select it as a child of `.h-feedback`; it moved.
- Consumer action: If the app needs a stepper readout finer than three decimals without a step that fine, pass `:max-decimals`.
- Consumer action: If the app wraps an `HModal`'s content in its own `q-scroll-area`, drop the wrapper and let the body scroll, so the bar sits on the card's edge; if it must stay, give it `margin-right: calc(-1 * var(--h-modal-pad-x))` and `:horizontal-offset="[0, 4]"`.

## unreleased — The completion mark draws its ring and tick, and nothing else

`HSuccessMark` no longer flashes a filled halo in as the tick starts. It read
as a button being pressed. The ring draws, then the tick; the timing and
`duration` are unchanged.

- Consumer action: If the app styles `.h-mark__halo`, delete that rule; the element is gone.

## unreleased — Tooltips take 8px corners, 13px becomes the named compact size, and nothing is set below 12px

Rulings from the design.md version 4 review. A tooltip's corners are 8px
(`--radius-xs`): at the menus' 16px a one-line tooltip turned into a pill and
read as a chip. The 13px used by `HSegmented`'s compact size and the
`HHelpTip` sheet is now a token, `--text-compact-size`, for dense tool UI only.
The help tip's foot and `HPlayhead`'s label move from 11px to 12px, the type
scale's floor. The help-tip sheet takes the menus' 16px corners.

- Consumer action: Optional: where the app sets 13px on a dense control of its own, use `var(--text-compact-size)`; where it sets 11px, move it to 12px.

## unreleased — Light glass is back to 0.8

`.glass-light` is `rgba(241, 244, 247, 0.8)` again, the spec's value. 0.94 came
from onboardingv4, whose grey sections stopped at the 1440px column so the
edge showed through the bar on a wide window; the fix for that is full-bleed
sections, which the spec asks for anyway. At 0.94 the bar was nearly opaque
over imagery, which is the one place glass is for.

- Consumer action: If the app's own section backgrounds stop at the content column, make them full-bleed (the background edge to edge, the content in the container); otherwise the column's edge shows through the light glass.
- Consumer action: If the app re-declares `.glass-light` at 0.94, delete it.

## unreleased — Warning icons use the readable warning colour

Palette amber is 1.76:1 on a white card. `HFeedbackCard`'s warning icon and the
warning toast's icon now use `--color-text-warning`; the amber accent bar beside
them stays.

## unreleased — Rulings on onboardingv4's overrides

The design.md version 4 review ruled on three of onboardingv4's app overrides.
Two are rejected:

- The swapped light surfaces (Soft Gray cards on a white page): cards stay white
  on Soft Gray sections, and a card on a surface of its own colour takes
  `.h-lifted`.
- The blanket reduced-motion clamp (`* { animation-duration: 0.01ms !important; … }`):
  it stops spinners and progress too. The kit's per-class handling covers it.

The third, its stepper with step numbers, is still open.

- Consumer action: If the app swaps the light surfaces, delete the swap (`--color-bg-card: #f1f4f7` and `--color-bg-page-alt: #ffffff` in light mode) and put `.h-lifted` on any card that now sits on a surface of its own colour.
- Consumer action: If the app has a blanket `prefers-reduced-motion` clamp, delete it. First check what it was also stopping: if the app relied on it for Quasar's own dialog, menu or drawer transitions, give those a reduced-motion rule of their own.

## unreleased — design.md version 4: the Quasar mechanics live in this README

design.md became a spec only, restructured into foundations, components,
patterns, accessibility, surfaces and content. The Quasar mechanics it used to
carry in section 5.12 are now §18 here, and the README's references follow
the new section numbers. Nothing changes for the host.

## unreleased — Dark and light islands carry the whole token set, so nothing in them keeps the page's colours

`.section-dark` and `.section-light` used to re-declare a shorter list of their
own. Error, warning and success text, the error stroke, inverse text, the
overlay and the hero surface kept the page's values inside them, so a success
badge in a dark island on a light page rendered `#1f6b3a` on `#1c1e21` (2.6:1)
and a light island on a dark page fell to 1.6–2.3:1. Both now include the
same token mixins as the themes (`light-tokens`, `dark-tokens` in
`styles/_tokens.scss`), so they can't drift again. `.section-light` also gets
its own `--h-chip-bg`: a light island on a dark page used to inherit the dark
chip fill, 10% white on white, and every HChip and help-tip `?` in it
disappeared.

- Consumer action: If the app's `app.scss` patches tokens inside `.section-dark` or `.section-light` (error, warning or success text, the chip fill), delete those lines; the kit sets them now. Keep anything app-specific.

## unreleased — Every disabled control is 50%

Quasar dims disabled things with its own !important rules: 60% generally,
70% on `q-btn`, 75% on `q-toggle` and `q-radio`. They beat the kit's 50%, so
a disabled control looked different from one kind to the next, from 30% (a
text field, dimmed three times over) to 75%. The kit now sets 50% for all of
them, and a disabled control inside a disabled control (a stepper's buttons)
doesn't dim a second time. `HSegmented` keeps its documented 70% for a whole
disabled control, so the chosen segment stays readable.

- Consumer action: If the app sets its own opacity for disabled controls (`.disabled`, `[disabled]`, `.q-btn.disabled`, `.q-field--disabled`), delete it unless it is a deliberate exception.

## unreleased — Tooltips, flat cards and HModal's bottom sheet ship in the kit

Three things the spec defines lived only as page CSS in the brand-ux
showcase:

- **Tooltip.** Every `q-tooltip` now wears the kit's skin: a small dark label
  (`--color-bg-hero-dark` with `--color-text-on-fill`), the menus' 16px
  radius, caption type (Quasar's 14px stays on a phone), and a hairline on a
  dark page. Quasar's default was grey from outside the palette at 10px.
- **Cards.** `q-card` is flat by default; Quasar gave every card without
  `flat` a shadow. A lifted card takes `.h-lifted` (`--shadow-sm` on light, a
  hairline on dark); an outlined one takes `bordered`, now on
  `--color-stroke-subtle`, or `.h-outlined` on a card that isn't a `q-card`.
- **Sheet.** `HModal sheet`, inside `<q-dialog position="bottom">`, rounds only
  its top corners and carries a centred drag handle.

- Consumer action: If the app styles `.q-tooltip` or adds a class to its tooltips to restyle them, delete what the kit now covers.
- Consumer action: Replace any app-local "lifted card" shadow with `.h-lifted`, and any hand-built bottom sheet with `HModal sheet`. `flat` on a `q-card` is harmless and can stay.

## unreleased — Tokens for the type scale, monospace, a 4px step and the secondary button's hover

New in `styles/_tokens.scss`, all with the values components already used:
`--text-display-size` … `--text-caption-size` (one per type role; the
`.text-*` classes read them), `--font-mono`, `--space-2xs` (4px, for the
inside of a component only) and `--color-action-secondary-hover-stroke`.
The last one fixes a spec bug: a secondary `HBtn`'s border turned Brand Blue
on hover, which on dark is dimmer than its white resting border, so the
button faded when you pointed at it. On dark it now turns Brand Blue Light.
The kit's components use the new tokens instead of literals; only four
off-scale sizes are left as they were (13px in `HSegmented` sm and the
`HHelpTip` sheet, 11px in its foot and in `HPlayhead`'s label).

- Consumer action: Optional: where the app's own CSS repeats a type-role size, the monospace stack or a 4px gap inside a component, use the token.

## unreleased — Prop names line up: disable, step, severity, size

The kit's API conventions (README §2) are now true everywhere:

- `HIconTile` takes `disable` (was `disabled`).
- `HNumberStepper` takes `step` (was `stepSize`), and a new `disable` takes the
  whole control out. Stepping rounds to the step's places, so 0.1 + 0.2 reads
  0.3.
- `HCircleProgress` takes `severity: info | positive | warning | negative`
  for the arc (was a free CSS `color`).
- `HSegmented` takes `severity="warning"` (was `tone="warning"`).
- `HFeaturePoint` takes `size: md | lg` (was the boolean `lg`).
- `HHelpTip`'s `size` takes a px number; a CSS length still works.
- `HFatSlider` and `HRadioRow` gain `disable`, as `HToggleRow` already had.

Every old name still works, marked deprecated.

- Consumer action: Rename at the call sites: `:step-size` → `:step` on HNumberStepper, `tone=` → `severity=` on HSegmented, `color="var(--color-feedback-x)"` → `severity="x"` on HCircleProgress, `disabled` → `disable` on HIconTile, `lg` → `size="lg"` on HFeaturePoint.

## unreleased — Class names all take the h- prefix, and small fixes from the design-system audit

`HSectionCard`'s root class is `.h-section-card`, no longer the page band's
`.h-section`, so a rule written for page bands stops landing on every
section card. `HHoldBtn` is `.h-hold-btn` (was `.hold-btn`) and `HandyLoader`
is `.h-loader` (was `.handy-loader`). Also:

- `HSectionCard`'s Expert pill is sentence case (it was uppercase, against the
  no-all-caps rule), and its label is read at render, so a language switch
  reaches it.
- `HandyLoader` holds the "h" still under reduced motion. Its morph is SMIL,
  which no CSS media query can pause, so it kept animating.
- `HIconTile` is `type="button"`, so it no longer submits an enclosing form.
- Shadows come from the scale: `HGraph`'s readout chip is `--shadow-sm`, the
  `HHelpTip` sheet `--shadow-lg` (locked: `--shadow-xl`). Card hover lifts and
  the toast's × fade take the system's 180ms.

- Consumer action: If the app's CSS targets `.h-section` or one of its element classes (`.h-section__action`, `__head`, `__title`, `__hint`, `__body`) to reach an HSectionCard, use `.h-section-card` and `.h-section-card__*`; rename `.hold-btn` / `.handy-loader` selectors to `.h-hold-btn` / `.h-loader` the same way. A page-band rule on `.h-section` no longer touches HSectionCard, which is the point.

## unreleased — brand-ux moved into handy-playground, and the sync follows it

brand-ux is no longer its own repository: it is `projects/brand-ux` in
handy-playground (github.com/poengAlex/handy-playground, branch `main`), with
its history. The kit is unchanged; the tooling moved with it. An app in
handy-playground (scripter4, the classifier) now syncs from the checkout's
own `projects/brand-ux` with no network, and makes a kit change there in the
same commit as the apps that take it. An app elsewhere syncs from
handy-playground `main` through a partial clone in
`~/.cache/handy-kit/handy-playground`, and `upstream start` makes a sparse
worktree with only `projects/brand-ux` in it.

- Consumer action: The bootstrap an app has still asks the old repository, so pull once with the new CLI, from the app's root: `node ../brand-ux/tools/kit/cli.mjs pull` in handy-playground, `node <a handy-playground checkout>/projects/brand-ux/tools/kit/cli.mjs pull` elsewhere. That replaces the bootstrap, the hooks and the skill; commit them with the lock.
- Consumer action: Replace every link or path to the old brand-ux repository in the app's own docs (github.com/poengAlex/brand-ux, `~/code/test_projects/brand-ux`, "brand-ux master") with handy-playground's `projects/brand-ux` and `main`.

## unreleased — A click inside a drag-range band moves the nearer handle even when it wobbles

On `HLabeledSlider` with `drag-range`, a press inside the band only counted as
a click while it stayed within 4px. An ordinary tap moves further than that,
so a tap that lasted past the 120ms hold nudged the whole band one step
instead of moving the nearer handle. A tap that drifted downward was handed
back as a page scroll and did nothing. A press now counts as a click within
6px for a mouse and 12px for a finger, however long it lasts. A touch the
browser cancels no longer counts as a tap. The hold stays at 120ms. Nothing
changes for the host.

## unreleased — Slider cursors say what a press does: pointer on the track, grab on what can be grabbed

Quasar shows `grab` along the whole track of every editable slider and
range, but a press on the track (or on a plain range's band) moves the
nearer handle to that point, so nothing there is grabbed. The track now
shows `pointer` and the handles `grab`. `HLabeledSlider`'s `drag-range` band
shows `grab`, because a hold picks it up. Its own gestures (the band, and a
handle moved from inside the band) now put `grabbing` on the whole page
while they run, the same way Quasar's handle drag does. Disabled
(`not-allowed`) and readonly (default arrow) are unchanged. Nothing changes
for the host.

## unreleased — HPeekCarousel's wheel listener is passive, so Safari scrolls the page over it

Safari 27 won't scroll the page for a trackpad swipe that starts over an
element with a non-passive wheel listener, even one that never cancels
anything, so every carousel row blocked vertical scrolling under the pointer.
The listener is now passive and no longer cancels sideways swipes; the root's
`overflow-x: clip` already stops the page panning sideways. Nothing changes
for the host.

## unreleased — A dark-scheme browser paints dark before the app mounts, from scripter4

The dark tokens also apply under `@media (prefers-color-scheme: dark)` while
`<html>` has no `data-theme` yet, so the frame before `useHandyTheme` stamps
the attribute is no longer white for a dark-scheme visitor. Once the
attribute is stamped, `[data-theme="dark"]` alone decides, as before.

- Consumer action: If the app's `app.scss` has its own `prefers-color-scheme: dark` copy of the dark tokens, delete it; keep only app-specific variables in such a block.

## unreleased — useHandyTheme gains followSystem(), from scripter4

`followSystem()` forgets the stored theme choice and goes back to following
the OS, as on a first visit. scripter4's settings "reset to defaults" uses
it. Nothing to do for an app that doesn't need it.

## unreleased — Firmer light glass and a blurred drawer backdrop, from onboardingv4

`.glass-light` is `rgba(241, 244, 247, 0.94)` instead of 0.8, so a light bar
over a capped content column no longer shows the column's edge as a step.
`.q-drawer__backdrop` gets the dialogs' 4px blur. Both were onboardingv4's
own rules.

- Consumer action: If the app's `app.scss` re-declares `.glass-light` with the 0.94 background or blurs `.q-drawer__backdrop`, delete those rules; the kit has them now.

## unreleased — Kit-label resolvers must hand back the {label} and {value} slots, from scripter4

The kit fills `{label}` and `{value}` in after the resolver returns. A
vue-i18n `t("kit.increase")` called without them blanks the slot, so
"Increase {label}" was announced as "Increase ". The README's example
resolver did exactly that; it now passes the slots through.

- Consumer action: If the app's kit-label resolver calls vue-i18n's `t()` without the slots as named values (a bare `t(path)`, or `t(path, fallback)` as the old README example did), pass `{ label: "{label}", value: "{value}" }` so they survive (see README §15).

## unreleased — The kit is self-contained: global CSS, Quasar setup and build fixes moved into the folder

Everything an app used to copy out of brand-ux by hand now lives inside the
kit. That includes the global stylesheet (`styles/kit.scss`), the boot-time
Quasar setup (`install.ts`), the build fixes (`vite.ts`) and the peer list
(`kit.json`). Internal imports are relative, so the `@` alias is no longer
needed for the kit to build.

- Consumer action: In `src/css/app.scss`, replace the sections that now live in `styles/kit.scss` (tokens, CJK fallback, dark mode, `.section-dark`/`.section-light`, base, typography, annotation chip, toast skin, layout, glass, scrollbars, slider room, Quasar re-skins, motion) with `@use "../components/handy/styles/kit";` as the file's first rule. Before deleting a section, diff it against `styles/`. Anything the app changed or added is either app-specific (keep it below the `@use`) or an upstream candidate (report it and don't drop it silently).
- Consumer action: Replace the icon map, the `QSlider`/`QRange` prop defaults and the `Notify.setDefaults` position watcher in the app's boot files with one boot file that calls `installHandyKit({ labels })` from `src/components/handy/install`. `labels` is the app's kit-label resolver, if it has one. Keep everything else in those boot files.
- Consumer action: In `quasar.config.ts`, call `handyViteConfig(viteConf, { dev: ctx.dev })` (from `./src/components/handy/vite`) inside `build.extendViteConf`. Then remove what it replaces: the `/^uplot$/` alias, the `vue-i18n` `optimizeDeps.exclude` and `manualChunks` fix, and `vueOptionsAPI: true` (it now sets `__VUE_OPTIONS_API__` itself).
- Consumer action: Install every peer dependency that `npm run kit -- pull` reports as missing or out of range (the list is in `kit.json`).
- Consumer action: Add `"src/components/handy/"` to `ignorePatterns` in the app's formatter config (`oxfmt.config.ts`), with the comment "byte-exact mirror of brand-ux — reformatting means drift".

## unreleased — HPeekCarousel no longer leaks its page through document listeners

vue3-carousel (0.17 to 0.19) put `animationstart`/`animationend` listeners on
`document` and never removed them, so every unmounted carousel stayed
reachable. The carousel now sets `ignoreAnimations: true`. Nothing changes
for the host.

## b02c1bf — Help tip: a tap locks it, and the tip only speaks when locked

The foot of a help tip now appears only while the tip is locked, and touch
skips the hover preview.

- Consumer action: The kit-label keys `tipPin` and `tipClose` are gone. Remove them from any kit-label translations the app has. None of scripter4, onboardingv4 or handy-index translates them, so no rename is needed there.
- Consumer action: An app that translates kit labels adds `tipLocked` ("Locked — Esc or click outside to close") and `tipLockedTouch` ("Locked — tap outside to close").
- Consumer action: An app that calls `usePinnableTip` directly drops `overflows`/`measure`, which no longer exist. The composable gains `coarse` and `notePointer`.

## b02c1bf — One completion animation for the whole system (HSuccessMark)

`HSuccessMark` is the system's single "done" animation, and `HSuccessMoment`
draws it by default.

An app with its own drawn "done" mark should switch to `HSuccessMark`. (onboardingv4's `WifiConnectStages.vue`, where the mark came from, already uses it.)

## b02c1bf — Connected indicator: a third state, connecting (HConnectedDot)

`HConnectedDot` takes `state="connected" | "connecting" | "offline"` and can be
pressable (`clickable`). The `live` boolean still works.

- Consumer action: An app that translates kit labels adds `connected` ("Connected"), `connecting` ("Connecting") and `offline` ("Offline").
- Consumer action: Where the app shows its own spinner beside the dot while pairing, drop the spinner and use `state="connecting"`. A hand-rolled "tap the dot to reconnect" affordance can become `clickable`.

## 8b909ff — HSectionCard marks expert controls

- Consumer action: An app that translates kit labels adds `expert` ("Expert").
