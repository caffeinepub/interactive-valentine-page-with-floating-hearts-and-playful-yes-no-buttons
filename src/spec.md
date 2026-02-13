# Specification

## Summary
**Goal:** Build a single-screen, fully responsive Valentine page with a soft purple-to-white gradient, floating heart background animations, playful YES/NO buttons, and a YES success state with a meme image and heart burst.

**Planned changes:**
- Create a centered Valentine prompt view with a purple/white gradient background and smooth floating heart animations implemented in-app (no external CDNs/libraries).
- Add two buttons: “YES 💜” (stationary) and “NO 😢” (evasive), where NO jumps to a random on-screen position on hover/mousedown/click and on touch interactions on mobile.
- Implement a YES success state that replaces the prompt/buttons with “Good Choice 😍💜”, a meme image loaded from a placeholder URL, and a one-time heart explosion animation.
- Keep the code frontend-only, cleanly structured, and commented with encapsulated animation/interaction logic.

**User-visible outcome:** Users see an animated Valentine prompt with floating hearts, can easily click YES to reveal a celebratory success message with an image and heart burst, and find the NO button playfully avoids being clicked across desktop and Android Chrome.
