# Deployment guide (GitHub + Vercel)

These are steps for you to perform. Nothing here has been done yet: the project is not a git repository, has no remote and has not been deployed.

## 1. Before you start

- Decide the final production URL, for example `https://www.example.org`. It affects every canonical URL.
- Run locally: `npm install`, `npm run lint`, `npm run build`. Fix any errors before deploying.
- Make sure `.env.local` and `node_modules` are not committed (the project's `.gitignore` already excludes `node_modules`, `.next`, `.env`, `.env*.local` and `*.tsbuildinfo`; check it before the first commit).

## 2. Create the GitHub repository

1. On github.com, create a new repository (private is fine). Do not add a README or license there.
2. In the project folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
3. Confirm `.env.local` did not get uploaded.

## 3. Import into Vercel

1. Sign in at vercel.com (a GitHub login is simplest). Choose Add New, then Project, then import the repository.
2. Framework preset: Next.js (detected automatically). Build command `npm run build`, output default, install command default.
3. Node.js version: in Project Settings, General, choose 20.x or newer (Next.js 16 needs 20.9+).
4. Environment Variables (before the first deploy), for Production (and Preview if you want):

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Exact production URL, with `https://` and no trailing slash, e.g. `https://www.example.org` |

   Canonical tags, `sitemap.xml`, `robots.txt`, JSON-LD (Organization, WebSite, Article, FAQPage, breadcrumbs) and Open Graph URLs all derive from this variable. If it is missing, everything defaults to `http://localhost:3000`, which would publish wrong canonicals and a broken sitemap. The value is read at build time, so changing it requires a redeploy.
5. Click Deploy. Every push to `main` then deploys to production; other branches and pull requests get preview URLs. Preview URLs use whatever `NEXT_PUBLIC_SITE_URL` you set for Preview; leave previews pointing at the production URL or set them to their own URL, but do not let previews be indexed (Vercel adds `noindex` to preview deployments by default).

## 4. Custom domain and HTTPS

1. Project, Settings, Domains, add both the apex (`example.org`) and `www.example.org`.
2. At your DNS provider, create the records Vercel shows (typically an A record for the apex and a CNAME for `www`). Vercel issues and renews TLS certificates automatically; HTTPS works once DNS verifies.
3. Redirect one host to the other: in the Domains list, edit the non-preferred domain and set it to redirect (308) to the preferred one. Choose the host that matches `NEXT_PUBLIC_SITE_URL`. For example, if the URL is `https://www.example.org`, redirect `example.org` to `www.example.org`.
4. Update `NEXT_PUBLIC_SITE_URL` if it was provisional, then redeploy.

## 5. Google Search Console

1. Go to search.google.com/search-console and add a property. A Domain property (DNS TXT verification) covers www, apex and http/https; a URL-prefix property for the exact production URL is simpler if DNS access is awkward.
2. Verify ownership as instructed.
3. Sitemaps, submit `sitemap.xml`.
4. Use URL Inspection on the home page and one article to request indexing, and later check the Pages report for exclusions.

## 6. Analytics (optional, not set up)

The site currently has no analytics or tracking, and the privacy policy says so. Adding any analytics (including Vercel Analytics, Google Analytics, or similar) changes what data is collected. If you add it you must first: update `/privacy-policy` (and the footer or any statement that says there is no tracking), consider consent requirements for your audience, and prefer a cookie-free privacy-focused tool. Search Console alone needs no site changes.

## 7. Security headers and why `vercel.json` exists

Vercel and Next.js defaults already provide HTTPS, compression, caching and static optimization, and `next.config.ts` already sets `poweredByHeader: false` and the `/resources` redirects, so no other configuration is needed to deploy. The only file added is `vercel.json`, which sets four response headers on every route:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY` (the site is not meant to be embedded)
- `Permissions-Policy` disabling camera, microphone, geolocation, payment and USB

A Content-Security-Policy is deliberately not included. The pages contain inline JSON-LD scripts and Next.js inline bootstrap scripts, so a CSP needs nonce or hash support and must be tested in a preview deployment first. Treat it as a follow-up; a tool such as the browser console's CSP violation report helps when trying it in `Content-Security-Policy-Report-Only` mode first.

## 8. Post-deploy verification

Replace `https://www.example.org` with the real URL.

```bash
curl -s https://www.example.org/sitemap.xml | head -20
curl -s https://www.example.org/robots.txt
curl -s https://www.example.org/mental-health-awareness | grep -o '<link rel="canonical"[^>]*>'
curl -sI https://www.example.org/ | grep -i -E "x-frame|x-content|referrer|permissions"
curl -sI http://example.org/ | head -5     # should redirect to the preferred https host
curl -sI https://www.example.org/resources | head -5   # should be a 308 to /mental-health-resources
```

Check that:
- Every `<loc>` in the sitemap starts with the production URL (no `localhost`).
- robots.txt lists `Sitemap: https://.../sitemap.xml` and disallows `/api/` and `/search`.
- The canonical of each page equals its own public URL; the pillar's canonical is `/mental-health-awareness`.
- A missing URL such as `/does-not-exist` returns HTTP 404.

Then work through `docs/launch-checklist.md`.

## 9. Rollback

- Vercel: Project, Deployments, pick the last good deployment, menu, Promote to Production (or Instant Rollback). This is immediate and does not need a rebuild.
- Git: `git revert <commit>` and push; Vercel redeploys.
- If the cause was a wrong `NEXT_PUBLIC_SITE_URL`, fix the variable and redeploy (a rollback to an older deployment keeps the old value).
