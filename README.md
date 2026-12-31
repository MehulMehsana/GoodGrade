# GOOD GRADE — Single-Origin Dry Fruits Website

A static, editorial luxury showcase website for **GOOD GRADE**. Zero build step, zero npm dependencies, and 100% ready for GitHub upload and **Hostinger** deployment.

## Features
- Brand-exclusive identity: **GOOD GRADE**
- Bespoke high-resolution, bowl-free dry fruit editorial photography (`assets/`)
- **No prices displayed** — curated inquiry catalog with pack-size preference (`250g`, `500g`, `1kg`)
- Interactive **The Good Grade Standard** grading metrics & accordion
- **Custom 4-Lot Tasting Box** builder (1kg assortment)
- Live search overlay, quick-view sensory meters, and slide-out **Selection & Inquiry Drawer**
- Direct email inquiry handoff (`hello@goodgrade.com` — replace with your real email before launch)
- Preconfigured `.htaccess` for Hostinger caching, compression, and security headers

## Folder Structure
```text
good-grade/
├── index.html        # Main HTML page
├── styles.css        # Complete responsive styling & design tokens
├── script.js         # Interactive filters, tasting box, quick-view & inquiry drawer
├── favicon.svg       # Brand diamond favicon
├── .htaccess         # Hostinger Apache caching & compression rules
├── .gitignore        # Git ignore rules
├── README.md         # Deployment instructions
└── assets/           # Bowl-free editorial dry fruit photography
    ├── almonds.jpg
    ├── cashews.jpg
    ├── dates.jpg
    ├── figs.jpg
    ├── hero-spread.jpg
    ├── origin-craft.jpg
    ├── pistachios.jpg
    └── walnuts.jpg
```

## Deploy to Hostinger via GitHub

### Step 1: Upload Code to GitHub
1. Sign in to GitHub and click **New repository** (name it `good-grade`).
2. Upload all files inside this folder (**including** `assets/`, `.htaccess`, `index.html`, `styles.css`, `script.js`, `favicon.svg`):
   - **Option A (Browser Upload):** Click **uploading an existing file** on your new empty repo, drag all files and the `assets` folder into the upload box, and click **Commit changes**.
   - **Option B (Git CLI):**
     ```bash
     git remote add origin https://github.com/<YOUR-USERNAME>/good-grade.git
     git branch -M main
     git push -u origin main
     ```
     *(If using a private repository, connect your GitHub SSH key in Hostinger hPanel first.)*

### Step 2: Deploy in Hostinger (hPanel)
1. Log in to **Hostinger hPanel** → open your domain's **Websites → Manage**.
2. Go to **Advanced → Git** (or **Deployments → Git**).
3. Enter your GitHub repository details:
   - **Repository:** `https://github.com/<YOUR-USERNAME>/good-grade.git`
   - **Branch:** `main`
   - **Install Path:** leave blank (or `public_html` so it deploys straight to your domain root).
4. Click **Create** and then **Deploy**.
5. *(Optional)* Enable **Auto Deployment** using the webhook URL Hostinger shows so future GitHub pushes update your live site automatically.

## Customization Checklist
- **Contact Email:** Replace `hello@goodgrade.com` in `index.html` and `script.js` with your real business email.
- **Add/Edit Lots:** Update the `PRODUCTS` array at the top of `script.js`.
