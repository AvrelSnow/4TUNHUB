# Pictures and 3D models on Cloudflare Pages

Why: `docs/scaling-and-security-plan.md`, section 7. Steps 1 and 2 were done on 2026-12-29, the check
passed (213 files, all identical) and the switch is **on** in `netlify.toml`. It reaches visitors at the
next merge to `main`. The files stay in `public/`, so switching back is one line.

## 1. Create the project (owner, once)

In the Cloudflare account that has the Lab: **Workers & Pages**, create a **Pages** project,
**connect to Git**, repository `4TUNHUB` (allow Cloudflare to read it if it is not in the list).

| Field | Value |
|---|---|
| Project name | `4tunhub-files` |
| Production branch | the branch that carries this file, until it is merged; then `main` |
| Framework preset | None |
| Build command | `node scripts/assets-site.mjs` |
| Build output directory | `assets-site` |
| Environment variable | `SKIP_DEPENDENCY_INSTALL` = `1` |

The build log must end with a line like `assets-site: 288 files, 17.0 MB` (2026-12-30, with the lesson pictures).

## 2. Give it its address (owner, once)

1. In the project: **Custom domains**, add `files.4tunhub.com`. Do this first, then the DNS record.
2. Where the DNS of 4tunhub.com is managed, add one record: type `CNAME`, name `files`, value
   the project's `….pages.dev` address. Nothing else in the DNS changes.

## 3. Check, then switch on

1. `node scripts/assets-site.mjs check https://files.4tunhub.com` compares every file online with ours.
2. No problem: remove the `#` before `NEXT_PUBLIC_ASSETS_URL` in `netlify.toml`.
3. Look at the free deploy preview: home, a project, a 3D model, `/privacy`. Then merge once.
4. **After the merge, before the branch is deleted:** Cloudflare, **Settings, Build, Branch control**:
   production branch `main`. Until then new pictures on `main` do not reach Cloudflare. Preview
   branches are already **None**.

## Afterwards

- A picture that changes gets a **new file name**: browsers keep the old one for a day, and may show
  it once more for up to a week.
- New pictures go up by themselves at each merge to `main`. Run the check after a merge that adds some.
- Films stay on our site: Cloudflare Pages
  [ignores partial requests](https://developers.cloudflare.com/pages/configuration/serving-pages/),
  which Safari needs for video.
- To switch off: put the `#` back and deploy.
- If Cloudflare is down while the switch is on, pages still open, without their pictures.
