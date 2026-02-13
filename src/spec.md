# Specification

## Summary
**Goal:** Replace the Valentine page success-state placeholder meme image with the user-uploaded photo served as a local frontend static asset.

**Planned changes:**
- Add the uploaded image `WhatsApp Image 2026-02-01 at 23.13.26.jpeg` to the frontend’s static assets.
- Update the Valentine page success-state `<img>` (shown after clicking “YES 💜”) to reference the local asset instead of the external placeholder URL.

**User-visible outcome:** After clicking “YES 💜”, the success screen displays the uploaded photo (loaded from the app’s frontend assets) instead of the placeholder meme image.
