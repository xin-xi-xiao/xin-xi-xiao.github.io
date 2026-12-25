# Mingjun Wang Academic Homepage

This is a single-page academic homepage prepared for GitHub Pages. The source is `index.jemdoc`, rendered by `tools/render_jemdoc.py` into `index.html`, with custom styling in `assets/main.css`.

The introduction links to three research areas and the funded project. Selected Work connects five studies to their full citations, papers and available research artifacts. Share the [AI](https://wang-mingjun.github.io/#papers-ai), [3D IC](https://wang-mingjun.github.io/#papers-3d) or [test](https://wang-mingjun.github.io/#papers-test) bibliography directly. Each paper offers a permanent link and a BibTeX preview with copy and download. Preprints are listed separately. See the [reference review and design decisions](design_analysis.md).

For the complete maintenance guide, including file roles, CV updates, local preview, debugging, and deployment, see [`HOMEPAGE_MAINTENANCE.md`](HOMEPAGE_MAINTENANCE.md).

For the optional synchronized mirror at `https://wang-mingjun.github.io/`, including organization creation, least-privilege token setup, automatic synchronization, verification, and rollback, see [`HOMEPAGE_MIRROR_SETUP.md`](HOMEPAGE_MIRROR_SETUP.md).

## Local Build

```bash
cd /data0/wangmingjun_homepage
python3 tools/render_jemdoc.py index.jemdoc
python3 tools/check_site.py
```

After a change to the portrait, affiliation, canonical domain, featured diagrams or research areas, run `node tools/render_share.cjs` after the HTML build. Review and commit `assets/share.png` with the page. This optional step uses the Playwright setup in the maintenance guide.

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

## Publish to GitHub Pages

```bash
git status --short
git add index.jemdoc index.html assets/main.css assets/section-nav.js assets/share.png assets/cv.pdf sitemap.xml
git commit -m "feat: update academic homepage"
git push -u origin main
```

The editable source repository `xin-xi-xiao/xin-xi-xiao.github.io` continues to publish at `https://xin-xi-xiao.github.io/`. Its synchronized public counterpart is `https://wang-mingjun.github.io/`, which is the site's preferred canonical address.

The renderer uses `https://wang-mingjun.github.io/` as the default canonical address. To prepare a build for a verified replacement domain, set `HOMEPAGE_URL` when rendering:

```bash
HOMEPAGE_URL=https://www.example.com/ python3 tools/render_jemdoc.py index.jemdoc
```

Do not change the canonical URL or add a `CNAME` file until the target GitHub account or custom domain is under your control. See the alternate-address section in [`HOMEPAGE_MAINTENANCE.md`](HOMEPAGE_MAINTENANCE.md).

## Content Policy Used Here

The homepage includes accepted or publicly verifiable research outputs only. Public preprints are listed separately; private submissions and intellectual-property records are omitted. Awards, education, service, projects, and skills were reorganized from the local CV files supplied in this directory.

The public CV is stored at `assets/cv.pdf`. Its editable Overleaf checkout is `/data0/mingjun_cv_overleaf`: compile `main_forweb.tex` for the public download and `main_forself.tex` for the full personal version. Both share `cv_content.tex`, `cv_style.tex`, and `cv_publications.tex`; the full version also includes `cv_private.tex`. The original supplied PDFs are reference inputs and are not overwritten.

After editing publications in `index.jemdoc`, synchronize the CV records with:

```bash
python3 tools/export_cv_publications.py /data0/mingjun_cv_overleaf/cv_publications.tex
```

Compile the public CV, replace `assets/cv.pdf`, update its cache version in `index.jemdoc`, render, test, and push. Do not upload the full personal CV or source proposals to the public site. Stage newly added public assets explicitly rather than using `git add -A`.

The homepage covers **LLM4EDA / AI4EDA for chip design**, **3D IC physical design** and **Design for Test**. Research links to representative papers and the awarded NSFC project. Publications are grouped by year with first/co-first papers first. Topic filters overlap; the December 2026 list has 26 formal papers (23 conference papers and 3 journal articles, 14 first/co-first) and one separate public preprint. Keep arXiv versions of accepted work on the corresponding conference or journal record. Only shared roles receive badges: `†` for equal contribution and `‡` for co-corresponding authors. Forthcoming papers are marked as accepted.

Google's verification endpoint is `googleeb48c6bcf48b80a4.html`. The downloaded `googleeb48c6bcf48b80a4 (1).html` has identical content and is retained locally, not published as a second endpoint. Canonical and sitemap URLs remain `https://wang-mingjun.github.io/`.

Bing's XML verification endpoint is `https://wang-mingjun.github.io/BingSiteAuth.xml`. Keep `BingSiteAuth.xml` at the repository root with its original verification value, including after verification succeeds. The existing mirror workflow publishes it to both sites; no HTML meta tag or DNS change is needed for this method.

Optional browser checks use `tools/check_layout.cjs` with Playwright and `@axe-core/playwright`; see the maintenance guide for installation. Run `node tools/check_layout.cjs` for a local, browser-only test without a server, or pass an output directory and a preview URL. The tests cover 320, 375, 768, 896 and 1440 px layouts, asset loading, news, search, filters, research shortcuts, paper links, anchor visibility, publication borders and automated accessibility checks.

The compact `WM` chip/AI mark has two roles: the complete mark appears beside the navigation name, while a circular variant is published at the stable root path `favicon.png` for browser tabs and Google Search results. The normalized square master is `assets/brand-mark-512.png`; smaller files in `assets/` are purpose-sized for browser and device displays.

## Public Sources Cross-Checked

- Google Scholar profile supplied by the owner: `https://scholar.google.com/citations?user=E9aUbvAAAAAJ`
- IEEE Xplore document `11523085`
- OpenReview / ICLR for CircuitNet 3.0
- PMLR / OpenReview for ICML 2025 RTLDistil
- DBLP and conference/program records for ITC-Asia 2024, ICCAD 2024, ASP-DAC 2025, ISEDA 2025, DAC 2025, ICCAD 2025, ASP-DAC 2026, DAC 2026, and ICML 2026
- CUHK research portal and Prof. Bei Yu's publication pages
- Local CUHK, ICT/CAS, and PKU logo files supplied in this directory
