# Arafat Alvi — Personal Portfolio

A responsive personal portfolio built with HTML, CSS and vanilla JavaScript. No npm, build step or framework is required.

## Preview locally

1. Extract the ZIP file.
2. Open a terminal in the `portfolio` folder.
3. Run `python -m http.server 8000`.
4. Visit `http://localhost:8000`.

You can also open `index.html` directly, but a local server is recommended for video playback and browser features.

## Project structure

- `index.html` — page content, metadata and links.
- `css/style.css` — theme, responsive layout and animations.
- `js/script.js` — navigation, skill tabs, scroll reveals, video and copy-email interaction.
- `assets/images/` — profile, education and custom vector illustrations.
- `assets/fonts/` — locally hosted Newsreader and Manrope font files.
- `assets/hero.*` and `assets/blink.*` — short muted hero animation clips with MP4/WebM fallbacks.

## Edit your information

Open `index.html` and update the text, education details, email address and social links. The hero photo is `assets/profile.webp`; its smaller responsive version is `assets/images/profile-720.webp`. Update both when replacing the portrait.

The five editable vector illustrations are `design.svg`, `canva.svg`, `ai.svg`, `story.svg` and `edu.svg` inside `assets/images/`. They are original SVG artwork, so colours and shapes can be adjusted in a vector editor.

Change the colour palette at the top of `css/style.css` in the `:root` block. Animation and interaction settings are in `js/script.js` and the motion section of the stylesheet. The site respects the visitor's reduced-motion preference.

## Publish with GitHub Pages

This project is prepared for the repository `alviarafat05-glitch/my-portfolio`. Upload the **contents** of this folder to the repository root so `index.html` is at the top level. Then: 

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then save.
4. After GitHub Pages finishes deploying, the site URL should be `https://alviarafat05-glitch.github.io/my-portfolio/`.

The `.nojekyll` file is included so GitHub Pages serves the project as-is.

## Notes

The listed email and social links are public when the site is published. Review them before sharing the site. The project cards are labelled as works in progress until actual samples are added.
