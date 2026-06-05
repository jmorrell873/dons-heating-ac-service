# Dons Heating And A/C Service — Website

A simple, mobile-first static website for **Dons Heating And A/C Service** in Angola, NY. Built with plain HTML, CSS, and a small amount of JavaScript. Styled with [Tailwind CSS](https://tailwindcss.com/) via CDN — no build step required.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home — hero, service highlights, about snippet |
| `about.html` | Business story and team (placeholder copy) |
| `services.html` | Three HVAC services (placeholder copy) |
| `contact.html` | Contact form + phone number |
| `reviews.html` | Three review cards (placeholder copy) |

## Preview Locally

Open any `.html` file directly in your browser, or run a simple local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (if npx is available)
npx serve .
```

Then visit `http://localhost:8000`.

## Deploy on Netlify

Netlify can host this site for free with no build configuration.

### Option A — Drag and drop

1. Go to [https://app.netlify.com](https://app.netlify.com) and sign in (or create an account).
2. Drag the entire project folder onto the Netlify dashboard.
3. Netlify uploads and deploys the site. You'll get a URL like `https://random-name.netlify.app`.
4. Optionally set a custom domain under **Site settings → Domain management**.

### Option B — Git-based deploy

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, click **Add new site → Import an existing project**.
3. Connect your Git provider and select the repository.
4. Build settings:
   - **Build command:** leave empty
   - **Publish directory:** `.` (the repo root)
5. Click **Deploy site**.

No `netlify.toml` is required, but you can add one later for redirects or headers if needed.

## Connect the Contact Form (Formspree)

The contact form on `contact.html` uses a placeholder Formspree endpoint. Replace it with your real form ID:

1. Create a free account at [https://formspree.io](https://formspree.io).
2. Create a new form and copy your form endpoint (e.g. `https://formspree.io/f/xyzabcde`).
3. Open `contact.html` and find this line in the `<form>` tag:

   ```html
   action="https://formspree.io/f/PASTE_FORMSPREE_ID_HERE"
   ```

4. Replace `PASTE_FORMSPREE_ID_HERE` with your actual form ID:

   ```html
   action="https://formspree.io/f/xyzabcde"
   ```

5. Save and redeploy. Test by submitting the form — you should receive an email from Formspree.

## Customization

- **Placeholder copy** is marked with `<!-- PLACEHOLDER -->` comments in `about.html`, `services.html`, `reviews.html`, and `contact.html`.
- **Colors** are defined in each page's Tailwind config and in `styles.css` (`cream`, `warm`, `charcoal`, `accent`).
- **Favicon:** `favicon.ico` and `favicon.svg` are included. Replace them with your own logo if desired.

## File Structure

```
DonsHVAC/
├── index.html
├── about.html
├── services.html
├── contact.html
├── reviews.html
├── styles.css
├── main.js
├── favicon.ico
├── favicon.svg
└── README.md
```
