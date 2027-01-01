# Ben Shepard Flight Instruction

This static site runs on GitHub Pages without a build step. Run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/ to preview it locally.

## Editing the site

- `index.html` contains the homepage and social sharing metadata for benshepard.com.
- `about.html` contains the instructor biography.
- `instruction.html` lists training options and resources. Keep the tailwheel-transition anchor in sync with the homepage link.
- `rates.html` contains pricing, policies and the inline script for the background video.
- `contact.html` posts inquiries directly to FormSubmit. The recipient is in the form action. Confirm activation with FormSubmit when changing the recipient and verify delivery in the destination inbox.

Shared styles live in `styles.css`. The mobile menu and scrolling cover effects use `site.js`. When changing either file, update its version query string across all five pages so returning visitors get the latest changes.

## Checks before publishing

Check the header and footer links on desktop and mobile. Follow the homepage tailwheel link and confirm the heading clears the sticky header. With autoplay blocked, check that the Rates video starts when you select Play video. Verify that the contact form rejects incomplete entries. A valid submission sends a real inquiry.
