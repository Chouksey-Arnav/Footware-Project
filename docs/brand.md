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

## Colors

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#0A0B0D` | Page background |
| Surface | `#121419` | Cards |
| Text | `#F2F4F7` | Body text (17.9:1 on ink) |
| Muted | `#AEB6C2` | Secondary text (9.6:1 on ink) |
| Signal | `#FFD43B` | Brand color, buttons, focus rings (13.8:1 on ink) |

Signal yellow is a nod to the yellow of tactile paving at crosswalks and train platforms, the most recognizable accessibility design in public space.

## Type

[Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/), designed by the Braille Institute so that every letter is easy to tell apart for readers with low vision. Free and open (SIL Open Font License).

## Logo prompt for Gemini (Nano Banana)

Run these in order in one Gemini chat, so each step builds on the last.

**1. Explore the mark**

```
Design a minimalist logo mark for "Waysole," an open source smart sneaker that helps people who are blind, have low vision, or have limited mobility walk with confidence. Obstacle sensors sit in the toe of the sole and small vibration motors along the sides gently guide the wearer left or right.

Concept: a simplified shoe sole seen from directly above, toe pointing up, with two or three clean curved arcs radiating forward from the toe like a sensing signal. The arcs can lean slightly to one side to suggest guidance. It should read as a shoe sole, not a footprint with toes.

Style: flat vector, geometric, bold and uniform stroke weight, rounded ends, generous negative space. Sleek modern consumer tech, the kind of mark you'd expect on premium headphones or a minimalist sneaker brand. It must not look medical: no crosses, hearts, hands, eyes, wheelchairs, or white cane symbols.

Color: solid signal yellow #FFD43B on a near black #0A0B0D background.

Rules: no text or letters, no gradients, no shadows, no 3D, no photorealism, no mockups. Center it on a square canvas with lots of padding. It must still be recognizable at 16 by 16 pixels as a browser icon.

Show four distinct variations in a 2 by 2 grid.
```

**2. Lock in one and test it in one color**

```
Take variation [number] and make it final. Show it three times side by side with identical shapes: yellow #FFD43B on near black #0A0B0D, pure white on near black, and pure black on white. Simplify any detail that would disappear at 16 pixels.
```

**3. Add the wordmark**

```
Using exactly the same mark, create a horizontal logo lockup: the mark on the left, the word "Waysole" on the right. Use a clean, very legible geometric sans serif in a bold weight, capital W and the rest lowercase, spelled exactly W-a-y-s-o-l-e. The word should match the mark's visual weight and sit vertically centered beside it. Mark in yellow #FFD43B, text in off white #F2F4F7, on a near black #0A0B0D background. No tagline, no other text, flat vector style.
```

Tips:

- Image models often misspell words. Treat the step 3 wordmark as a reference, and set the final word yourself in Figma or Canva using Atkinson Hyperlegible Next Bold so the letters are perfect.
- Generated images are pixels. Trace the final mark into an SVG (Figma's pen tool, or a vectorizer) before using it on the site. Then replace the placeholder in `src/components/Logo.tsx` and `src/app/icon.svg`.
