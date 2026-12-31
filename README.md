# Entang Wang — Personal Academic Homepage

Minimalist static academic homepage built with plain HTML and CSS (no build pipeline, ready for GitHub Pages).

## Structure

- `index.html` — About & Education page
- `publications.html` — Publications & Preprints page
- `assets/Entang_Wang_CV.pdf` — Curriculum Vitae PDF (linked directly from the navigation bar)
- `style.css` — Shared responsive layout, typography, and theme variables
- `main.js` — Click-to-copy email handler and toast notification
- `images/profile-1.jpg`, `images/profile-2.jpg` — Randomly selected square profile avatars (fixed per browser session)
- `.nojekyll` — Disables Jekyll processing on GitHub Pages
- `robots.txt` — Search engine crawl configuration

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Customization Checklist

1. **Avatar**: Place your photo in `images/profile.jpg` (or `.png`) and update `<img class="sidebar-avatar" src="images/profile.svg" ...>` in `index.html` and `publications.html`.
2. **Links**: Update the `mailto:` email address and Google Scholar URL in both `index.html` and `publications.html`.
3. **Theme Color**: Adjust `--sidebar-bg`, `--accent`, and `--accent-hover` at the top of `style.css`.
4. **Publications**: Add direct PDF/Code/journal links in `publications.html`.

## Deploy to GitHub Pages

1. Create a public GitHub repository named `Maxewang0220.github.io`.
2. Initialize and push this directory to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial personal homepage"
   git branch -M main
   git remote add origin git@github.com:Maxewang0220/Maxewang0220.github.io.git
   git push -u origin main
   ```
3. In GitHub repository **Settings → Pages**, set Source to **Deploy from a branch** (`main` / `/ (root)`).
