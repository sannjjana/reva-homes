# Reva Homes — wireframe site (v0.2)

Low-fidelity, greyscale wireframe for the Reva Homes redesign. Layout and content only; branding comes later.

- Plain HTML/CSS/JS, no build step. Vercel serves it as a static site.
- **To change a project** (status, name, facts): edit `assets/projects.js`. Every page updates.
- **Header, footer, phone and WhatsApp number** (`WA_NUMBER`): `assets/site.js`. The contact form sends enquiries to WhatsApp, so there is no form service to pay for.
- **Styling**: `assets/style.css`.
- "Show UX notes" in the black bar reveals the reasoning behind each section (add `?notes=1` to a link to open with notes on).

Pages: Home, Reva Collection, Project (one template, `project.html?id=parijat`), About, Media, Journal (coming soon), Contact.
