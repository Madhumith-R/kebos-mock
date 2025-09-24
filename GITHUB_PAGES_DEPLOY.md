# GitHub Pages Deployment Instructions

1. **Repository Setup**
   - Make sure your project is pushed to a GitHub repository.

2. **Update Vite Config**
   - The `base` in your `vite.config.ts` is set to `/Kebos/`. If your repo name is different, update it to `/<your-repo-name>/`.

3. **Install gh-pages**
   - Run: `npm install --save-dev gh-pages`

4. **Update package.json scripts**
   - Add the following scripts:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

5. **Deploy**
   - Run: `npm run deploy`

6. **Enable GitHub Pages**
   - Go to your repo on GitHub → Settings → Pages.
   - Set source to `gh-pages` branch and `/ (root)`.

7. **Access Your Site**
   - After a few minutes, your site will be live at:
     `https://<your-username>.github.io/<your-repo-name>/`

---

## Example package.json scripts section

```json
"scripts": {
  ...existing scripts,
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

---

## Troubleshooting
- If you see a blank page, check the `base` in `vite.config.ts` matches your repo name.
- Make sure all assets are referenced with relative paths.
