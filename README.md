# Nikhil Govender — Personal Portfolio

A responsive static portfolio with no dependencies, build step, API keys or external fonts. All artwork is CSS/SVG except the portrait extracted from the supplied CV. Theme preference is saved locally. Project filtering and the MAGNUM conceptual architecture explorer run entirely in the browser.

## Preview locally
Open `index.html` in your browser, or start a local server:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish using GitHub Pages
1. Create a **public** repository named `<your-github-username>.github.io` for a clean personal URL. A different repository name also works.
2. Upload the **contents** of this folder (not the enclosing folder) to the root of the `main` branch. Ensure `index.html`, `style.css`, `script.js`, `assets/` and `.nojekyll` are at the root.
3. Open the repository's Settings → Pages. Under Build and deployment choose **Deploy from a branch**, then `main` and `/ (root)`, and Save.
4. When GitHub reports the deployment is successful, open `https://<your-github-username>.github.io/` (or append the repository name for a project site).
5. Paste that published URL into your application form's Websites field.

## Review before publishing
- This site is public. It contains the CV portrait, professional email, LinkedIn URL, education and experience. The private phone number, student ID, transcript image and original CV PDF are intentionally excluded.
- The site places education and personal character ahead of research, and lists all six released honours marks plus the pending research report and all eight selected undergraduate marks available from the CV. The six released honours coursework results are 85, 79, 74, 92, 82 and 74. Their arithmetic average is 81%; the research mark was outstanding on 8 December 2026. Update when it is released. This is not a claim about the final weighted degree average.
- MAGNUM is described using the later research context, rather than the older in-progress research title in the uploaded CV. Review the exact final title, methods and study details before publishing. The public repository at https://github.com/nikhilpg12/MAGNUM is linked; its README confirms the current implementation uses Python and PyTorch. No unpublished performance claims or private research code are included.
- The PathFinder link points to the known team repository; check its visibility before deployment. The GitHub profile link uses the verified MAGNUM repository owner, nikhilpg12. Add links to other projects when public and approved to share.
- Project artwork and architecture controls are conceptual illustrations, not original application screenshots or experimental results.
- The portfolio reflects reported achievements and experience, not independently authenticated academic records. Keep it current.

## Editing
- `index.html`: all text, project cards, links and marks.
- `style.css`: visual system, responsive styles, print layout.
- `script.js`: theme, mobile menu, filters, architecture diagram and contact interactions.
- `assets/`: portrait and monogram favicon.
