# MNF Premium V3 — Owner Photo Panel Demo

Features:
- Premium responsive MNF landing page
- Before/after results section
- 30-day and 90-day challenge sections
- Instagram-style feed section
- Owner-only photo manager UI
- Photo slots: hero, coach, before/after #1/#2, Instagram #1-#4
- Client-side demo storage via localStorage
- No public upload button
- No user accounts required

DEMO OWNER KEY:
MNF-OWNER-2026

IMPORTANT SECURITY:
The owner key in this demo is stored in client-side JavaScript. It is NOT secure for a real production website because users can inspect browser code.

For a real deployment:
- use server-side authentication
- protect the admin route
- store photos in protected cloud storage (e.g. Supabase Storage/S3/Cloudinary)
- store content metadata in a database/CMS
- hash/password-protect credentials
- add rate limiting and session expiry

The current demo is intended to prove the UI/UX and owner workflow before connecting a real backend.


## V4 polish
Improved design-system consistency, responsive behavior, hover/focus states, modal polish, image behavior and reduced-motion support.
