---
version: alpha
name: MAJA Sportswear
description: Minimal athletic retail system with high-contrast typography, clean white surfaces, and a bold editorial hero.
colors:
  primary: "#000000"
  secondary: "#6B7280"
  tertiary: "#E5E7EB"
  neutral: "#FCFCFC"
  surface: "#FFFFFF"
  on-surface: "#000000"
  error: "#B91C1C"
  border: "#E5E7EB"
  overlay: "#000000CC"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 700
    lineHeight: 46.2px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.025em
  title-md:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.04em
  caption:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 6px
  sm: 14px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  section: 64px
components:
  button-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: 10px 28px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: 10px 28px
    height: 48px
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.md}"
    padding: 14px
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 6px
---
# MAJA Sportswear

## Overview
MAJA Sportswear feels clean, modern, and performance-minded with a light editorial edge. The interface is spacious and premium, using strong contrast, restrained ornament, and a large immersive hero to sell lifestyle imagery first. It suits a fashion-conscious, active audience that expects a polished retail experience without visual clutter.

## Colors
- **Primary (#000000):** Deep black used for brand marks, navigation text, icons, and key headlines to maintain sharp contrast.
- **Secondary (#6B7280):** A muted gray for supporting information, subtle labels, and less prominent UI states.
- **Tertiary (#E5E7EB):** A soft cool gray for borders, dividers, and gentle hover/interaction treatment.
- **Neutral (#FCFCFC):** The near-white canvas that keeps the page bright and airy.
- **Surface (#FFFFFF):** Pure white for inputs, header areas, and button surfaces where maximum clarity is needed.
- **On-surface (#000000):** Primary foreground color for all readable content on light backgrounds.
- **Border (#E5E7EB):** The hairline border color that defines fields and cards without heaviness.
- **Overlay (#000000CC):** Used for darkening imagery and ensuring text remains legible over photography.
- **Error (#B91C1C):** Reserved for validation and destructive states; should remain rare and functional.

## Typography
Inter is the dominant typeface, giving the system a neutral, contemporary, highly legible retail voice. Headlines use bold weights, with large display treatment in the hero and tighter tracking in smaller headings to create a crisp editorial rhythm. Body text stays regular and compact, while labels and nav items lean semibold or bold for clarity; uppercase or spaced-cap treatment appears in promotional and hero messaging for emphasis.

## Layout
The layout is wide, centered, and full-bleed where it matters most, especially in the hero image. Header content uses a clear left-center-right arrangement with generous horizontal padding, while content sections beneath rely on large vertical spacing and simple centering. The rhythm follows a restrained scale based on 6px, 14px, 24px, 40px, and 64px increments, keeping the page airy rather than dense.

## Elevation & Depth
Depth is minimal and mostly functional. Instead of heavy shadows, the system depends on white surfaces, thin borders, and contrast against photography to establish hierarchy. Cards and inputs should feel lightly separated with subtle borders; shadows, if used at all, should remain soft and unobtrusive.

## Shapes
The shape language is understated and modern, with small radii on interactive controls and slightly softer corners on containers. Buttons use the 4px radius from `rounded.sm`, while cards and fields can move to `rounded.md` for a calmer retail feel. Overall, the system favors crisp geometry over playful rounding.

## Components
Buttons are concise and confident. `button-primary` and `button-secondary` are visually similar in this system: white backgrounds, black text, 48px height, 10px vertical padding, and 28px horizontal padding. They should feel like premium retail CTAs rather than heavy filled actions. `button-link` is reserved for low-emphasis actions such as category toggles or tertiary navigation, with no border, transparent background, and underlined text treatment where needed.

Cards should use the `card` token with a light neutral surface, thin border, and 16px padding. They should support product tiles, content blocks, and compact promotional modules without introducing shadow-heavy elevation. Inputs use a white surface, subtle border, and 14px padding; focus states should be highly visible through black border or contrast changes rather than colorful effects.

Chips and tabs should remain simple, text-led, and minimally rounded. Selected states can rely on underline or weight changes, matching the category tabs seen in the screenshot. Icons should be thin-stroked, monochrome, and consistent with the overall restrained visual language.

## Do's and Don'ts
- Do keep surfaces bright and uncluttered so photography and typography can lead.
- Do use strong black text for primary hierarchy and reserve gray for support content.
- Do favor thin borders and subtle separators over dramatic shadows.
- Do keep buttons and fields compact, consistent, and aligned to a strict rhythm.
- Don't introduce saturated accent colors that compete with the brand imagery.
- Don't over-round components; the system should stay crisp and athletic.
- Don't rely on decorative effects like gradients, glow, or heavy depth to create hierarchy.
- Don't crowd the layout with dense blocks of content; preserve generous breathing room.