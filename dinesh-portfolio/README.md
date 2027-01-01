# Madhuraneni Sai Dinesh — Portfolio

A responsive, dependency-free HTML/CSS/JavaScript portfolio built from the supplied resume and portrait. The financial diagram is conceptual and the manufacturing chart uses the resume's reported counts (1,567 total, 104 failures).

## 1. Run locally
Extract the ZIP and open `index.html` in a browser. Keep `assets`, `style.css`, and `script.js` in the same folder structure. For a local web server (optional), open a terminal in this folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

## 2. Edit
Open the folder in VS Code. `index.html` contains your profile, work, education, skills, and links. `style.css` controls colors, layout, typography, mobile breakpoints, and animations. `script.js` controls the typed intro, rotating skills (the `words` array), scroll reveals, theme and mobile navigation. Replace `assets/profile.webp` and `assets/resume.pdf` to update the original files. For the photo reveal, edit `@keyframes zoomout` (scale 1.4 to 1) and the animation duration. Reduced-motion preferences are supported.

## 3. Publish
Create a GitHub repository, upload the contents of this folder (not the enclosing folder), and enable GitHub Pages from Settings > Pages using the main branch and root directory. Use the URL GitHub supplies. Alternatively, import the static repository into a static hosting service such as Vercel. No API keys, build step or backend are needed.

## 4. Before publishing
Review personal information: the portfolio displays your email, portrait and profile links, and the bundled original PDF contains your phone number. Replace the PDF with a public-safe copy if needed. The supplied PDF has several old template hyperlinks (including a sample email/profile and local renderer link); the website uses the visible email/profile addresses instead. Correct those PDF annotations before sharing. Verify project and certification links and Google Drive permissions; external destinations were not tested. No contact form backend is included; the contact button opens your email application.

## Testing
The self-contained HTML version was rendered in Chromium at desktop 1440px and mobile 390px and 320px widths. No horizontal overflow or JavaScript errors were observed. Theme switching, mobile menu and project-detail expansion were exercised. Direct file/localhost browser navigation was blocked by the test environment; the same HTML/CSS/JS was tested via in-memory rendering.
