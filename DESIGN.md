---
name: Alex Morgan Portfolio
description: A close reference study of a compact coral portfolio and long-form case-study system.
colors:
  white: "#ffffff"
  soft: "#f5f5f5"
  coral: "#ff745c"
  ink: "#000000"
  gray: "#a6a6a6"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(3.4rem, 6.3vw, 5.7rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Karla, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  sm: "12px"
  md: "20px"
  lg: "32px"
spacing:
  sm: "10px"
  md: "24px"
  lg: "48px"
components:
  reference-link:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "Karla, 16px, 700"
    rounded: "{rounded.sm}"
    padding: "12px 16px"

# Design System: Alex Morgan Portfolio

## Overview

**Creative North Star: "The Compact Coral Portfolio"**

The current surface is a direct visual study of the supplied reference's observable grammar: a white full-bleed canvas, a compact 103px header, an animated rounded manifesto, a contained moving process strip, two rows of three equal rounded work cards, a quiet three-entry background timeline/footer, and a matching Contact page. It preserves the reference's pacing and interaction character while keeping identity, copy, project concepts, and media original.

The visual language uses Karla for controls and metadata, Newsreader as a restrained open display substitute for the reference face, black text, #a6a6a6 rules, #f5f5f5 card shells, and coral as the single surface-level color. Rounded 12px utility links, 48px hero corners, and 32px work containers create the tactile Framer-like edge system. The hero uses a slow animated gradient/light field and the process ticker is a bordered 36px frame inside an 84px rhythm slot.

**Key Characteristics:**
- White and coral-to-lilac page-level contrast
- Compact raised utility links
- Coral-to-lilac animated manifesto with expressive italic display copy
- Bordered, clipped infinite process marquee
- Two rows of three rounded media cards with cursor-responsive tilt and layered media drift
- Four compact navigation actions: Work, About, Resume, Contact
- Three-entry background timeline and contact-aware footer
- Long-form case-study pacing with coral principle block

## Colors

The palette is intentionally minimal: white and soft gray carry the canvas and card shells, black carries text, gray carries rules, and coral owns the manifesto, principle surfaces, and motion accents.

### Primary
- **Coral** (#ff745c): Manifesto panel, principle block, hover gradient, and focus signal.

### Neutral
- **White** (#ffffff): The full-page canvas.
- **Soft Gray** (#f5f5f5): Raised work-card shells.
- **Black** (#000000): Main text and headings.
- **Rule Gray** (#a6a6a6): Utility link borders and structural rules.

### Named Rules
**The Single Accent Rule.** Keep every page on one coral accent. Let white space and black type do the rest.

## Typography

**Display Font:** Newsreader (variable optical sizing; italic reserved for manifesto/emphasis), with Georgia fallback
**Body Font:** Karla (with Arial fallback)
**Label/Mono Font:** NB Architekt Regular when available, with Arial fallback.

**Character:** The display face supplies a warm, restrained editorial italic rather than a cursive gesture. Karla keeps controls, metadata, experience rows, and case-study copy compact, tactile, and legible.

### Hierarchy
- **Display** (400, clamp 3.6rem–7.5rem, 0.9 line-height): Home introduction and major portfolio statements.
- **Headline** (400, clamp 2.7rem–5.6rem, 0.92 line-height): Case-study section ideas and principles.
- **Title** (400, clamp 2.1rem–4.6rem, 0.92 line-height): Project row titles.
- **Body** (400, 13–16px, 1.5–1.6 line-height): Summaries, context, and explanatory copy; keep measures comfortably readable.
- **Label** (400, 9–10px, 0.13em tracking, uppercase): Metadata, section labels, and the small navigation layer.

### Named Rules
**The Two-Voice Rule.** Serif names the idea; sans-serif explains the system around it.

## Layout

The homepage is measured at a 1440px reference viewport: 48px outer padding, a 103px header, a 1344px animated rounded manifesto at 382px tall, an 84px process strip containing a 36px bordered ticker, and a 1344px three-column work grid repeated across two rows at 353px per card. Work cards use 10px gaps, 12px inner padding, and 32px outer radii. At 810px and below, the reference uses 48px outer gutters, a 382px hero, an 84px ticker slot, and 395px stacked cards.

Case studies use a 1152px content frame, a compact intro, a large rounded media region, centered challenge and principle moments, then long-form timeline and closing sections. The page remains content-first if animation is unavailable.

## Elevation & Depth

Depth comes from raised card shells, 1px gray borders, a 6px inset bottom shadow on utility links, animated light fields and rings inside the hero, and a small black hover shadow on the inner media window. The page itself stays flat and white.

### Shadow Vocabulary
- **Utility link** (`inset 0 -6px 0 #a6a6a6`): Gives the header links the reference's tactile button edge.
- **Media hover** (`0 4px 16px rgba(0,0,0,.14)`): Deepens the inner working-model window on hover.

## Shapes

The system uses three radius levels: 12px for utility links, 20px for inner media and captions, and 32px for work cards and major coral panels. The consistent radius language is a core part of the reference match.

## Components

### Navigation
- **Style:** Raised black-on-white Karla links with 12px corners, gray border, and inset bottom edge.
- **Hover / Focus:** Links lift slightly and gain a soft black shadow; keyboard focus uses a coral outline.
- **Mobile:** The brand sits above the four compact actions so Work, About, Resume (pending), and Contact remain readable at narrow widths.

### Experience & Footer
- **Style:** A quiet ruled three-row timeline sits below the selected work, followed by a compact footer with placeholder contact information and a back-to-top action.
- **Behavior:** Rows remain readable and editable as sample content; the footer returns the visitor to the top without competing with the work.

### Contact Page
- **Style:** Reuses the rounded animated coral/lilac hero language, restrained Newsreader display type, bordered contact panel, and the global footer.
- **Behavior:** `/contact` is a first-class route with explicit placeholder contact destinations until verified links are supplied.

### Work Cards
- **Style:** Three equal 353px rounded containers with 12px inner padding, soft gray shell, and a media region with a 20px inner radius.
- **Rest:** The project label is represented by a centered raised pill, matching the reference's card action treatment.
- **Hover:** The card tilts by roughly 1 degree, shifts to a coral-to-gray gradient, and the inner window scales subtly with a deeper shadow.
- **Entrance:** Cards rise in a short stagger after the hero copy, while case-study sections reveal in a slower vertical stagger.

### Case Study Sections
- **Anatomy:** Compact intro, large rounded media, centered argument blocks, a coral principle panel, timeline media, and closing notes.
- **Behavior:** Initial page sections enter in a measured vertical stagger; reduced-motion users see the content immediately.

## Do's and Don'ts

### Do:
- **Do** keep the compact header, animated manifesto, marquee, and three-column/two-row work topology intact.
- **Do** preserve the 12px / 20px / 32px radius scale.
- **Do** replace synthetic demo content and CSS media art with verified identity, work, and imagery before launch.
- **Do** preserve a visible reading path when motion is unavailable.

### Don't:
- **Don't** turn the homepage back into a tall row-based work list.
- **Don't** introduce a second accent color.
- **Don't** present placeholder project roles, outcomes, or contact links as real evidence.
- **Don't** let animation delay access to the underlying case-study content.
