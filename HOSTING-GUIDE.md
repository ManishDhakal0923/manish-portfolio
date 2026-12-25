# Publish your portfolio with GitHub Pages

1. Edit `index.html`: replace `YOUR_EMAIL@example.com` and `YOUR_GITHUB`; check all personal details.
2. Create a free account at https://github.com/.
3. Create a **Public** repository named `manish-portfolio`.
4. Upload the contents of this folder (not the ZIP). Keep `index.html` at the repository root, then commit.
5. Open repository **Settings → Pages**. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Your preview URL will be `https://YOUR-USERNAME.github.io/manish-portfolio/`.

## Connect manishdhakal1.com.np
1. In repository **Settings → Pages → Custom domain**, enter `manishdhakal1.com.np` and save.
2. In your domain registrar's DNS panel add these records:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-USERNAME.github.io |

Replace `YOUR-USERNAME` with your GitHub username. If `@` isn't accepted, use the root/blank host option. Remove only conflicting root or www records pointing to old hosting; don't delete unrelated MX/TXT records.
3. Wait for GitHub's DNS check, then enable **Enforce HTTPS** when it appears. DNS and HTTPS can take time to activate.

GitHub Pages offers free hosting for this static site. You must have access to your domain's DNS settings to connect the custom domain.
