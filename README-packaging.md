# Packaging & hosting instructions

Recommended file structure (root of repo):
- tokens.json
- styles/
  - tokens.css
  - styles.min.css
- assets/
  - icons/*.svg
  - patterns/*.png (optional)
- pages/
  - hero-form.html
  - Optin.html
  - Booking.html
- README-packaging.md
- license-report.md

Create a ZIP:
1. From repo root: zip -r design-starter.zip tokens.json styles assets pages README-packaging.md license-report.md

Host on GitHub Pages:
1. Create a new repo (e.g., yourname/design-starter).
2. Commit files with the structure above.
3. Settings → Pages → select main branch and root (or /docs).
4. Wait a minute; files will be available at https://yourname.github.io/design-starter/
5. Raw file URLs (use for Claude):
   - tokens.json: https://raw.githubusercontent.com/yourname/design-starter/main/tokens.json
   - tokens.css: https://raw.githubusercontent.com/yourname/design-starter/main/styles/tokens.css
   - styles.min.css: https://raw.githubusercontent.com/yourname/design-starter/main/styles/styles.min.css

Host on S3:
- Upload files to a public S3 bucket; enable static website hosting; use the file URLs in prompts.

Packaging notes:
- Replace placeholder scheduler iframe src with your scheduler URL prior to publishing Booking.html.
- Replace example webhook /api/submit in hero-form.html with your API endpoint or GHL integration steps.
