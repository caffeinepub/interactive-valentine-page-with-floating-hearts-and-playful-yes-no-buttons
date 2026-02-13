# Specification

## Summary
**Goal:** Replace the Valentine page success-state image (shown after clicking “YES 💜”) with the newly uploaded image `e06cf0888c8f863518b517d8e8d2177e.jpg` served as a local frontend static asset.

**Planned changes:**
- Add `e06cf0888c8f863518b517d8e8d2177e.jpg` to the frontend’s static assets so it’s served by the frontend in dev and production builds.
- Update the success-state `<img>` in `frontend/src/pages/ValentinePage.tsx` to reference the local asset path for `e06cf0888c8f863518b517d8e8d2177e.jpg`, replacing the previous WhatsApp image reference.

**User-visible outcome:** After clicking “YES 💜”, the success screen displays the newly uploaded image instead of the previous WhatsApp image.
