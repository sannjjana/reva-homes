# Reva Homes — wireframe site (v0.3)

Low-fidelity, greyscale wireframe for the Reva Homes redesign. Layout and content only; branding comes later.

- Plain HTML/CSS/JS, no build step. Vercel serves it as a static site.
- **To change a project** (status, name, facts): edit `assets/projects.js`. Every page updates.
- **Header, footer, phone and WhatsApp number** (`WA_NUMBER`): `assets/site.js`. The contact form sends enquiries to WhatsApp, so there is no form service to pay for.
- **Styling**: `assets/style.css`.
- "Show UX notes" in the black bar reveals the reasoning behind each section (add `?notes=1` to a link to open with notes on).

Pages: Home, Reva Collection, Project (one template, `project.html?id=parijat`), About, Media, Journal (coming soon), Contact.

## Non-negotiable: mobile first
`assets/style.css` is written phone-first. Base rules are for phones (360px+); larger screens only add layout with `min-width` queries at **600px**, **900px** and **1200px**. Never add desktop styles and then patch phones with `max-width`.

Phone rules we keep:
- Tap targets at least 44–48px tall; buttons are full-width on phones
- Form text 16px+ so iPhones don't zoom in
- WhatsApp and "Book a preview" always reachable in a sticky bottom bar
- Long rows (filters, photo galleries, audience cards) swipe sideways instead of stacking
- On project pages, key facts and the WhatsApp button come before the story
- Checked at 360, 390, 768, 1024 and 1440px with no sideways scrolling
