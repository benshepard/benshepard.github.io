# Ben Shepard Flight Instruction

This static site runs on GitHub Pages without a build step. Run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/ to preview it locally.

## Editing the site

- `index.html` contains the homepage and social sharing metadata for benshepard.com.
- `about.html` contains the instructor biography.
- `instruction.html` lists training options and resources. Keep the tailwheel-transition anchor in sync with the homepage link.
- `rates.html` contains pricing, policies and the inline script for the background video.
- `contact.html` submits inquiries to Web3Forms. The public access key identifies the form. Manage the recipient in the Web3Forms dashboard and keep the fallback email address in sync. The email field sets Reply-To so replies go to the visitor.

Shared styles live in `styles.css`. The mobile menu and scrolling cover effects use `site.js`. When changing either file, update its version query string across all five pages so returning visitors get the latest changes.

## Checks before publishing

Check the header and footer links on desktop and mobile. Follow the homepage tailwheel link and confirm the heading clears the sticky header. With autoplay blocked, check that the Rates video starts when you select Play video. Verify that the contact form requires an email and message. Mock the Web3Forms endpoint when testing success, network failures and retries. A live submission sends a real inquiry.
