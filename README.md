# Hazel Ann Faelden — Portfolio

A one-page portfolio site for Hazel Ann Faelden, Executive Virtual Assistant & Social Media / Content Manager. Built with plain HTML, CSS, and a little vanilla JS — no build step, ready for GitHub Pages.

## Structure

```
index.html
css/style.css        design system + layout
js/script.js          nav toggle, portfolio filter, lightbox, scroll effects
assets/img/           work-sample screenshots & graphics
assets/video/         reel/video editing samples
assets/docs/          resume + newsletter PDFs
```

The original files you dropped in the project folder (newsletters/, reels/, "social media management-graphic design/", the resume, etc.) are left untouched and excluded from git via `.gitignore` — the site only uses the renamed copies under `assets/`.

## Profile photo

`assets/img/profile.jpg` is a cropped, compressed (1000×1000, ~140KB) version of `my pictures/my photo.jpg`, generated so the hero section doesn't ship a 13MB source image. To swap in a different photo, replace `assets/img/profile.jpg` (or update the `src` in the hero section of `index.html`) — keep it roughly square for the circular frame.

## Preview locally

Just open `index.html` in a browser, or serve it locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then in the GitHub repo: **Settings → Pages → Source → Deploy from branch → main / (root)**. The site will publish at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- Certification cards show a compressed copy of each certificate image (from `certificate pictures/`) — click to view full-size in a lightbox, plus a link to the original Coursera/Certopus verification page from `links of certificate.docx`.
- Newsletter cards show a compressed first-page preview (from the page-1 JPGs you exported into `newsletters/`) — click to view full-size in a lightbox, plus View/Download buttons for the full multi-page PDF.
- Newsletter and resume PDFs open in a new tab with a separate download button.
- The video reels are included directly as `<video>` elements — total size is ~21MB, which is fine for GitHub/GitHub Pages but worth knowing if you add more.
