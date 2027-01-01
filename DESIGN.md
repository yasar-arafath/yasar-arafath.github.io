---
name: Yasar Arafat Portfolio
description: An engineer-led bilingual portfolio with a hand-lettered identity and input-derived research imagery.
colors:
  paper: "#f6f4ef"
  ink: "#261f29"
  secondary: "#605963"
  rule: "#cfcac5"
  tint: "#eae6df"
  tab: "#ff956b"
  plate: "#221b28"
  plot-text: "#f3e9e4"
  accent: "#923619"
  dark-paper: "#221f25"
  dark-ink: "#f8f2ed"
  dark-secondary: "#c9bdc8"
  dark-rule: "#59515a"
  dark-tint: "#302a32"
  dark-accent: "#ffab84"
  plate-rule: "#514453"
  sample-border: "#766978"
  sample-active: "#ffb48d"
  sample-ink: "#251c26"
  notes-ink: "#2c1c25"
  plot-speckle: "#554351"
  trace: "#ff9d70"
  selection: "#ffb896"
  selection-ink: "#281a22"
  dark-wordmark: "#ffd2ba"
  preview-paper: "#e6dfd9"
typography:
  display:
    fontFamily: "Bricolage, 'Yu Gothic', Meiryo, sans-serif"
    fontSize: "clamp(3.3rem, 7.65vw, 7rem)"
    fontWeight: 760
    lineHeight: 0.94
    letterSpacing: "-.04em"
    fontVariation: "'wdth' 96"
  headline:
    fontFamily: "Bricolage, 'Yu Gothic', Meiryo, sans-serif"
    fontSize: "clamp(2rem, 3.3vw, 3.15rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-.04em"
  title:
    fontFamily: "Bricolage, 'Yu Gothic', Meiryo, sans-serif"
    fontSize: "clamp(1.37rem, 2vw, 1.95rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-.04em"
  body:
    fontFamily: "'Public Sans', 'Yu Gothic', Meiryo, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  label:
    fontFamily: "'Public Sans', 'Yu Gothic', Meiryo, sans-serif"
    fontSize: ".85rem"
    lineHeight: 1.6
  mono:
    fontFamily: "Consolas, 'SFMono-Regular', monospace"
    fontSize: ".75rem"
rounded:
  field: "2px"
  control: "3px"
  dot: "50%"
spacing:
  gutter: "clamp(1.05rem, 4.8vw, 5rem)"
  half: ".5rem"
  one: "1rem"
  one-and-half: "1.5rem"
  two: "2rem"
  three: "3rem"
  section: "clamp(2.7rem, 5vw, 5.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: ".58rem 1rem"
  button-primary-hover:
    backgroundColor: "{colors.tab}"
    textColor: "{colors.ink}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: ".55rem .7rem"
  filter-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: ".38rem .85rem"
  filter-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  sample-option:
    backgroundColor: "transparent"
    textColor: "{colors.plot-text}"
    rounded: "{rounded.control}"
    padding: ".4rem .84rem"
  sample-selected:
    backgroundColor: "{colors.sample-active}"
    textColor: "{colors.sample-ink}"
  project-index-selected:
    backgroundColor: "{colors.tab}"
    textColor: "{colors.ink}"
    padding: ".85rem .8rem"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: ".45rem"
    width: "40px"
  ink-link:
    textColor: "{colors.ink}"
  contents:
    textColor: "{colors.ink}"
    padding: ".7rem 0"
---

# Design System: Yasar Arafat Portfolio

## Overview

The current portfolio puts engineering work and inspectable project results ahead of promotional language. Warm paper, plum-black type, a peach experiment sheet, and a dark plotting surface give the work a distinct physical character. Large Bricolage headings establish hierarchy; body text and controls remain compact and direct.

The identity is one hand-lettered full-name SVG wordmark, with a related initial used for the favicon. It is an asset, not a handwriting font or a pattern to repeat through headings. The signature research treatment combines an input-derived contour image with a speckled plotting field, native sample choices, and an input/reference/generated thumbnail strip. This records the implemented replacement design; it does not preserve the rejected prior palette or typography.

**Key Characteristics:**
- Engineer-led copy and direct links to work, source, and experience.
- Warm paper and peach against a dark plum plotting surface.
- One hand-lettered identity with bold variable sans-serif headings.
- Native controls, ruled indexes, and measured reading columns.

## Colors

The frontmatter contains the extracted palette; use its names to distinguish semantic interface roles from the research viewer's fixed colors.

### Primary

**Warm rust (`accent`)** marks link hover and keyboard focus. Dark mode substitutes a pale peach accent. **Peach (`tab`)** gives the experiment notes and selected project index a clear common emphasis. Primary form buttons instead use ink fill with paper text and change to peach on hover.

### Neutral

**Warm paper (`paper`)** is the reading canvas; **plum ink (`ink`)** carries headings and primary text. **Secondary** supports dates, descriptions, and navigation. **Rule** divides reading sections and lists; **tint** supplies quiet supporting surfaces. The six `dark-*` semantic colors replace their light equivalents under the root dark theme. The wordmark has its own pale peach dark-mode treatment.

The research plate remains dark across both themes. Its plot text, speckle, borders, orange trace key, and sample-state colors are fixed illustration/control roles. The enhanced project preview also keeps a fixed warm image background. Preserve original project image colors rather than tinting screenshots to match the UI.

**The Semantic Canvas Rule.** Shared reading surfaces use semantic custom properties; the research plate retains its own fixed palette in either theme.

## Typography

**Display:** self-hosted Bricolage variable font, declared for weights 400?800. **Body:** self-hosted Public Sans at weight 400. Both stacks fall back to Yu Gothic, Meiryo, and sans-serif for Japanese. **Technical identifiers:** Consolas, SFMono-Regular, monospace.

The homepage name uses the display role with a width variation. Other first-level headings use a separate fluid scale (3.4rem to 6rem), while second- and third-level headings use the frontmatter hierarchy. The profession line uses a lighter display weight (530). The experiment title is heavier (790), with a close line height (.94). Normal text uses the body scale; form labels and sample identifiers are smaller supporting roles.

Japanese headings use a taller line height (1.18) and gentler negative tracking (-.025em). The explicitly English homepage name retains the Latin treatment. Body prose uses pretty wrapping where supported; prose measures stay near 66 characters and longer records/case studies near 76?78 characters.

**The Single Wordmark Rule.** Reuse the supplied full-name asset for identity and the related initial for the favicon; set ordinary content in the display and body families.

## Layout

A centered container caps at 80rem with a fluid gutter. The header is a horizontal wordmark, navigation, and tools row. The introductory name/copy split leads into a two-part experiment: peach notes on the left, dark viewer on the right. A three-item thumbnail strip and ruled experience rows follow using open layouts rather than raised cards.

At 900px, research thumbnails move beneath the plot, the unenhanced archive becomes two columns, and gallery links arrange image above title. At 700px, navigation wraps into a menu-controlled row; intro, experiment, contact, biography, r?sum?, and case-study layouts stack. The enhanced project index becomes a native select. At 460px, notes, experience rows, archive items, and contact fields simplify further into single columns.

The enhanced project archive pairs a left radio index with one large sticky preview. Without JavaScript the underlying linked project archive remains available. R?sum? and case-study pages pair a narrow sticky contents column with a reading column; below 700px contents becomes a wrapping row. Print removes navigation, contact, contents, and print controls and expands r?sum? records to the page width.

## Elevation & Depth

There are no shadows. The peach notes panel, plum plotting plate, warm image backgrounds, thin rules, and generous whitespace establish distinct regions. The plotting field alone uses a radial speckle pattern, reinforcing the contour imagery. It is a local research texture, not a page-wide background treatment.

**The Flat Reading Rule.** Keep reading surfaces flat and use the existing rules and tonal fields to separate information.

## Shapes

Most surfaces are rectangular and unboxed. Form fields use the smaller radius; buttons, filters, and sample options use the control radius. Tiny circular binding holes and project-index dots are local details, not a pill-shaped component system. The hand-lettered wordmark and its initial retain their original SVG curves.

## Components

### Navigation and identity

The header uses an SVG image of the full name with a text alternative. Its ink color follows the page theme. Current-page links use ink text and a peach underline bar. Theme control is a borderless icon button, with sun/moon SVGs and an accessible next-action label. Mobile menu state uses `aria-expanded`; Escape closes the menu and returns focus. Language links retain paired English/Japanese destinations and store the visitor's language preference.

### Research viewer

A fieldset and legend group native radio inputs for Cello and Clarinet. The viewer toolbar also links to the original research figure. Selected sample labels use the light peach fill; keyboard focus outlines the visible label. CSS `:has()` switches the displayed sample without JavaScript. Each sample combines the input-derived contour asset, its identifier, and three crops from the original research image. These are model results, not simulated audio playback or a live model.

The contour image reveals with a short clipped wipe only when reduced motion is not requested. Keep the supplied input-derived assets as the source of the contour treatment; do not substitute decorative curves presented as measurements.

### Project navigation

Category filters use pressed buttons and announce the available project count. JavaScript creates native radio choices for the tab-like project index, synchronizes a native select, and shows one selected preview. This is radio selection, not an ARIA tab widget. The selected index row uses peach, ink text, and a dark leading dot. Keyboard focus is drawn inside its row. Actual destinations remain normal links within the preview.

### Thumb strip and reading contents

Homepage projects use original contained thumbnail imagery, compact title/category pairs, descriptions, and thin dividing rules. Reading contents use plain links between top and bottom rules, with underline on hover. Avoid enclosing either pattern in elevated or heavily rounded cards.

### Form controls and actions

Fields have visible labels, warm paper fill, a secondary-color border, and a rust caret. The message field resizes vertically. Ink buttons change to peach on hover. Native required/email validation remains in use; no separate visual invalid state is defined. Submission disables the button and reports success or failure through a polite live status region.

### Focus and motion

Global keyboard focus uses an accent outline (3px) offset from the target (4px). Sample labels use a white focus outline on the dark plate; project index rows use an inset accent outline. A skip link becomes visible on focus. The only declared animation is the plot reveal (.42s, cubic-bezier(.16,1,.3,1)), enabled only under `prefers-reduced-motion: no-preference`.

## Do's and Don'ts

### Do:

- **Do** preserve the supplied wordmark and initial as the single identity asset family.
- **Do** retain original project imagery and input-derived contour assets with honest labels.
- **Do** use semantic theme colors for reading surfaces and the fixed plate palette for the viewer.
- **Do** use native radios, selects, buttons, and real destination links with visible focus.
- **Do** keep inner pages readable with measured columns and useful contents navigation.

### Don't:

- **Don't** restore the rejected serif, green, or cobalt design systems.
- **Don't** add shadows, large rounded cards, or pill styling to the ruled reading patterns.
- **Don't** spread the research plot texture across unrelated reading surfaces.
- **Don't** present static model results as live inference, audio playback, or fabricated measurements.
