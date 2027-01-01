---
title: "What Is Colour Contrast? Readable Text Guide"
slug: "what-is-colour-contrast-readable-text-guide"
image: "/images/what-is-colour-contrast-readable-text-guide.jpg"
imageAlt: "Original illustration of text shown in low and high colour contrast for readability"
description: "Colour contrast explained: WCAG ratios, worked examples, colour blindness, dark mode, and a simple workflow for checking readable text."
category: "Tech Guides"
date: "2026-12-16"
updated: "2027-01-01"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 10
excerpt: "Colour contrast decides whether text is easy or exhausting to read. Learn the WCAG ratios, see worked examples, and check your own colour pairs in minutes."
tags: "colour contrast, accessibility, WCAG, web design, readable text, design"
featured: false
---

Pale grey text on white can look calm in a mock-up, then vanish on a phone in bright light. Colour contrast is the measurable lightness difference between text and background. It determines whether people can read your words, including people with low vision, colour vision deficiency, or ageing eyes.

This guide explains the standard ratios, shows worked examples, and gives a workflow for a website, presentation or document. You need only two colour codes and a checker.

## What a contrast ratio means

A contrast ratio compares the relative luminance, or perceived lightness, of two colours. It is written as a number followed by `:1`. Identical colours give 1:1, meaning no contrast at all. Black on white gives 21:1, the maximum. Everything else falls between those extremes.

Contrast is mainly about lightness, not hue. Bright yellow and bright green may look distinct yet have similar lightness and weak text contrast, while dark navy on pale cream can be highly readable. Guessing by eye is unreliable. Ratios also do not round up: under the Web Content Accessibility Guidelines (WCAG), 4.499:1 does not meet 4.5:1, so aim for a margin.

## The WCAG AA targets to remember

WCAG is the widely used accessibility standard published by the World Wide Web Consortium (W3C). Level AA is the target most organisations aim for. For text, remember two numbers:

| Content | WCAG AA minimum | WCAG AAA minimum | What counts |
|---|---|---|---|
| Normal text | 4.5:1 | 7:1 | Body copy, captions, labels, links, placeholder text |
| Large text | 3:1 | 4.5:1 | At least 18 point, or 14 point bold — roughly 24px, or about 18.5px bold |
| Interface parts and meaningful graphics | 3:1 | No separate AAA ratio in the criteria covered here | Button boundaries, form field borders, icons and chart elements people need to identify |

Three criteria set those figures: 1.4.3 Contrast (Minimum) for AA text, 1.4.6 Contrast (Enhanced) for AAA text, and 1.4.11 Non-text Contrast for 3:1 interface parts and meaningful graphics against adjacent colours.

AA is the practical baseline; AAA is worth aiming for in long-form text where the palette allows. “Large” is also a defined size, not a feeling: a bold 16px button label is still normal text and needs 4.5:1 at AA, while a 24px heading may use the 3:1 large-text threshold.
There are narrow exceptions, including logotypes and text that is pure decoration or part of an inactive interface component. Treat those exceptions as exceptions.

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

### Checking one pair step by step

Suppose a caption uses grey `#777777` on a white `#FFFFFF` page, set at 14px.

1. **Identify the pair and the size.** Foreground `#777777`, background `#FFFFFF`, 14px regular text. That is normal text, so the AA target is 4.5:1 and the AAA target is 7:1.
2. **Measure the ratio.** A checker calculates relative luminance for each colour, then divides the lighter luminance plus 0.05 by the darker luminance plus 0.05. For this pair the result is 4.48:1.
3. **Compare without rounding.** 4.48:1 is below 4.5:1, so the caption fails AA for normal text. It would pass the 3:1 threshold only if the same words were genuinely large text, which a 14px caption is not.
4. **Adjust lightness, then re-measure.** Darkening the grey to `#767676` gives 4.54:1, a bare AA pass with almost no margin. Darkening further to `#595959` gives 7.0:1, meeting AAA for normal text as well.
5. **Check the pair in its real context.** If that caption later sits on a pale panel instead of pure white, the background has changed and the old result no longer applies. Measure the new pair rather than reusing the white-background figure.

The same sequence works for a coloured button. White `#FFFFFF` text on blue `#2563EB` measures 5.17:1, so a 16px button label passes AA for normal text but not AAA. Enlarging the label to 24px would make it large text, for which 5.17:1 passes both AA and AAA.

## Colour blindness: contrast is necessary, not sufficient

People with colour vision deficiency may not distinguish certain hues, most commonly reds and greens. Strong lightness contrast helps, but WCAG also says colour must not be the only means of conveying information. Add a second cue: written error messages, labels on chart lines, and underlines for links. This also helps anyone printing in black and white.

Colour-only meaning is common: a red outline with no written error, chart lines identified only by a colour key, or paragraph links differing by hue alone. Add words, an underline, a shape, or a labelled icon. The same lightness principle is why a QR code needs a clear dark-on-light difference to scan reliably; our guide to [what a QR code is and how to use one safely](/blog/what-is-a-qr-code-how-to-use-safely) covers the surrounding safety checks.

When editing images, similar thinking applies. If you add captions or titles over photographs, check the text against the busiest part of the image, not the average. Our round-up of [free photo editing apps for beginners](/blog/best-free-photo-editing-apps-beginners-2026) can help you add a solid panel or shadow behind text so the background becomes predictable.

## Text over photos, gradients and transparency

A photograph has no single background colour: white text can fail where a word crosses a bright sky or pale clothing, even if the image looks dark overall. Put text on a solid panel, add a sufficiently opaque overlay, or move it off the image. Then check the text against the panel or overlay colour, not the photograph underneath. Format choices matter here too; see [JPG vs PNG vs WebP](/blog/jpg-vs-png-vs-webp-which-image-format).

Test gradients at their worst point: the lightest part behind dark text, or the darkest behind light text. Transparency is similar: semi-transparent text or a translucent panel blends with whatever sits beneath it, so the colour you specified is not the colour the reader sees.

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

**Letting muted grey do too much work.** Captions, dates and footnotes are small normal text, yet often get the weakest colour on the page. Use a passing grey such as `#595959` on white (7.0:1), not decorative light grey.

**Fading placeholder text.** Placeholder text is still text people may need to read, and browsers render it translucently by default. Set a passing colour, and never use it instead of a visible label.

**Making links identifiable by colour alone.** A link that is only a slightly different hue from the paragraph around it is easy to miss, including for readers with colour vision deficiency. Keep underlines on links within body text, or provide another clear cue, and check the link colour against the background as normal text in its own right.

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

### What ratio do icons, buttons and form borders need?

At WCAG AA, the parts needed to identify an interface component or its state — a form field border, a checkbox, a focus indicator, a meaningful icon — need at least 3:1 against adjacent colours under Success Criterion 1.4.11. The text inside the button or beside the icon is judged separately as text, usually at 4.5:1.

## Sources & Further Reading

- [Understanding Success Criterion 1.4.3: Contrast (Minimum) — W3C WAI](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Understanding Success Criterion 1.4.6: Contrast (Enhanced) — W3C WAI](https://www.w3.org/WAI/WCAG21/Understanding/contrast-enhanced.html)
- [Understanding Success Criterion 1.4.11: Non-text Contrast — W3C WAI](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Use of color — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Use_of_color)
- [Contrast Checker — WebAIM](https://webaim.org/resources/contrastchecker/)
