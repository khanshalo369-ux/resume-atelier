# Resume Atelier — Luxury CV Builder

A responsive, browser-based CV builder made with **HTML, CSS and JavaScript** for a 4th-semester Web Technology project.

## Features
- Live CV preview while typing
- Three CV layouts: Classic, Modern and Minimal
- Add and remove multiple education and experience entries
- Skills, projects, contact details and professional summary
- Save CV details in browser Local Storage
- Print / Save as PDF using the browser print dialog
- Responsive layout for mobile, tablet and desktop
- No backend, account, API key or paid hosting required

## Run locally
1. Download and extract the ZIP.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Fill in the editor and choose a template.
4. Click **Save my details** to store your entries in that browser.
5. Click **Download PDF**. In the print dialog, choose **Save as PDF**.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `resume-atelier`.
2. Upload `index.html`, `style.css`, `script.js` and this `README.md` to the repository's root (not inside another folder).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait a minute or two. GitHub will show your live website URL in the Pages section. It will usually look like `https://YOUR-USERNAME.github.io/resume-atelier/`.

## Important notes
- The project is frontend-only. It does not upload CV information to a server.
- Local Storage is specific to the browser and device where the user entered the data.
- PDF export uses the browser's print feature. Select A4 paper and enable background graphics for the intended design.
- Google Fonts are loaded from the internet; the site still works with fallback fonts if they are unavailable.

## Suggested project explanation for viva
“Resume Atelier is a responsive CV builder developed using HTML for structure, CSS for layout and styling, and JavaScript for interactivity. JavaScript reads form inputs and updates the CV preview dynamically. Local Storage saves the user's information in the same browser. The PDF feature uses the browser print dialog, and GitHub Pages hosts the static website.”
