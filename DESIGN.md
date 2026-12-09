---
name: "Thrive – Devon and Cornwall"
description: "Community events staged like a product launch: deep forest panels, glowing draw linework, mint paper and one amber action."
colors:
  sun: "#f6a821"
  sun-hi: "#ffd24a"
  leaf: "#2f9e57"
  leaf-ink: "#1b6e3c"
  sprout: "#8ccf4d"
  forest-950: "#061c15"
  forest-900: "#0a271e"
  forest-800: "#0d3327"
  forest-700: "#15493a"
  ink: "#0c2a20"
  ink-2: "#44594f"
  paper: "#f2f6ef"
  white: "#ffffff"
  frost: "#eef5f0"
  mist: "#a9c4b7"
  mist-2: "#7f9c8f"
  hair-dark: "rgba(169, 196, 183, 0.2)"
  hair-light: "rgba(12, 42, 32, 0.14)"
  error: "#b4321f"
  error-ink: "#a12c1b"
typography:
  display:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "96px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "72px"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "34px"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "34px"
    fontWeight: 750
    lineHeight: 1.5
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\" 1"
  lede:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.38
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    lineHeight: 1.5
  button:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.005em"
  caption:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  wordmark:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "22px"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.04em"
rounded:
  field: "14px"
  tile: "22px"
  pill: "999px"
spacing:
  control-gap: "8px"
  heading-gap: "18px"
  field-stack: "22px"
  tile-pad: "28px"
  lede-gap: "36px"
  gutter-min: "20px"
  panel-y-min: "72px"
  panel-y-max: "140px"
  nav-height: "52px"
  container: "1120px"
components:
  button-primary:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.forest-950}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.sun-hi}"
  button-forest:
    backgroundColor: "{colors.forest-800}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 30px"
    height: "52px"
  button-forest-hover:
    backgroundColor: "{colors.forest-700}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.frost}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  button-ghost-hover:
    textColor: "{colors.sprout}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "48px"
  input-focus:
    backgroundColor: "{colors.white}"
  input-on-forest:
    backgroundColor: "rgba(238, 245, 240, 0.07)"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "48px"
  segmented-on-forest:
    backgroundColor: "rgba(238, 245, 240, 0.08)"
    textColor: "{colors.mist}"
    rounded: "{rounded.pill}"
    padding: "4px"
  segmented-on-forest-selected:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.forest-950}"
    rounded: "{rounded.pill}"
    height: "40px"
  segmented-on-light:
    backgroundColor: "rgba(12, 42, 32, 0.06)"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "4px"
  segmented-on-light-selected:
    backgroundColor: "{colors.forest-800}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "40px"
  nav:
    backgroundColor: "rgba(6, 28, 21, 0.78)"
    textColor: "{colors.frost}"
    height: "52px"
  partner-slot:
    backgroundColor: "rgba(238, 245, 240, 0.04)"
    textColor: "{colors.frost}"
    rounded: "{rounded.tile}"
    padding: "22px 26px"
  partner-slot-hover:
    backgroundColor: "rgba(246, 168, 33, 0.07)"
  ticket:
    backgroundColor: "{colors.forest-950}"
    textColor: "{colors.frost}"
    rounded: "{rounded.tile}"
    padding: "28px"
  note:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.field}"
    padding: "14px 18px"
  text-link-on-forest:
    textColor: "{colors.sun-hi}"
    height: "44px"
---

# Design System: Thrive – Devon and Cornwall

## Overview

**Creative North Star: "Draw Day"**

Thrive's events are presented the way a phone launch presents its hero device. The flagship object (a tournament draw, a court drawn to scale) sits centre stage on deep night forest, lit from within by leaf greens and an amber sun, and the page moves through full-bleed panels that each carry one idea. The tone is launch-night confident and warm: huge, heavy headlines, short plain sentences, pill buttons, and a single amber action per panel. The light in the system is literal. Greens and amber appear as glowing linework, soft radial light pools and a sun dot, never as paint on large surfaces.

Density is low and the rhythm is theatrical: dark panel, light panel, dark again, with generous vertical padding so each panel reads as its own scene. Light panels are mint paper or white and carry the practical content (formats, the entry form, about); dark panels carry the moments (the draw, the venue, the partner draw). Imagery is drawn geometry only: bracket lines, the court, the sprout mark, a small shuttlecock. There is no photography in the system yet, and nothing stands in for it.

Two decisions in the direction contract landed differently in the build, and the build is the record. The wordmark is set in self-hosted Figtree at weight 850, not in a system grotesque. The dark panel ground is deeper than the contract's sketch: Night Forest for panels, with the contract's forest value kept as Forest Ink for text on light.

**Key Characteristics:**
- Full-bleed panels alternating Night Forest and Mint Paper or white, one idea each, centred.
- One typeface (Figtree, variable 300 to 900) carrying every voice, with hierarchy from weight and tight tracking.
- Greens and amber behave as light: glowing 1.8px linework, radial light pools, a sun dot.
- One filled amber pill per panel: the action that panel exists for.
- Fully rounded controls, 14px fields, 22px tiles for objects set down on a panel.
- Flat tonal surfaces with hairlines; real shadows only under the court and the entry ticket.
- One authored motion moment: the draw draws itself in once, then the leaves and shuttlecock fade up.

## Colors

A night-forest ground with mint paper, lit by two greens and an amber sun, with every grey tinted green.

### Primary
- **Amber Sun** (#f6a821): The action colour. Fills the one call-to-action pill per panel ("Enter the draw", "Open in email", the nav's "Enter"), the skip link, the champion's sun dot in the draw, and the 2px focus outline everywhere. Text on it is always Night Forest.
- **Sunrise Gold** (#ffd24a): Amber's lit state and highlight. Hover fill for sun pills, the user's own route through the draw, the "Your name" slot label, the ticket title, partner text links, TBC values in fact lists, the court's serve arcs and player dot, and text selection.

### Secondary
- **Leaf Green** (#2f9e57): The mark's deep leaf. On light surfaces it is a stroke colour only: field focus border, caret, focus halo. It is never text on paper or white (3.1:1).
- **Deep Leaf** (#1b6e3c): The text-safe green for links on light panels.
- **Sprout** (#8ccf4d): The mark's light leaf and the colour of glowing linework on forest: bracket lines, partner draw lines, light pools, links in fine print on forest, the ghost pill's hover.

### Neutral
- **Night Forest** (#061c15): The page ground and the dark panels; the ticket surface; text on amber.
- **Evening Forest** (#0a271e): The second dark step, used for a dark panel that needs to read apart from its neighbours (the venue).
- **Pine** (#0d3327): The forest pill fill, the selected segment on light, and the mark's stem on light surfaces.
- **Lit Pine** (#15493a): Pine's hover state and the scrollbar thumb.
- **Forest Ink** (#0c2a20): Primary text on light panels.
- **Lichen Grey** (#44594f): Secondary text on light panels: ledes, hints, legends, footer copy.
- **Mint Paper** (#f2f6ef): Light panels, the footer, light fields and inline notes.
- **White** (#ffffff): The second light panel (the entry form) and a focused field's fill.
- **Frost Mint** (#eef5f0): Text and outlines on forest; the selected segment on forest.
- **Morning Mist** (#a9c4b7): Secondary text on forest: ledes, addresses, fact labels, fine print.
- **Low Mist** (#7f9c8f): Tertiary text on forest: the draw caption and open-slot labels.
- **Hairline on Forest** (rgba(169, 196, 183, 0.2)): Dividers and borders on dark: the nav's bottom edge, fact rows, the ticket body.
- **Hairline on Paper** (rgba(12, 42, 32, 0.14)): Dividers and borders on light: field strokes, spec rows, the footer.

### State
- **Brick** (#b4321f): The invalid field's border and its 4px halo.
- **Deep Brick** (#a12c1b): Error message text, which names the problem and the fix.

### Named Rules
**The One Amber Action Rule.** Each panel has at most one filled amber pill, and it is the action the panel exists for. The nav's compact "Enter" pill is the only standing exception. Everything else that wants emphasis uses Sunrise Gold as text or line, not a second amber fill.

**The Light, Not Paint Rule.** Sprout, Leaf Green and the two ambers appear on forest as emitted light: glowing linework, the sun dot, highlighted text, and radial pools or tints at 16% opacity or less. They never fill a panel, tile or card. The court's in-play and serve-box overlays are the one data exception.

**The Tinted Grey Rule.** No neutral is a true grey. Secondary text is Lichen Grey on light and Morning Mist on forest, both pulled toward the forest hue.

## Typography

**Display Font:** Figtree (with -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif)
**Body Font:** Figtree (same stack)

**Character:** A single friendly geometric grotesque, self-hosted as a variable font (weights 300 to 900, Latin and Latin Extended subsets). It sets heavy and tight at the top of the scale for launch-night confidence and relaxes to plain, open text below, so the voice stays warm and direct rather than corporate.

### Hierarchy
- **Display** (800, clamp(64px, 12vw, 96px), 1): The hero line only ("Game on."). One per site.
- **Headline** (750, clamp(40px, 6.4vw, 72px), 1.04): One per panel, balanced across lines, with 18px below it.
- **Title** (750, clamp(26px, 3.2vw, 34px), 1.1): Sub-headings inside a panel, such as the format rule title. Partner slot headings use the same voice at clamp(22px, 2.4vw, 28px); the ticket title at 22px.
- **Figure** (750, clamp(24px, 3vw, 34px), tabular numerals): Measurements in spec rows, set with tabular figures so columns align.
- **Lede** (500, clamp(19px, 2.1vw, 24px), 1.38): The sentence under a headline, capped at 32em. The hero's sub line is a heavier variant (550, clamp(19px, 2.3vw, 26px), 1.3, capped at 24em) in Frost Mint.
- **Body** (400, 17px, 1.5): Running text and rule copy (rule paragraphs at 19px), measures held near 34em.
- **Label** (650, 15px): Field labels. Segmented options use 15px at 600; pills use the Button style (600, 17px; 18px on large pills).
- **Caption** (400, 13 to 14px): Fine print, hints, legends, nav links, footer copy.
- **Wordmark** (850, 22px, 1): "thrive", always lowercase, beside the sprout mark.

### Named Rules
**The One Family Rule.** Figtree carries every voice from the 96px display to the 13px caption. Hierarchy comes from weight steps (450, 500, 550, 600, 650, 750, 800, 850) and size, never from a second face or a system display font.

**The Tracking Ladder Rule.** Tracking tightens as size grows: -0.04em for the display and wordmark, -0.03em for headlines, -0.02em for titles and figures, effectively zero for body. Nothing goes tighter than -0.04em.

**The One Gradient Rule.** Gradient type appears exactly once: the hero display line, filled sprout to lime to Sunrise Gold to Amber Sun at 100 degrees. It is a launch-night brand moment earned by the owner's pinned Apple-style reference, not a heading style. Headlines, titles and every repeated element are solid colour.

## Layout

Every section is a full-bleed panel. Content sits in a centred container (up to 1120px) with side gutters of max(5vw, 20px) and vertical padding of clamp(72px, 11vw, 140px), dropping to 72px on phones. The hero runs tighter at the top (clamp(28px, 4vw, 56px)) so the draw fills the first viewport under a 52px sticky nav.

Panels that present one object are centred single columns: headline, lede, a control, then the object at its own maximum width (the draw up to 1080px, the court up to 980px, spec rows up to 880px, rule copy up to 640px). Panels that pair a heading with practical content split into two columns: the entry panel at 5fr to 6fr with a sticky heading column (stuck at the nav height plus 32px), the venue at 1fr to 1.1fr aligned to the bottom. The partner draw is a three-track grid: slots, connecting bracket lines, and the sun.

Spacing rhythm: 18px from headline to lede, 36px from lede to the panel's content, 22px between form rows, 8px inside control groups. Panel order alternates dark and light; when two light panels meet, they step Mint Paper to White.

Responsive behaviour: at 900px two-column panels stack and the partner draw's lines are replaced by a single glowing stem into the sun; at 760px the nav links fold into a full-width menu under the bar; at 640px spec rows go from four columns to two, paired fields stack, and the draw redraws vertically when its own width falls under 640px.

### Named Rules
**The One Idea Per Panel Rule.** A panel carries one headline and one idea. If a second idea needs a headline, it needs a new panel.

**The Alternation Rule.** Panels alternate forest and light. Two light panels in a row step Mint Paper to White; two dark steps use Night Forest then Evening Forest, so every seam reads.

## Elevation & Depth

A hybrid. Surfaces are flat and separated by tone (forest against paper, paper against white) and by hairlines. Two objects that are "set down" on a panel, the court and the entry ticket, get real lifted shadows with a long offset and a soft, negatively spread blur. Separately, glows appear on drawn linework and the sun; these read as emitted light in the world, not as elevation. The nav is the one translucent surface: Night Forest at 78% with a saturate and blur backdrop, so content passes beneath it.

### Shadow Vocabulary
- **Court lift** (`box-shadow: 0 24px 60px -24px rgba(12, 42, 32, .45), 0 4px 14px rgba(12, 42, 32, .12)`): The court figure resting on Mint Paper.
- **Ticket lift** (`box-shadow: 0 30px 60px -30px rgba(6, 28, 21, .6)`): The entry ticket resting on White.
- **Focus halo** (`box-shadow: 0 0 0 4px rgba(47, 158, 87, .18)`; on forest `rgba(246, 168, 33, .18)`): A focused field's state, paired with a border colour change.
- **Error halo** (`box-shadow: 0 0 0 4px rgba(180, 50, 31, .12)`): An invalid field.
- **Line glow** (SVG Gaussian blur of 4.5 merged under the stroke; `drop-shadow(0 0 4px rgba(140, 207, 77, .5))` on partner lines): Glowing bracket linework.
- **Leaf glow** (`drop-shadow(0 0 10px rgba(140, 207, 77, .35))`): The two leaves of the draw's final.
- **Sun halo** (radial gradient of Sunrise Gold from 50 to 75% opacity to transparent): The sun dot in the draw, the mark and the partner draw.

### Named Rules
**The Glow Is Light Rule.** A glow belongs only to drawn linework, the leaves and the sun. It never goes on a pill, field, tile or card, and it never stands in for elevation.

**The Lifted Object Rule.** An offset shadow means a physical object set onto the panel (the court, the ticket), and that object takes no border. Everything else stays flat and separates by tone and hairline.

**The Light Pool Rule.** A dark panel may carry one or two soft radial light pools from Sprout, Leaf Green or Amber Sun at 16% opacity or less, anchored behind its subject (under the draw's sun, behind the partner sun) or rising from an edge. Pools never appear on light panels.

## Shapes

Three corner values carry everything. Controls are full pills (999px): buttons, segmented controls, the field that sits beside a pill, the slots in the draw. Fields on light panels and inline notes are gently rounded (14px). Objects set down on a panel are larger tiles (22px): the court, the ticket, the partner slots. Dividers are 1px hairlines; fact and spec rows are open lists ruled by hairlines rather than boxes. Linework is 1.8px with round caps and joins; the user's own route is 2.6px. Focus outlines take a 6px radius so they follow the shapes they surround.

The sprout mark (two leaves, a stem, an amber sun dot rising between them) is the system's one organic form, and the draw's final echoes it: two leaves growing from the semi-final lines into the sun.

### Named Rules
**The Pill-or-Tile Rule.** A control is a pill; a set-down object is a 22px tile; a light field is 14px. A field placed beside a pill becomes a pill so the pair reads as one control.

## Components

### Buttons
Confident, round and tactile: every action is a pill that presses in slightly.
- **Shape:** Fully rounded (999px), 44px minimum height, 10px by 24px padding; large pills are 52px with 14px by 30px padding and 18px text.
- **Primary (sun pill):** Amber Sun fill, Night Forest text, Button type. Hover lights to Sunrise Gold.
- **Forest pill:** Pine fill, White text, used for a submit action on a light panel; hover to Lit Pine.
- **Ghost pill (on forest):** Transparent with a Frost Mint outline at about half opacity and Frost Mint text; hover turns outline and text to Sprout.
- **Hover / Focus / Active:** Colour transitions over 250ms on the system ease-out; active scales to 0.97; keyboard focus is a 2px Amber Sun outline offset 3px.

### Segmented Control
The draw picker, repeated in three places and kept in sync: choosing a category anywhere changes it everywhere.
- **Style:** A pill track (4px inner padding, inset 1px hairline ring) holding four equal segments of 40px. On forest the track is Frost Mint at 8%; on light it is Forest Ink at 6%.
- **State:** On forest the selected segment fills Frost Mint with Night Forest text; on light it fills Pine with White text. Unselected labels are Morning Mist (forest) or Lichen Grey (light) and brighten on hover. Fill and colour transition over 300ms.

### Cards / Containers
- **Partner slot:** A 22px tile on forest with a Frost Mint 4% fill and a 1px Sprout border at 40%, heading, one line of Morning Mist copy and a text link. Hover or focus-within turns the border Amber Sun and tints the fill amber at 7%.
- **Entry ticket:** A Night Forest 22px tile with 28px padding and the ticket lift, rising 14px into place over 600ms. Inside, the prepared message sits in a 14px inset with a Frost Mint 6% fill and a dark hairline.
- **Note:** A Mint Paper inline note with 14px corners and 14px by 18px padding, for TBC notices beside a form.
- **Shadow Strategy:** Flat by default; see the Lifted Object Rule.

### Inputs / Fields
- **Style (light):** Mint Paper fill, 1px Hairline on Paper stroke, 14px corners, 48px minimum height, 17px text at 500, Leaf Green caret. Placeholder text is a mid lichen tone that holds 4.9:1 on paper.
- **Style (on forest):** A pill with Frost Mint 7% fill, a mist stroke at 35%, White text and a Sunrise Gold caret, paired directly with a sun pill.
- **Focus:** Light fields turn White with a Leaf Green border and focus halo; forest fields brighten to 10% with an Amber Sun border and amber halo.
- **Error:** Brick border and error halo, with a Deep Brick message below in 14px at 600 that says what to add.
- **Labels:** Label type in Forest Ink above the field; "Optional" set inline in Lichen Grey at 500.

### Navigation
- **Style:** A sticky 52px bar of Night Forest at 78% with a saturate(180%) blur(20px) backdrop and a dark hairline under it. Sprout mark and lowercase wordmark on the left; 14px links in Frost Mint at 82% on the right, brightening to white on hover; a sun pill "Enter" at the end. Its compact size (32px) is under the 44px target and is not a size to reuse.
- **Mobile:** Below 760px the links fold behind a two-line menu button (44px) that rotates 90 degrees when open; the menu drops as a full-width Night Forest sheet at 97% with 24px links ruled by hairlines.

### Text Links
- **On forest:** Sunrise Gold, 16px at 650, 44px tall, followed by a small drawn chevron that slides 4px right on hover while the text underlines.
- **In copy:** Inherit the text colour with a 1px underline at 0.22em offset; on light panels emphasised links use Deep Leaf, in fine print on forest they use Sprout.

### The Glowing Draw (signature)
The flagship object: a knockout bracket drawn in glowing Sprout lines on Night Forest, eight pill slots feeding two semi-finals, and a final drawn as two leaves (Leaf Green and Sprout) growing into an Amber Sun labelled with the category's champion. The first slot is the visitor's: a Sunrise Gold pill reading "Your name" with a small shuttlecock resting on it. Typing a name fills the slot live and draws the visitor's route to the final in Sunrise Gold. Choosing a category relights the whole draw (a 700ms fade up from blurred). On first load the lines draw themselves in over 1.4s with a short stagger, then the leaves (1s at 0.9s) and the shuttlecock (0.8s at 1.3s) fade up. Under 640px of width the bracket turns vertical. Illustrative state is always labelled as such in the caption.

### The To-Scale Court (signature)
A badminton court seen from above, drawn to scale on a dark green mat (#174f31) and floor (#1d6a3e) with near-white lines (#f4f8f2) and a dotted net. Choosing a format lights the area in play in a translucent sprout and the serve box in dashed Sunrise Gold, with a serve arc that draws itself in once as the court scrolls into view. A plain-language rule and a four-column spec row sit beneath it.

### Fact Rows
Open definition lists ruled by hairlines: a 14 to 15px label in the panel's secondary text colour, and a large, heavy value (650 to 750). Unknown facts read "TBC" in Sunrise Gold and are never filled with invented values.

## Do's and Don'ts

### Do:
- **Do** stage the event's real object (the draw, the court) as the centre of a forest panel, the way a launch stages its product.
- **Do** keep exactly one filled Amber Sun pill per panel, with the nav's "Enter" as the only standing exception.
- **Do** draw linework at 1.8px with round caps and the Sprout glow, and draw the visitor's own path in Sunrise Gold at 2.6px.
- **Do** theme every browser surface from the palette: 2px Amber Sun focus outline at 3px offset, Sunrise Gold selection with Night Forest text, a Leaf Green caret on light and Sunrise Gold on forest, a Lit Pine scrollbar thumb on Night Forest.
- **Do** give pills, fields and text links a minimum height of 44px (48px for fields, 52px for large pills).
- **Do** show unknown facts as "TBC" in Sunrise Gold, and label illustrative content as illustrative.
- **Do** honour reduced motion: drawn lines appear complete, fades appear at rest, smooth scrolling turns off.
- **Do** use Deep Leaf (#1b6e3c) when green text is needed on a light panel.

### Don't:
- **Don't** use gradient text anywhere except the hero display line.
- **Don't** put a glow on a pill, field, tile or card, and don't use an offset shadow on anything but a set-down object.
- **Don't** fill a panel, tile or card with Sprout, Leaf Green or Amber Sun; they are light, not paint.
- **Don't** set Leaf Green (#2f9e57) as text on Mint Paper or White.
- **Don't** add a second typeface or use a system font as the display voice.
- **Don't** place a label or eyebrow above a heading; the headline carries itself.
- **Don't** add scroll-triggered entrances to sections; motion belongs to the draw's one authored moment and the court's serve arc.
- **Don't** use pure greys for text or borders; use the forest-tinted neutrals.
