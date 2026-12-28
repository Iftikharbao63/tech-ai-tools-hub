---
title: "What Is Colour Contrast? Readable Text Guide"
slug: "what-is-colour-contrast-readable-text-guide"
image: "/images/what-is-colour-contrast-readable-text-guide.jpg"
imageAlt: "Original illustration of text shown in low and high colour contrast for readability"
description: "Colour contrast explained: WCAG ratios, worked examples, colour blindness, dark mode, and a simple workflow for checking readable text."
category: "Tech Guides"
date: "2026-12-16"
updated: "2026-12-16"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "Colour contrast decides whether text is easy or exhausting to read. Learn the WCAG ratios, see worked examples, and check your own colour pairs in minutes."
tags: "colour contrast, accessibility, WCAG, web design, readable text"
featured: false
---

Pale grey text on white can look calm in a mock-up, then vanish on a phone in bright light. Colour contrast is the measurable lightness difference between text and background. It determines whether people can read your words, including people with low vision, colour vision deficiency, or ageing eyes.

This guide explains the standard ratios, shows worked examples, and gives a workflow for a website, presentation or document. You need only two colour codes and a checker.

## What a contrast ratio means

A contrast ratio compares the relative luminance, or perceived lightness, of two colours. It is written as a number followed by `:1`. Identical colours give 1:1, meaning no contrast at all. Black on white gives 21:1, the maximum. Everything else falls between those extremes.

Contrast is mainly about lightness, not hue. Bright yellow and bright green may look distinct yet have similar lightness and weak text contrast, while dark navy on pale cream can be highly readable. Guessing by eye is unreliable. Ratios also do not round up: under the Web Content Accessibility Guidelines (WCAG), 4.499:1 does not meet 4.5:1, so aim for a margin.

## The WCAG AA targets to remember

WCAG is the widely used accessibility standard published by the World Wide Web Consortium (W3C). Level AA is the target most organisations aim for. For text, remember two numbers:

| Text type | Minimum ratio at AA | What counts |
|---|---|---|
| Normal text | 4.5:1 | Body copy, captions, labels, links, placeholder text |
| Large text | 3:1 | At least 18 point, or 14 point bold — roughly 24px, or about 18.5px bold |
| Interface parts and meaningful graphics | 3:1 | Button boundaries, form field borders, icons and chart elements people need to identify |

AAA asks for 7:1 for normal text and 4.5:1 for large text, but AA is the practical baseline. “Large” is a defined size: a bold 16px button label is still normal text and needs 4.5:1.

## Worked examples: pass, fail, and nearly

The table below uses real calculated ratios for common pairings on white or dark backgrounds. Try to predict each result before reading the verdict.

| Pairing | Ratio | Verdict |
|---|---|---|
| Black `#000000` on white `#FFFFFF` | 21:1 | Passes everything |
| Dark grey `#333333` on white | 12.63:1 | Comfortable for body text |
| Medium grey `#767676` on white | 4.54:1 | Just passes AA for normal text |
| Slightly lighter grey `#777777` on white | 4.48:1 | Fails AA for normal text, despite looking almost identical |
| Light grey `#999999` on white | 2.85:1 | Fails even for large text |
| White on blue `#2563EB` | 5.17:1 | Passes AA for normal text |
| Yellow `#FACC15` on white | 1.53:1 | Decorative only; unreadable as text |
| Pale text `#E5E7EB` on dark `#111827` | 14.33:1 | Comfortable dark-mode pairing |
| Muted grey `#6B7280` on dark `#111827` | 3.67:1 | Large text only; too weak for body copy |

The `#767676` and `#777777` pair shows why measurement matters. One step of lightness crosses the line between pass and fail, and no reader should have to depend on that margin. When a brand colour fails, you rarely need to abandon it: keep the hue and choose a darker shade for text on light backgrounds, or a lighter shade on dark backgrounds, until the ratio clears the target.

You can test your own pairings in seconds with our free [Colour Contrast Checker](/tools/color-contrast-checker). Enter the text and background colours and compare the result with the table above.

## Colour blindness: contrast is necessary, not sufficient

People with colour vision deficiency may not distinguish certain hues, most commonly reds and greens. Strong lightness contrast helps, but WCAG also says colour must not be the only means of conveying information. Add a second cue: written error messages, labels on chart lines, and underlines for links. This also helps anyone printing in black and white.

When editing images, similar thinking applies. If you add captions or titles over photographs, check the text against the busiest part of the image, not the average. Our round-up of [free photo editing apps for beginners](/blog/best-free-photo-editing-apps-beginners-2026) can help you add a solid panel or shadow behind text so the background becomes predictable.

## Dark mode needs its own check

A palette that passes in light mode does not automatically pass inverted. Softening white-on-black is fine if the ratio holds: `#E5E7EB` on `#111827` gives 14.33:1, while `#6B7280` on the same background drops to 3.67:1, too weak for paragraphs. Check both modes, including links and focus outlines. Readers may also restyle pages with browser extensions; our [beginner's guide to browser extensions](/blog/what-is-a-browser-extension-beginners-guide-2026) explains installing them safely.

## A simple checking workflow

1. **List your pairings.** Note every text colour and the background it sits on: body, headings, links, buttons, captions, alerts, footer, and both light and dark modes.
2. **Get exact colour codes.** Use hex values from your design or stylesheet rather than guessing from a screenshot, where compression and anti-aliasing distort edges.
3. **Measure each pair.** Run them through a contrast checker and record the ratio beside the pairing.
4. **Apply the right target.** Normal text needs 4.5:1; only genuinely large text may use 3:1. Check icons, borders and focus indicators against 3:1 too.
5. **Fix by adjusting lightness first.** Darken or lighten one colour while keeping its hue, then re-measure. Small steps often preserve the look you wanted.
6. **Add non-colour cues.** Underlines, labels, icons with text, and written error messages make meaning robust.
7. **Look at real conditions.** View the result on a phone at reduced brightness and, if possible, in bright light. A pass on paper should still feel effortless in practice.

## Common mistakes to avoid

**Trusting your own screen.** A calibrated monitor in a dark room flatters weak contrast. Measure instead.

**Testing only body text.** Placeholder text, captions, footer links and hover states are where failures hide.

**Putting text over busy photos without a panel.** The ratio changes from pixel to pixel. Add a solid or sufficiently dark overlay and check the worst area.

**Using colour as the only signal.** Red-versus-green status dots need labels or shapes as well.

**Rounding a near miss into a pass.** 4.48:1 fails AA for normal text. Adjust the colour; do not argue with the arithmetic.

**Forgetting focus indicators.** Keyboard users need to see where they are. A faint outline that vanishes against the background is a barrier, not a detail.

## Who this is for, and who can skip it

Anyone publishing for others benefits: bloggers, teachers, small businesses and developers. For private notes, formal ratios matter less. Once text is shared, checking contrast is a cheap accessibility win, usually just a colour-value change.

## The bottom line

Colour contrast is a lightness measurement with clear targets: 4.5:1 for normal text, 3:1 for large text and essential interface parts at WCAG AA. Measure exact colour pairs, fix failures by adjusting lightness, never rely on colour alone, and check dark mode separately. Do that, and your words stay readable for far more people, in far more conditions.

## Frequently Asked Questions

### Is 4.5:1 enough for every kind of text?

It is the AA minimum for normal text, so it is a sound baseline. For long articles, small print or audiences you know include people with low vision, aiming higher, towards the AAA figure of 7:1, gives extra comfort.

### Why does my brand colour fail on white?

Many brand colours are chosen for logos and large shapes, where the target is lower or does not apply. For text, use a darker shade of the same hue on light backgrounds and keep the original colour for larger decorative elements.

### Does bold text need less contrast?

Only when it is also large enough: at least 14 point bold, roughly 18.5px. Bold body text at ordinary sizes still needs 4.5:1.

### Can I check contrast in a printed document?

The same ratios are a useful guide for print, but paper, ink and lighting change the result. Choose pairings with a generous margin and proof a printed copy before a large run.

### What about text in logos?

WCAG exempts logotypes from contrast requirements. Even so, a logo that disappears against common backgrounds is a practical problem, so test it on light and dark surfaces.

### Do I need to check hover and focus states?

Yes. Links, buttons and form fields change appearance when hovered or focused, and those states still need to be perceivable. Check each state as its own pairing.

## Sources & Further Reading

- [Understanding Success Criterion 1.4.3: Contrast (Minimum) — W3C WAI](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Understanding Success Criterion 1.4.1: Use of Color — W3C](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html)
- [Contrast Checker — WebAIM](https://webaim.org/resources/contrastchecker/)
- [Contrast and Color Accessibility: Evaluating Contrast and Color Use — WebAIM](https://webaim.org/articles/contrast/evaluating)
