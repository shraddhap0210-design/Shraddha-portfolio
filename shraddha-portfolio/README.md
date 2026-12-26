# Shraddha Parab — Portfolio Website

A responsive, static portfolio for Shraddha Vishram Parab. It uses semantic HTML, separate CSS and JavaScript files, and no build step or backend. The visual design and project artwork are original to this page. **No resume or certificate images were present in the supplied workspace**, so those are intentionally shown as missing-file states; add the original documents before publishing.

## Open the website

Open `index.html` in a modern browser. For the smoothest local experience, run a static server from this folder, such as `python -m http.server 8000`, then visit `http://localhost:8000`. Google Fonts load from the web; the page falls back to system sans-serif fonts offline.

## Add or change your profile photograph

Replace `assets/images/profile-placeholder.svg` with your own optimized photo, or change the `src` on the two profile `<img>` elements in `index.html` to a new file in `assets/images/`. Keep descriptive alt text. A square or portrait crop works well.

The College Journey & Memories subsection expects the original group photograph at `assets/images/college-team-photo.webp`. The image is displayed at its natural aspect ratio inside a gradient frame. Add the original file at that exact path to show it.

## Add your original certificate images

Copy the four real image files into `assets/certificates/` using these filenames:

- `cybersecurity-certificate.webp`
- `ai-masterclass.webp`
- `techventure-certificate.webp`
- `python-certificate.webp`

If your originals use another format, update both the matching `img src` in `index.html` and the `file` path in the `certificateData` array in `js/script.js`. The gallery and modal share those paths. Do not use generated substitute certificates.

## Add your resume PDF

Place the original resume at `assets/resume/Shraddha_Parab_Resume.pdf`. Both resume buttons already target that path. Alternatively, change both `href` values in the Resume section of `index.html`. The download button uses the browser's `download` behavior; View Resume opens the PDF in a new tab.

## Update project information and links

Edit the two project cards under `#projects` in `index.html`. Update each title, description, technology tag and artwork as appropriate. Replace each placeholder `href="#contact"` with a real project or repository URL. Keep `target="_blank"` and `rel="noopener"` if opening an external destination in a new tab.

## Add LinkedIn and GitHub links

Replace the placeholder `href="#contact"` values on the social links in the hero and contact section with Shraddha's actual profile URLs. Update their accessible `aria-label` values if the displayed link changes. No profiles are invented here.

## Change colors

Edit the CSS custom properties near the top of `css/style.css`. Main colors are `--bg`, `--panel`, `--ink`, `--muted`, and gradient `--grad`. The accent gradient is repeated only for special artwork; the primary theme can be changed centrally.

## Contact form

The form validates required fields in the browser and then opens the visitor's configured email application with a prefilled message addressed to `shraddhap0210@gmail.com`. It does not send mail or claim delivery. For direct web submission, connect a service such as EmailJS or a small serverless form endpoint, add the provider credentials securely, and replace the `mailto:` handoff at the bottom of `js/script.js` with that provider's documented send call. Never put private service secrets in client-side code.

## Deploy

Upload the complete `shraddha-portfolio` folder to any static host (for example GitHub Pages, Netlify or Cloudflare Pages). Set the publish/root directory to this folder and use `index.html` as the entry point. Before publishing, add the original certificates and resume, update profile and project links, and verify the live asset paths. HTTPS is recommended.

## Files and key functions

- `index.html` — document metadata, navigation, all seven portfolio sections, contact form, certificate dialog and accessible content structure.
- `css/style.css` — theme tokens, desktop layout, component visuals, hover/reveal states, modal and reduced-motion behavior.
- `css/responsive.css` — tablet and phone layout, stacked sections and mobile navigation placement.
- `js/script.js` — mobile menu; scroll reveal and active navigation observers; typing animation; back-to-top; certificate navigation and zoom; local form validation/email handoff; desktop cursor.
- `assets/images/profile-placeholder.svg` — explicitly illustrative portrait placeholder; replace it with Shraddha's photograph.
- `assets/images/favicon.svg` — small SP favicon.
- `assets/certificates/` — location for the four original certificate images listed above.
- `assets/resume/` — location for the original resume PDF.

The JavaScript `showCertificate()` function updates the dialog image and wraps previous/next navigation; `updateZoom()` bounds the zoom between 50% and 250%. The contact form handler calls native validity checks and then builds a `mailto:` link. `IntersectionObserver` reveals sections and highlights navigation links while scrolling. All animations honor the user's reduced-motion preference.
