# Waysole brand notes

## The name

**Waysole** = *way* + *sole*. The sole that finds the way.

Why it works:

- It says what the product does without saying "blind," "assistive," or anything clinical.
- It's short, easy to say, and easy to spell after hearing it once (important for word of mouth and screen reader users dictating a search).
- A web search in December 2026 turned up no existing product, company, or shoe called Waysole.

Not yet checked: whether `waysole.com`, `waysole.org`, or the `waysole` GitHub organization are free. Check those before anyone gets attached to the name.

Alternates considered:

| Name | Upside | Downside |
| --- | --- | --- |
| Lodestep | *lodestar* (a guiding star) + *step*. Distinctive, a little poetic. | "Lode" is an unfamiliar word, so people will misspell it. |
| Footware | Matches the repo name and puns on hardware and software. | Reads as a typo of "footwear," gets autocorrected, and is close to impossible to find in search. |

## Look and feel

Warm and editorial: paper colored backgrounds, large serif headlines, black pill buttons, and product style mock cards sitting on muted, grainy color panels (sage, plum, umber, slate). Inspired by the calm, confident layout of sites like kolly.ai, with our own content, colors, and components.

The site follows the visitor's system setting: warm paper in light mode, a matching near black in dark mode.

## Colors

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Canvas | `#F4F4EF` | `#0F0F0D` | Page background |
| Card | `#EBEBE4` | `#1A1A17` | Cards, footer |
| Raised | `#FFFFFF` | `#22221E` | Form, mock windows |
| Foreground | `#141412` | `#F2F2EC` | Text, buttons (15:1 or better) |
| Muted | `#4F4F48` | `#BDBDB3` | Secondary text (6.9:1 or better) |
| Mark | `#FFD43B` | `#FFD43B` | Highlights, haptic dots, dark mode focus ring |

Mark yellow is a nod to the yellow of tactile paving at crosswalks and train platforms, the most recognizable accessibility design in public space.

## Type

Headlines: [Newsreader](https://fonts.google.com/specimen/Newsreader), an editorial serif (SIL Open Font License).

Body: [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/), designed by the Braille Institute so that every letter is easy to tell apart for readers with low vision (SIL Open Font License).

## Logo prompt for Gemini (Nano Banana)

Run these in order in one Gemini chat, so each step builds on the last.

**1. Explore the mark**

```
Design a minimalist logo mark for "Waysole," an open source smart sneaker that helps people who are blind, have low vision, or have limited mobility walk with confidence. Obstacle sensors sit in the toe of the sole and small vibration motors along the sides gently guide the wearer left or right.

Concept: a simplified shoe sole seen from directly above, toe pointing up, with two or three clean curved arcs radiating forward from the toe like a sensing signal. The arcs can lean slightly to one side to suggest guidance. It should read as a shoe sole, not a footprint with toes.

Style: flat vector, geometric, bold and uniform stroke weight, rounded ends, generous negative space. Sleek modern consumer tech, the kind of mark you'd expect on premium headphones or a minimalist sneaker brand. It must not look medical: no crosses, hearts, hands, eyes, wheelchairs, or white cane symbols.

Color: solid near black #141412 on a warm off white #F4F4EF background, with an optional small accent in signal yellow #FFD43B.

Rules: no text or letters, no gradients, no shadows, no 3D, no photorealism, no mockups. Center it on a square canvas with lots of padding. It must still be recognizable at 16 by 16 pixels as a browser icon.

Show four distinct variations in a 2 by 2 grid.
```

**2. Lock in one and test it in one color**

```
Take variation [number] and make it final. Show it three times side by side with identical shapes: near black #141412 on warm off white #F4F4EF, off white on near black #0F0F0D, and yellow #FFD43B on near black. Simplify any detail that would disappear at 16 pixels.
```

**3. Add the wordmark**

```
Using exactly the same mark, create a horizontal logo lockup: the mark on the left, the word "Waysole" on the right. Use an elegant editorial serif in a regular to medium weight, like a modern book face, capital W and the rest lowercase, spelled exactly W-a-y-s-o-l-e. The word should match the mark's visual weight and sit vertically centered beside it. Mark and text in near black #141412 on a warm off white #F4F4EF background. No tagline, no other text, flat vector style.
```

Tips:

- Image models often misspell words. Treat the step 3 wordmark as a reference, and set the final word yourself in Figma or Canva using Newsreader Medium so the letters are perfect.
- Generated images are pixels. Trace the final mark into an SVG (Figma's pen tool, or a vectorizer) before using it on the site. Then replace the placeholder in `src/components/Logo.tsx` and `src/app/icon.svg`.
