# Mingjun Wang Homepage Maintenance Guide

This document explains how the homepage is organized, how each file is used, and how to update, preview, debug, and deploy the site.

## December 2026 publication and funding update

The 21 December audit covers 26 accepted or published papers (23 conference papers and three journal articles, 14 first/co-first), plus one public preprint. It includes all 16 bylines in the CUHK group list and all 14 titles visible on the [Scholar profile](https://scholar.google.com/citations?user=E9aUbvAAAAAJ&hl=en) at the time of review. The lists overlap. Check affiliations and coauthors before attributing a same-name record. See the per-paper table below.

Set `data-topics` on each `.pub-card` in `#paper-list` to one or more space-separated keys: `ai`, `3d`, `test`. A cross-listed paper is still a single record. Counts and empty years are handled in `assets/section-nav.js`. Direct links to filtered-out papers restore the full list. Without JavaScript every paper remains readable. Update expected counts in all three test scripts after adding records.

Research Funding (`#nsfc`) lists the funded project title, research question, PI role, host institution, program and dates. Keep identifiers and amounts out of both the site and CVs. Update `cv_content.tex` in the separate CV project and compile both editions. Do not upload grant documents or correspondence.

The introduction is `#about`. Selected Work features three illustrated entries in `.highlights` and two resource entries in `.related-work`. Each title points to an existing record. Keep its venue, measured result and comparison baseline in sync with that record. Each external `.outbound` URL must also appear in the corresponding `.pub-links`. Keep paper IDs stable: the link button copies the canonical site URL plus the ID, even on the mirror. The local schematics are `assets/silica-bench.svg`, `assets/cu-3d.svg` and `assets/domsim.svg` (300 × 120). The text must stand alone. Keep the newest three news entries above the native `details` element and the previous five inside it.

The research shortcuts `#papers-ai`, `#papers-3d` and `#papers-test` open the corresponding topic. The counts next to the research headings describe the entire collection. The counts on the publication tabs recalculate for the search query. Searches include the short ID, title, tags, byline, profile name, citation and summary. Preserve the published byline even if the spelling differs (HighTPI). Preprints remain separate. **All publications** clears the topic and search. Compact view keeps bylines and sources visible, expands a paper reached by its fragment, and does not affect printed output.

### Selected Work and publication checks (26 December 2026)

The title in a featured project links to the bibliographic record and the conference or journal name links to the source. With JavaScript, the diagram opens a short study in the native `#study` dialog. For a project linked to `#pub-example`, add a matching `<template id="study-example">` in `index.jemdoc`. Include a question in an h2, the comparison group, a result and a source link. Without the template or modal support, the image remains part of the title link. In `.study-bars`, start each dd with the positive numeric value followed by its unit. Bar lengths are relative to the maximum in that study only. Check the original paper before changing a value.

Conference metadata uses **full name · city, country · day range month year**. Add a state abbreviation for US venues. Mark the conference name with `data-bib="booktitle"`, the location with `data-bib="venue"` and the date with `class="event-date"`. Use full event dates, including workshop days. Keep the year in the badge. Journal records use **title · volume(issue) · pp. start–end or Article identifier · year**. Do not use an online-first year as the issue year. Use the published spelling of a name, even when it differs from the profile.

Check the following sources again for new editions or changes:

| Series | References |
|---|---|
| ICLR / ICML | [ICLR 2027, San Francisco](https://iclr.cc/Conferences/2027), [ICLR 2026, Rio de Janeiro](https://iclr.cc/Conferences/2026), [ICML 2026, Seoul](https://icml.cc/Conferences/2026), [ICML 2025, Vancouver](https://icml.cc/Conferences/2025) |
| ASP-DAC / DATE | [Tokyo 2027](https://www.aspdac.com/aspdac2027/), [Hong Kong 2026](https://www.aspdac.com/aspdac2026/), [Tokyo 2025](https://www.aspdac.com/aspdac2025/), [DATE, Dresden](https://www.date-conference.com/) |
| ICCAD / ICCD | [San Jose](https://iccad.com/2026), [Munich](https://2025.iccad.com/), [Newark, NJ](https://dblp.org/db/conf/iccad/iccad2024.html), [ICCD, Hong Kong](https://easychair.org/cfp/iccd2026). Use the actual ICCAD 2024 hotel location in New Jersey, not the publisher's city field. |
| DAC / ISEDA | [DAC 2026, Long Beach](https://doi.org/10.1145/3770743.3812688), [DAC 2025, San Francisco](https://doi.org/10.1109/DAC63849.2025.11132437), [ISEDA, Hong Kong](https://www.eda2.com/iseda2025/) |
| Test | [VTS, Tempe](https://www.proceedings.com/content/080/080652webtoc.pdf), [ITC-Asia, Changsha](https://www.proceedings.com/content/076/076119webtoc.pdf), [ATS, Ahmedabad](https://doi.org/10.1109/ATS64447.2024.10915319) |

All 14 existing DOIs were checked against Crossref records. A DOI can be valid even when the publisher responds with a browser challenge. Do not treat HTTP 200 by itself as proof of the right content. Compare the title, authors and publication identifiers; check the PDF's opening page or the actual program page. Keep an author-hosted full text link where verified. Poster, Slides, Code and Dataset links should take readers to the specific resource, not a generic lab page. Recheck attachments against [the CUHK bibliography](https://www.cse.cuhk.edu.hk/~byu/publications.html). The new links include the ICLR proceedings PDF and CircuitNet poster, an author PDF for AnalogVerifier in place of an unreliable raw download, the ICML presentations, and slide decks for the verification survey, VIRTUAL, RTLDistil and MOSS.

The CV profile uses the public topic fragments directly; preserve them when reorganizing the filters. After changing a venue or primary link, regenerate `cv_publications.tex` and compile **both** editions. Check the last page and verify no grant numbers or private appendices appear in `assets/cv.pdf`.

### Citation exports

Each record supplies its own BibTeX preview. In `index.jemdoc`, wrap the exact conference name in `<span data-bib="booktitle">…</span>` inside `.meta`, excluding city and dates. For journals, mark `journal`, `volume`, `number` and either `pages` or the article identifier `eid`. For a preprint mark the arXiv number as `eprint`. Follow the existing SILICA-Bench, DomSim, LPCM and Graph World Models entries. Include the year at the end of `.venue` and keep each byline comma-separated with a final period. A DOI should be the first public link when available.

`assets/section-nav.js` derives the author list, year, title and source from that record, removing the contribution symbols from exported names. The result is a site-generated citation, not a verbatim publisher export. After publication, replace provisional links and remove the Accepted status. Run the browser QA below to check all entries, author order, links, the citation dialog, keyboard dismissal and a downloaded file. Re-export and compare the CV if the record changed.

The site serves [Source Sans 3](assets/source-sans-3-LICENSE.txt) and [Source Serif 4](assets/source-serif-4-LICENSE.txt) locally (Latin variable normal, Fontsource 6.0.0). Retain both font licenses and the [Lucide license](assets/lucide-LICENSE.txt). The renderer initializes the theme from a saved preference or the system setting before CSS loads. The header switch in `assets/section-nav.js` saves the choice under `theme` in local storage. Check light and dark palettes in `assets/main.css`. Increment the CSS and JS query strings in `index.jemdoc` when these assets change, separately from the PDF version.

Lead the introduction with the current research questions and place earlier experience last. Keep names in publication bylines and advisor fields, not in the introduction or news. The introductory research links target `#research-ai`, `#research-3d`, `#nsfc` and `#research-test`. In each paper's `.pub-links`, the first link is the CV citation. Mark at most one alternative link with `data-reading` to open an accessible author copy from the title instead. The title otherwise opens the first link. With JavaScript disabled the full list of source links remains available.

### November 2026 history

**24 November publication and logo audit.** The 15 conference/journal entries naming
Mingjun Wang on [Bei Yu's publication list](https://www.cse.cuhk.edu.hk/~byu/publications.html)
are represented here. The one addition is C414, SPECTRA-3D (DATE 2027);
the equal-contribution marks for Guanqi Li and Mingjun Wang are author-confirmed.
The November list had 22 distinct works (20 conferences, two journals; 13 first/co-first).
[arXiv:2611.11475](https://arxiv.org/abs/2611.11475) links to the existing CU-3D
record, not another paper. At the time, Graph World Models was listed only in the private CV. It now appears separately under Preprints.
Publisher records take precedence where author order differs from the group list.

`assets/ict.svg` contains the five original colored emblem shapes from
`ictlogo.drawio.svg`, without the adjacent wordmark, nested viewport or draw.io
editor metadata. Use the emblem at both small sizes, not the full institutional
wordmark. Update the year links together with year headings when adding a new year.

The editable source remains this repository. The preferred website is `https://wang-mingjun.github.io/`; `https://xin-xi-xiao.github.io/` publishes the same content. Both use GitHub Pages **Deploy from a branch**, `main`, `/ (root)`, HTTPS, and no custom domain.

### Website and CV source ownership

| File | Edit/use |
| --- | --- |
| `index.jemdoc` | All public page content and authoritative public publication records |
| `tools/export_cv_publications.py` | Converts the publication records to a shared LaTeX file; requires only Python's standard library |
| `/data0/mingjun_cv_overleaf/main_forweb.tex` | Overleaf public-CV entry point; compile this for the website |
| `/data0/mingjun_cv_overleaf/main_forself.tex` | Full personal-CV entry point; not a public download |
| `cv_content.tex`, `cv_style.tex` in the Overleaf checkout | Shared CV prose, layout, skills, education, and experience |
| `cv_publications.tex` in the Overleaf checkout | Generated publication records; regenerate after editing the website |
| `cv_private.tex` in the Overleaf checkout | Personal-only work in progress and patent applications |
| `backups/20261102-before-refresh/` in the Overleaf checkout | Byte-identical original `main_forweb.tex` and `main_forself.tex`; never publish this folder |
| `assets/cv.pdf` | Compiled **public** PDF served by both websites |
| `tools/check_site.py` | Offline content/build checks; requires Python 3 and `pdftotext` (Poppler) |
| `tools/test_cv_export.py` | Tests LaTeX URL export and checks actual PDF link annotations with Poppler `pdfinfo -url` |
| `tools/check_layout.cjs` | Optional browser/accessibility checks using Playwright and axe |
| `googleeb48c6bcf48b80a4.html` | Exact Google verification endpoint; do not rename or wrap in site HTML |
| `BingSiteAuth.xml` | Bing XML verification endpoint at the published root; retain its filename and verification value |

The Google file downloaded with ` (1)` is byte-identical to the existing standard-named file. Keep the standard filename in the published root. Original CVs, research proposals, and duplicate downloads remain local reference inputs.

Both original CV files are backed up from Overleaf commit `60d0431eb36d54a5730f524cf8366b1abaaddec9`; the active entry points remain at the project root. The CV maintenance document explains the layout changes from the original Charter/11pt design. All public papers have a publisher, proceedings, or institutional publication-record link; a listing link is not labeled as a downloadable paper.

### Rebuild after content changes

```bash
cd /data0/wangmingjun_homepage
python3 tools/render_jemdoc.py index.jemdoc
python3 tools/export_cv_publications.py /data0/mingjun_cv_overleaf/cv_publications.tex
```

In Overleaf, choose `main_forweb.tex` as the **Main document**, then compile and download the PDF. Locally, with a LaTeX installation, run `latexmk -pdf main_forweb.tex` and `latexmk -pdf main_forself.tex` from `/data0/mingjun_cv_overleaf`. Tectonic is also supported: `tectonic main_forweb.tex` and `tectonic main_forself.tex`. There is no bibliography build step for these two documents.

```bash
cd /data0/wangmingjun_homepage
cp /data0/mingjun_cv_overleaf/main_forweb.pdf assets/cv.pdf
python3 tools/check_site.py
python3 tools/test_cv_export.py --pdf assets/cv.pdf --pdf /data0/mingjun_cv_overleaf/main_forself.pdf
git diff --check
git status --short
```

Update the PDF/CSS query-string version in `index.jemdoc`, the visible footer date, and `sitemap.xml` when making a new release, then render again. The publication count in `tools/check_site.py` is a release assertion: update it when intentionally adding/removing accepted papers. Check the CV and site together before staging.

### Browser QA

Install QA dependencies outside the public repository:

```bash
npm install --prefix /tmp/mingjun-browser-check playwright @axe-core/playwright
PLAYWRIGHT_BROWSERS_PATH=/tmp/mingjun-browser-check/browsers /tmp/mingjun-browser-check/node_modules/.bin/playwright install chromium
python3 -m http.server 8765 --bind 127.0.0.1
```

In another terminal:

```bash
cd /data0/wangmingjun_homepage
NODE_PATH=/tmp/mingjun-browser-check/node_modules PLAYWRIGHT_BROWSERS_PATH=/tmp/mingjun-browser-check/browsers node tools/check_layout.cjs /tmp/mingjun-homepage-qa http://127.0.0.1:8765/
```

Screenshots and `layout-report.json` are written outside the repository. Use HTTP for axe testing; `file://` can cause stylesheet-fetch warnings even when the browser visually applies CSS. Stop the preview server with Ctrl+C after testing. Automated checks do not replace visual inspection or certify all accessibility requirements.

### Share image

After rendering HTML, regenerate the 1200 × 630 social preview if the profile, canonical domain, diagrams or topic headings changed. Use the Playwright installation above; no server is needed.

```bash
NODE_PATH=/tmp/mingjun-browser-check/node_modules PLAYWRIGHT_BROWSERS_PATH=/tmp/mingjun-browser-check/browsers node tools/render_share.cjs
python3 tools/check_site.py
```

Inspect `assets/share.png` before staging it. The script pairs the three diagrams with the three research headings in page order. Keep those orders aligned. The profile and sharing metadata are in `tools/render_jemdoc.py`; the image is not generated by GitHub Pages.

### Publish and restore

Stage only reviewed public files. `git add -u` stages changes to tracked files; explicitly add any new public scripts or assets. Never stage reference proposals, private CVs, or credentials. Commit and push to the source repository; do not edit the mirror independently. Verify the source Pages build, `Sync homepage mirror`, the actual mirror-push step, and the target Pages build. Missing mirror credentials now fail the sync workflow instead of producing a misleading green skipped run.

After **Unpublish**, keep both Pages sources at `main` and `/ (root)` and create a new deployment by pushing a new commit. A no-op `git push` is insufficient. If no content has changed, `git commit --allow-empty -m "chore: republish homepage"` followed by `git push origin main` creates a trigger. If Google Search Console has an active temporary removal, cancel it before requesting indexing. Restoring the site does not instantly restore search results.

The owner confirmed the master's GPA as **3.77/4.0** on 2026-11-02; both CVs and the website use this value with Top 5%. Public and personal CVs distinguish accepted papers, published articles, and manuscripts. The public site does not claim awarded funding or production signoff from a research proposal.

The owner also confirmed that **MigSizer remains accepted**. The LLM-assisted verification survey is an invited ASP-DAC 2026 paper according to the advisor's publication record. CircuitNet 3.0 now links to its official ICLR proceedings entry, and AnalogVerifier has a direct proceedings PDF link. Quantitative simulation results identify their respective published commercial baselines.

Private application documents and source evidence are maintained outside the public repository. Do not force-add local input PDFs or DOCX files. Both English CVs exclude application strategy and confidential project material.

The November 3 screenshot follow-up updates private manuscript records and their
author contributions, without adding under-review papers to the public page or
public CV. The public research description now emphasizes fixed-budget agent
evaluation and independently verified design improvements. The CV export now uses
URL-specific escaping: ordinary LaTeX text escaping previously introduced `{}`
after `~` in some institutional PDF links. Check compiled PDF targets, not just
the appearance of the linked text.

The later research-profile refinement adds domain-adaptive continued pretraining,
SFT, and tool-feedback reinforcement learning as research interests, alongside
circuit representation learning and 3D IC implementation. It does not claim
completed model training or disclose corporate project arrangements or budgets.

## 1. Repository Purpose

This repository is the editable GitHub Pages source. Its preferred public address is:

```text
https://wang-mingjun.github.io/
```

The same content remains available at `https://xin-xi-xiao.github.io/`; its generated canonical link points search engines to the preferred address above.

The site is a pure static, single-page academic homepage. It is written in a jemdoc-like source file and rendered to plain HTML, so GitHub Pages can serve it directly without a build server.

## 2. Important Paths

```text
/data0/wangmingjun_homepage/
├── index.jemdoc              # Main editable homepage source
├── index.html                # Generated homepage served by GitHub Pages
├── assets/
│   ├── main.css              # All visual styling and responsive layout rules
│   ├── photo.jpg             # Processed portrait used in the hero area
│   ├── brand-mark-512.png    # Normalized high-resolution WM brand mark
│   ├── brand-mark-128.png    # Lightweight navigation brand mark
│   ├── favicon-48.png        # Google Search-sized round favicon
│   ├── favicon-32.png        # Browser-tab icon
│   ├── icon-192.png          # High-density browser/device icon
│   ├── apple-touch-icon.png  # iOS home-screen icon
│   ├── cuhk.png              # CUHK logo
│   ├── ict.svg               # ICT/CAS logo
│   ├── pku.png               # Peking University logo
│   └── cv.pdf                # Public CV downloaded from the homepage
├── favicon.png                # Stable round favicon URL for Google Search
├── tools/
│   └── render_jemdoc.py      # Renderer: converts index.jemdoc to index.html
├── README.md                 # Short repository overview
├── design_analysis.md        # Design rationale based on Bei Yu and Yao Lai pages
└── HOMEPAGE_MAINTENANCE.md   # This maintenance guide
```

## 3. What To Edit

Edit `index.jemdoc` for content:

- Hero name, affiliation, bio, representative papers, links
- About section
- News entries
- Research interest cards
- Education rows
- Selected Publications
- Research Experience
- Honors & Awards
- Leadership & Service
- Skills
- Contact and footer

Edit `assets/main.css` for appearance:

- Page width, fonts, colors, spacing
- Portrait size and shape
- Logo alignment
- Publication cards
- Awards table
- Mobile responsive behavior

Edit `tools/render_jemdoc.py` only when changing generated HTML structure, metadata, or how jemdoc blocks are converted.

Do not edit `index.html` by hand. It is generated from `index.jemdoc`.

## 4. Current Content Rules

The homepage intentionally includes only accepted or publicly verifiable academic content.

Keep:

- Accepted conference papers
- Accepted journal papers
- Publicly visible Early Access journal papers
- Author-approved public preprints in `#preprints`, outside `#paper-list` and its counts. Once accepted, move the record to its publication year, with the DOI or publisher first and the arXiv link on the same card.
- Confirmed awards, education, service, skills, and project experience

Exclude:

- Patents
- Non-public manuscripts and review outcomes without confirmation
- Duplicate awards
- Overly promotional claims not supported by the CV or public sources

## 5. Current Research Narrative

The homepage foregrounds:

```text
LLM4EDA / AI4EDA · 3D IC
```

The intended emphasis is:

1. LLM4EDA / AI4EDA: circuit representations, knowledge transfer, LLM-based verification and optimization, and tool-using agents.
2. 3D IC design automation: legality-aware RTL-to-GDS flows, hybrid-bonding integration, early timing prediction, and setup/hold timing closure.
3. Fault simulation and functional safety remain an engineering and research foundation supporting both primary directions.

Fault simulation remains visible because it is an important foundation in the publication record and industry/research experience. The site now presents it as a strong supporting thread rather than the only central identity.

## 6. CV PDF Policy

The public CV is stored at the stable path:

```text
assets/cv.pdf
```

The CV links and buttons point to this path. Keep the filename unchanged when replacing the PDF.

To publish or update the CV:

```bash
cd /data0/wangmingjun_homepage
cp "/path/to/latest_cv.pdf" assets/cv.pdf
python3 tools/render_jemdoc.py index.jemdoc
git add -u
git commit -m "docs: update public cv"
git push -u origin main
```

Use the exact filename `cv.pdf` so the existing links continue to work.

If the browser still opens an older CV after deployment, add a cache version in `index.jemdoc`, for example:

```html
href="assets/cv.pdf?v=20260601"
```

Then rebuild and push.

## 7. Image and Logo Updates

Personal brand mark:

```text
assets/brand-mark-512.png
assets/brand-mark-128.png
assets/favicon-48.png
assets/favicon-32.png
assets/icon-192.png
assets/apple-touch-icon.png
favicon.png
```

The 512 px file is the normalized square master. The 128 px file is displayed beside the name in the sticky navigation. The round `favicon.png` is the stable Google Search and browser identity, while the 48/32/180/192 px variants serve individual browser and device surfaces. Keep the visible navigation mark at approximately 28 px so it supports the name without competing with the portrait. When replacing the artwork, regenerate all variants from the same square crop, keep the root `favicon.png` path unchanged, update the cache version for the smaller variants in `tools/render_jemdoc.py`, and rebuild `index.html`.

Portrait:

```text
assets/photo.jpg
```

The current portrait is displayed as a compact rounded rectangle, not a circle. The CSS class is:

```css
.portrait-card
```

Affiliation logos:

```text
assets/cuhk.png
assets/ict.svg
assets/pku.png
```

The hero-area logos are wrapped in equal-size `.logo-frame` boxes so that CUHK, ICT/CAS, and PKU align visually even if the source image canvases differ.

If replacing a logo, keep the filename unchanged or update both `index.jemdoc` and any relevant documentation.

## 8. Publication Updates

Each publication card is in `index.jemdoc` inside:

```html
<section id="publications">
```

Each paper should include:

- Venue badge, such as `ICML 2025` or `IEEE TCAD 2025`
- Type badge: `Conference` or `Journal`
- Title
- Authors, with `<strong>Mingjun Wang</strong>`
- Metadata line with the full venue and year. For journals, use the final volume, issue and pages when assigned.
- Short factual description
- Public links when available

For co-first-author papers, use:

```html
<span class="role-badge">Co-first †</span>
```

and keep the note:

```text
† Equal contribution.
```

Recommended publication ordering:

1. Year descending
2. Within the same year, first-author/co-first AI4EDA and 3D IC papers first
3. Journal papers remain clearly visible, especially IEEE TCAD
4. Fault simulation and functional-safety papers remain included as the foundation thread

### Per-paper audit (2026-12-21)

Keep one `.pub-tags` group per record: venue/year, conference or journal, special authorship (only when applicable), format or distinction, then status when needed. Bold Mingjun in every byline. Only display a role badge for shared first (†) or shared corresponding (‡) authorship; mark the relevant names, using the paper's footnote or author confirmation rather than inferring contribution from order. Ordinary first authors and co-authors need no badge. Format (`Poster`, `Invited Paper`, `Position Paper`) is separate from recognition (`Spotlight`, `Best Paper Nomination`). Use `Accepted` for forthcoming entries; the absence of that badge does not assert that a publisher DOI is live.

Search `Mingjun Wang`, `Minjun Wang` and `王铭珺`. Never import a whole same-name profile. Check institution, coauthors and title; verify exceptions with the author. Preserve the publication's spelling in `<strong>` even for HighTPI. The exporter uses that name for bold text in the PDFs.

Put the most useful verified destination first: it is also the title link in both CVs. Distinguish a conference program, a group listing, an author PDF and the published article. Report experimental results with their measured quantity, benchmark and comparator where applicable, rather than an undated citation count. Cross-checks against [Bei Yu's publication list](https://www.cse.cuhk.edu.hk/~byu/publications.html) matched all 16 entries listing Mingjun on that page; it is not a complete list of his work without Bei Yu.

| Work / primary record | Venue | Mingjun's role | Audit note |
|---|---|---|---|
| [SILICA-Bench](https://openreview.net/forum?id=ali4PgRT0U) | ICLR 2027 | Co-first † | Accepted 17 Dec 2026, CUHK C437. Mingjun Wang and Xiaoyi Liu share first authorship. Revised abstract: 36 designs in eight domains, six systems, 1,944 scheduled runs. |
| [CU-3D](https://arxiv.org/pdf/2611.11475v2) | ASP-DAC 2027 | Co-first † | Invited. The v2 PDF, p. 1, credits Mingjun Wang and Guanqi Li equally. Section 8.2: 10 post-route designs checked; Table 2: five paired 2D/3D comparisons, 1–28 ps improvement in worst setup slack. Use the versioned paper rather than the abstract landing page for these figures. |
| [SPECTRA-3D](https://sklp.ict.ac.cn/xwzx/202612/t20261209_868770.html) | DATE 2027 | Co-first † | Accepted; CUHK C414. ICT confirms shared first authorship and the five-design, three-budget comparison. |
| [HOIST](https://yf0812.github.io/_pages/paper/ASPDAC27_HOIST_zhongru.pdf) | ASP-DAC 2027 | Co-corresponding ‡ | Invited status is not claimed; corresponding authors confirmed on the author PDF. |
| [Logic Resynthesis](https://easychair.org/smart-program/ASP-DAC2027/2027-01-28.html#talk:329661) | ASP-DAC 2027 | Co-author | Official ASP-DAC program entry, not presented as proceedings. |
| [Distill3D](https://confcats-event-sessions.s3.us-east-1.amazonaws.com/iccad26/uploads/ICCAD_2026_Program_v18.pdf#page=107) | ICCAD 2026 | Co-first † | Previously listed DOI returned HTTP 404. Official program p. 107 until a publisher record resolves. |
| [CircuitNet 3.0](https://proceedings.iclr.cc/paper_files/paper/2026/hash/2e0f5561c1553a97cee5fa64575358c9-Abstract-Conference.html) | ICLR 2026 | Co-first † | Final proceedings author order retained. The [dataset](https://huggingface.co/datasets/SKLP-EDA-LAB/CircuitNet3.0) distinguishes 8,659 source designs and 15,863 instances. |
| [DomSim](https://doi.org/10.1109/TCAD.2025.3624173) | IEEE TCAD 2026 | Co-first † | Final issue 45(6); 2025 is the early-access year, not the issue year. |
| [ATLAS](https://doi.org/10.1145/3770743.3812688) | DAC 2026 | Co-first † | Title and byline match the publisher deposit. The [DAC presentation](https://63dac.conference-program.com/presentation/?id=RESEARCH1390&sess=sess118) reports up to 220× vs. BFIT on ITC’99, not a mean speedup. |
| [AnalogVerifier](https://proceedings.mlr.press/v306/liu26en.html) | ICML 2026 | Co-first † | PMLR proceedings and official PDF; scope the pass-rate range to five circuits. |
| [LibPilot](https://yf0812.github.io/_pages/paper/ICCAD2026.pdf) | ICCAD 2026 | Co-author | Author PDF; official ICCAD program p. 43. No unverified publisher link. |
| [ChatFCM](https://numbda.cs.tsinghua.edu.cn/papers/iccad263.pdf) | ICCAD 2026 | Co-author | Tsinghua full text and ICCAD program p. 51. |
| [MigSizer](https://yf0812.github.io/_pages/paper/ICCD26_MigSizer_final.pdf) | ICCD 2026 | Co-author | Author manuscript matched by title/byline; no publisher DOI asserted. |
| [Bit-Compressed](https://doi.org/10.1109/TCAD.2026.3694337) | IEEE TCAD 2026 | Co-author | Final issue 45(11), pp. 5615–5628; not still Early Access. |
| [Large processor chip model](https://doi.org/10.1007/s11432-025-4739-1) | SCIS 2026 | Co-author | 29th of 43. Position paper, 69(5), 153401. [arXiv:2506.02929](https://arxiv.org/abs/2506.02929) is the same work. |
| [LLM-Assisted Circuit Verification](https://doi.org/10.1109/ASP-DAC66049.2026.11420692) | ASP-DAC 2026 | Co-author | Invited paper, not a journal survey or an award. |
| [RTLDistil](https://proceedings.mlr.press/v267/wang25dn.html) | ICML 2025 | Co-first † | ICML Spotlight; arrival-time MAPE from Table 2. Restore the Code link only when an implementation is available. |
| [MOSS](https://doi.org/10.1109/DAC63849.2025.11132437) | DAC 2025 | First author | DOI first; use the publisher's byline rather than transposing Jun Gao. |
| [EPICS](https://doi.org/10.1109/DAC63849.2025.11132928) | DAC 2025 | First author | DOI, DAC conference program and DBLP. |
| [ETPG](https://doi.org/10.1145/3658617.3697759) | ASP-DAC 2025 | First author | [ASP-DAC program 9B-2](https://www.aspdac.com/aspdac2025/archive/program/program_abst.html#9B-2) confirms Best Paper candidacy, not a win. |
| [VIRTUAL](https://doi.org/10.1109/ICCAD66269.2025.11240833) | ICCAD 2025 | Co-first † | Shared first authorship is a role, not a prize. |
| [DFTS](https://doi.org/10.1109/ISEDA65950.2025.11101155) | ISEDA 2025 | Co-author | Second author; IEEE document number verified against the DOI deposit. |
| [HighTPI](https://doi.org/10.1109/VTS65138.2025.11022820) | VTS 2025 | Co-author | Fifth of 12. The [proceedings](https://www.proceedings.com/content/080/080652webtoc.pdf#page=6) and [DBLP](https://dblp.org/rec/conf/vts/ChaoSLYWLLML0LL25.html) spell the author-confirmed name Minjun Wang. |
| [Functional Safety / ISO 26262](https://doi.org/10.1109/ITC-ASIA62534.2024.10661312) | ITC-Asia 2024 | First author | Retain the title's original ISO-26262 spelling; see [proceedings contents, p. 4](https://www.proceedings.com/content/076/076119webtoc.pdf#page=4). |
| [Sequential Circuit Simulation](https://doi.org/10.1109/ATS64447.2024.10915319) | ATS 2024 | Co-author | Fifth author; matched IEEE, Crossref and the author's Scholar profile. |
| [DDP-Fsim](https://doi.org/10.1145/3676536.3676701) | ICCAD 2024 | Co-author | Second author; [ICCAD program](https://confcats-event-sessions.s3.amazonaws.com/iccad24/uploads/ICCAD_2024_Program_Final.pdf#page=56) lists the paper on p. 56 and the Best Paper candidates on p. 10. |

[Graph World Models](https://arxiv.org/abs/2604.27895) is a standalone public preprint, third author of five. Export once for both CVs; do not repeat it in the private appendix.

## 9. Award Updates

Awards are in `index.jemdoc` inside:

```html
<section id="awards">
```

Use the table columns:

```text
Award | Venue / Organization | Year
```

Recommended ordering:

1. Year descending
2. Within the same year, public EDA/AI competition awards first
3. Scholarships and institutional awards after competition awards
4. Avoid duplicates

The EDA² Integrated Circuit Elite Challenge 2023 award should appear only once.

## 10. Research Experience Ordering

Research Experience is ordered to support the current academic identity:

1. AI4EDA, multi-modal circuit data, and 3D IC EDA flow automation
2. Fault Simulation Research at ICT/CAS
3. Industrial Experience at CASTEST
4. PKU undergraduate thesis

The required fixed date corrections are:

```text
Fault Simulation Research: Jul. 2023 — Mar. 2025
Industrial Experience:     Sep. 2021 — Jan. 2025
```

## 11. Build

Render the homepage:

```bash
cd /data0/wangmingjun_homepage
python3 tools/render_jemdoc.py index.jemdoc
```

Expected output:

```text
generated index.html
```

## 12. Local Preview

Start a local static server:

```bash
cd /data0/wangmingjun_homepage
python3 -m http.server 8000
```

Open:

```text
http://127.0.0.1:8000/
```

Check at least:

- Desktop width
- Tablet width
- Mobile width around 375px
- Hero portrait shape and logo alignment
- Navigation anchors
- Publication labels: Conference / Journal
- CV link behavior
- Research Experience dates

Stop the server with `Ctrl+C`.

## 13. Debug Checklist

If content changes do not appear:

1. Rebuild with `python3 tools/render_jemdoc.py index.jemdoc`.
2. Hard refresh the browser.
3. If CSS or images are cached, update the query string in `index.jemdoc`, for example:

```text
assets/main.css?v=20260528e
assets/photo.jpg?v=20260528e
```

If the portrait becomes circular again:

1. Check `assets/main.css`.
2. Confirm `.portrait-card` has `border-radius: var(--radius-card) !important;`.
3. Confirm there is no old inline style such as `border-radius:50%`.
4. Rebuild `index.html`.

If logos look inconsistent:

1. Check the hero logo HTML uses `.logo-frame`.
2. Check `.logo-frame` has fixed width and height.
3. Check `.logo-frame img` uses `max-width` and `max-height`, not custom per-logo widths.

If GitHub Pages does not update:

1. Confirm changes are committed and pushed to `main`.
2. Wait one or two minutes for GitHub Pages to rebuild.
3. Open the browser in a private window or hard refresh.
4. Check repository settings: Pages should serve from the root of the `main` branch.

## 14. Deployment

After editing:

```bash
cd /data0/wangmingjun_homepage
python3 tools/render_jemdoc.py index.jemdoc
git status
git add -u
git commit -m "fix: refine homepage layout and research narrative"
git push -u origin main
```

After pushing, visit the preferred public address:

```text
https://wang-mingjun.github.io/
```

## 14.1 Google Search Console

The canonical address to add as a URL-prefix property is:

```text
https://wang-mingjun.github.io/
```

The root-level file `googleeb48c6bcf48b80a4.html` is a Google **HTML file** verification file, not an HTML-tag verification snippet. Keep its filename and one-line content exactly unchanged. After it is committed and the mirror deployment finishes, verify that this URL opens as plain text:

```text
https://wang-mingjun.github.io/googleeb48c6bcf48b80a4.html
```

In Search Console, choose **HTML file** for this supplied file. If you instead choose **HTML tag**, Google will give you a different `<meta name="google-site-verification" ...>` value; add that exact tag to `tools/render_jemdoc.py` before the canonical link, rebuild, and deploy.

After verification, use **URL inspection** for `https://wang-mingjun.github.io/` and select **Request indexing**. The repository also publishes `robots.txt` and `sitemap.xml`, both of which identify the same canonical URL. Requesting indexing asks Google to crawl the page; it does not guarantee an immediate ranking or inclusion.

## 14.2 Bing Webmaster Tools

For `https://wang-mingjun.github.io/`, use **XML File** verification. The supplied `/data3/BingSiteAuth.xml` is published as the root-level `BingSiteAuth.xml`, not under `assets/` and not embedded in `index.jemdoc`.

1. Commit the verification file and push to `origin/main`. The existing mirror workflow copies it to `Wang-Mingjun/wang-mingjun.github.io` automatically.
2. Wait for the mirror synchronization and Pages deployment to succeed. Check that `https://wang-mingjun.github.io/BingSiteAuth.xml` returns HTTP 200 with the XML verification value, not an HTML error page.
3. Return to Bing Webmaster Tools and click **Verify** for the same site URL. Publishing the file alone does not complete the account-side verification.
4. After successful verification, submit `https://wang-mingjun.github.io/sitemap.xml` under **Sitemaps** if it has not already been submitted.

Keep `BingSiteAuth.xml` after verification so Bing can recheck ownership. Preserve the filename's capitalization and XML content. This method does not require a CNAME record, a custom domain, or changes to Google verification or the homepage. Do not add the verification file to the sitemap; `tools/check_site.py` checks it separately.

## 15. Recommended Update Workflow

For normal content updates:

```bash
cd /data0/wangmingjun_homepage
git pull --ff-only
edit index.jemdoc
python3 tools/render_jemdoc.py index.jemdoc
python3 -m http.server 8000
git status
git add -u
git commit -m "docs: update homepage content"
git push -u origin main
```

For style-only updates:

```bash
edit assets/main.css
python3 tools/render_jemdoc.py index.jemdoc
git add -u
git commit -m "style: refine homepage layout"
git push -u origin main
```

For CV updates:

```bash
cp "/path/to/latest_cv.pdf" assets/cv.pdf
python3 tools/render_jemdoc.py index.jemdoc
git add -u
git commit -m "docs: update public cv"
git push -u origin main
```

## 16. Final Quality Checklist

Before pushing, confirm:

- `index.html` is regenerated.
- Portrait is rectangular and compact.
- Hero logos are visually aligned.
- AI4EDA and 3D IC design automation are prominent.
- Industrial-grade 3D IC EDA flow appears in the research narrative.
- Fault simulation remains visible.
- ICT/CAS education lists Prof. Xiaowei Li and Prof. Huawei Li.
- Publications have Conference or Journal labels.
- No patents or under-review papers are included.
- Awards contain no duplicate EDA² 2023 item.
- Research Experience dates are correct.
- The latest public CV is placed at `assets/cv.pdf` and its cache version is updated in `index.jemdoc`.
- `git status` is clean after commit.

## 17. Alternate Address and Domain Migration

### 17.1 How a `github.io` address is assigned

A GitHub user or organization homepage must be owned by an account whose name matches the repository and hostname. For example:

```text
GitHub owner: MingjunWang
Repository:   MingjunWang.github.io
Website:      https://mingjunwang.github.io/
```

Creating a repository named `mingjunwang.github.io` under `xin-xi-xiao` would not claim that hostname. It would only create a project site under the `xin-xi-xiao.github.io` namespace.

As checked on 2026-07-14, `MingjunWang` is already an existing GitHub personal account, while `https://mingjunwang.github.io/` returns 404 because that account has no public `MingjunWang.github.io` repository. If this account belongs to the site owner, sign in to it and create the public repository `MingjunWang.github.io`. If it belongs to someone else, GitHub will not allow another user or organization to claim the same case-insensitive name.

### 17.2 Recommended option: one canonical custom domain

For a durable academic identity, use one personally owned domain as the canonical address and keep GitHub Pages as the hosting platform. The recommended name is:

```text
https://mingjunwang.com/
```

It is the full English name, contains no hyphen or affiliation, is easy to cite in papers and slides, and remains suitable after graduation or a change of institution. An authoritative RDAP lookup returned no registration record for `mingjunwang.com` on 2026-07-14. This is a point-in-time technical check, not a reservation: availability and price must still be confirmed at a registrar and the domain should be purchased before any repository or DNS change.

Other RDAP results from the same check:

| Domain | Result on 2026-07-14 | Assessment |
| --- | --- | --- |
| `mingjunwang.com` | No registration record found | Best choice; verify and register first |
| `mingjunwang.me` | No registration record found | Good personal-site fallback |
| `mingjunwang.dev` | No registration record found | Technical, but less neutral than `.com` |
| `mingjunwang.io` | No registration record found | Usually more expensive; less personal |
| `mingjunwang.ai` | No registration record found | Relevant today, but ties the identity to one field |
| `mjwang.com` | Registered | Not available through normal registration |
| `mingjun.wang` | Registered | Not available through normal registration |

The intended final URL behavior is:

```text
https://mingjunwang.com/       canonical homepage
https://www.mingjunwang.com/   redirects to the canonical homepage
https://xin-xi-xiao.github.io/ redirects to the canonical homepage
```

After buying the domain:

1. In GitHub account settings, open **Pages** and verify the domain with the TXT record GitHub provides.
2. In `xin-xi-xiao/xin-xi-xiao.github.io`, open **Settings > Pages** and enter the custom domain.
3. Configure these DNS records at the registrar:

```text
Type    Name    Value
A       @       185.199.108.153
A       @       185.199.109.153
A       @       185.199.110.153
A       @       185.199.111.153
CNAME   www     xin-xi-xiao.github.io
```

The four addresses above are GitHub's documented Pages IPv4 records as checked on 2026-07-14. Recheck the official GitHub documentation before applying them in the future. Do not use a wildcard DNS record.

4. Keep the verification TXT record and enable **Enforce HTTPS** after the certificate is ready.
5. If Pages publishes from a branch, retain the generated root-level `CNAME` file in Git.
6. Rebuild metadata with the final canonical URL, commit, and push:

```bash
cd /data0/wangmingjun_homepage
HOMEPAGE_URL=https://mingjunwang.com/ python3 tools/render_jemdoc.py index.jemdoc
git add index.html CNAME
git commit -m "feat: use custom homepage domain"
git push -u origin main
```

Only run this after the domain is owned, verified, and saved in the repository's Pages settings. Once configured, GitHub Pages redirects the default `github.io` address to the custom domain, so there is only one public canonical copy to maintain.

### 17.3 Alternative: migrate to `mingjunwang.github.io`

Use this route only if the existing `MingjunWang` GitHub account belongs to the site owner and access has been recovered.

1. Sign in to `MingjunWang` and create a public repository named `MingjunWang.github.io`.
2. Add `xin-xi-xiao` as a collaborator, or configure a separate SSH key/token for `MingjunWang`.
3. Add the repository as a temporary remote and test access:

```bash
cd /data0/wangmingjun_homepage
git remote add new-home https://github.com/MingjunWang/MingjunWang.github.io.git
git ls-remote new-home
```

4. Rebuild the metadata for the new primary address and push:

```bash
HOMEPAGE_URL=https://mingjunwang.github.io/ python3 tools/render_jemdoc.py index.jemdoc
git add index.html
git commit -m "feat: migrate canonical homepage address"
git push new-home main
```

5. Verify the new Pages deployment before changing the old site. After verification, replace the old site with a simple permanent redirect to the new address, or keep the old content temporarily with its canonical link pointing to `https://mingjunwang.github.io/`.
6. Choose one repository as the only editable source. Do not independently edit two full copies, because they will drift over time.

### 17.4 Name-only `github.io` alternatives

GitHub user and organization names are case-insensitive. The following namespace check was performed through GitHub's public API on 2026-07-14:

| Desired address | Required owner | Result |
| --- | --- | --- |
| `mingjunwang.github.io` | `MingjunWang` | Occupied by an existing personal account; usable only if it belongs to the site owner |
| `mjwang.github.io` | `mjwang` | Occupied |
| `mj-wang.github.io` | `mj-wang` | Occupied |
| `mingjun-wang.github.io` | `mingjun-wang` | Occupied |
| `wangmingjun.github.io` | `wangmingjun` | Occupied |
| `wang-mingjun.github.io` | `wang-mingjun` | No public account found at check time |
| `mingjun-w.github.io` | `mingjun-w` | No public account found at check time |
| `m-j-wang.github.io` | `m-j-wang` | No public account found at check time |

An API 404 means that no public account was found at that moment; it does not reserve the name and does not guarantee that GitHub will accept it during organization creation. The final check occurs in GitHub's **New organization** form.

If a free `github.io` address is required, the preferred available-looking option is `wang-mingjun.github.io` because it preserves the full name and avoids field or institution suffixes. Create an organization named `wang-mingjun` while signed in as `xin-xi-xiao`, then create its public repository `wang-mingjun.github.io`. The source repository now includes an optional one-way synchronization workflow; follow `HOMEPAGE_MIRROR_SETUP.md` to configure it without changing the existing Pages site.

### 17.5 Renderer URL control

`tools/render_jemdoc.py` reads the optional `HOMEPAGE_URL` environment variable and uses it for:

- `<link rel="canonical">`
- `og:url`
- the absolute `og:image` URL

Without the variable, it safely defaults to:

```text
https://wang-mingjun.github.io/
```

Only HTTPS absolute URLs are accepted. This prevents an accidental malformed canonical address from being published.
