# Design Analysis

## December 26, 2026: From question to evidence

The first screen has two audiences. A researcher outside EDA needs to understand the problem and the outcome. A specialist needs an exact paper, author list or implementation detail. Keep the short paths to both, without duplicating publication records or turning the introduction into a second CV.

### Reference review

The first six comparisons used the public page text and static Chromium screenshots at a 1360 × 860 CSS-pixel viewport, with site scripts disabled on the external pages. The last two used page text and heading structure. These are observations about reading order, not measurements of visitor preference. No images, stylesheets or code from those pages ship here.

| Reference | What a reader can find quickly | Decision for this page |
|---|---|---|
| [Bei Yu, CUHK](https://www.cse.cuhk.edu.hk/~byu/) | Compact credentials, a linked academic biography and named research destinations. | Keep clear navigation and complete bibliographic detail. Move career history out of the opening paragraphs. |
| [Yao Lai](https://laiyao1.me/) | Portrait and contacts separate from the narrative. A distinct chip-themed visual and a path from selected to full publications. | Retain a small portrait column. Use the space below the introduction for three subject-specific diagrams linked to the full papers. |
| [Song Han, MIT](https://hanlab.mit.edu/songhan) | The biography ties research areas to concrete systems. | Lead with a problem and name the system that addresses it. A large portrait banner would push all three examples below the fold. |
| [Zhijian Liu, UC San Diego](https://zhijianliu.com/) | Compact contact row, a short research statement and selected publications. | Put one CV action next to email and scholarly profiles, not another block of keywords. |
| [Shang Yang, MIT](https://ys-2020.github.io/) | Brief doctoral introduction, dated news, visual publication entries and a separate preprint list. | Keep three recent updates visible. Preserve the older five under a native disclosure. Do not count preprints as accepted papers. |
| [Yanfang Liu, CUHK](https://yf0812.github.io/) | Short research interests precede an easily scanned paper list. | Link each area to relevant papers, then support filtering for papers spanning more than one area. |
| [Yibo Lin, PKU](https://yibolin.com/) | Distinct destinations for publications, resources and honors. | Separate project funding from awards and keep each paper's resources next to its citation. |
| [Percy Liang, Stanford](https://cs.stanford.edu/~pliang/) | Concrete research questions immediately connected to projects. | Explain how an agent chooses between exploring and verifying, and why a shorter wire may not improve 3D timing. |

### Page decisions

- **About:** The opening now serves as the biography. It starts with timing prediction and LLM agents, moves to the funded 3D question and ends with earlier test work. The current degree and institution are next to the name. The original portrait and institution marks stay together on mobile.
- **Selected Work:** SILICA-Bench, CU-3D and DomSim represent evaluation, physical implementation and test. The diagrams illustrate mechanisms, not measured data. Brief captions distinguish study size (36 designs), checks passed (10 routed layouts) and an average speedup (10.29× against the stated baseline).
- **Research:** The area rows describe methods and link to supporting work. Funding retains the official title, PI role, institution and dates. Experience records what was built. Education and awards remain separate records.
- **Publications:** Topic counts reflect the query. Searching by author, venue or title never merges preprints into the accepted set. Paper links still work when a filter would otherwise hide the target. The CV exporter reads only the original publication records.
- **Type and color:** A serif name, locally served Source Sans 3 and a common heading rule replace repeated labels. Blue, teal and copper connect topics to their examples. Text and link destinations identify each area even without color.

### Checks

At 1360 × 860, the old News heading began at approximately 922 px. The new Selected Work and News headings begin at approximately 407 and 699 px respectively. This is a comparison with commit `adadaba` on the same browser, not a fixed layout contract. On phones, the three figures scale to fit rather than crop. Check the 320, 375, 768, 896 and 1440 px layouts after any copy change. Verify the CV export, keyboard navigation, search, compact view, empty years and in-page links separately.

The notes below describe earlier revisions, not the current record counts or CSS.

## November 2026 Refinement

- Two equally weighted research cards establish LLM4EDA / AI4EDA and 3D IC design automation. Fault simulation remains visible in a compact supporting row, the biography, experience, and publication record.
- Remove the repeated hero keyword chips and repeated CV link; retain one concise research line and a clear PDF action.
- Publication venue blocks are fixed at 72 by 72 px rather than stretching to the height of long author lists. Hide redundant blocks on mobile while retaining the venue and Conference/Journal labels.
- Uniform 1 px publication borders replace role-specific decorative borders. Corresponding-author and equal-contribution symbols carry semantic meaning independently of color.
- Darker venue colors improve white-text contrast; inline prose links gain underlines. Add keyboard skip navigation and sticky-header anchor offsets.
- Skills use a stable label column and wrapping item area. Awards wrap within the viewport instead of requiring a 680 px-wide mobile table.
- The website and both CVs share the same 21 publication records via a small HTML-parser-based LaTeX export tool. New acceptance announcements are dated by this homepage update, not asserted as the original notification dates.

This note records the reference-page analysis used to redesign Mingjun Wang's academic homepage.

## Bei Yu Homepage

| Design Element | Observation |
|---|---|
| Navigation | Traditional jemdoc side navigation, organized by identity and research categories. Links are compact, text-first, and highly scannable. |
| Hero layout | Photo and profile text are placed side by side in a table-like layout. The profile block prioritizes title, department, university, degrees, social links, and CV. |
| Section titles | Blue academic headings with simple horizontal separation. The visual system is restrained and information-driven. |
| About text | Dense academic prose with many contextual links. Paragraphs use a readable line height and compact spacing. |
| News / updates | The site favors dated, factual update lists. Content is precise, chronological, and easy to skim. |
| Awards / records | Information is best represented as compact tabular or list structures rather than decorative cards. |
| Color palette | Navy/blue links and headings, black text, white background, light gray separators. |
| Typography | Jemdoc-style academic typography, with compact body text and restrained headings. |

## Yao Lai Homepage

| Design Element | Observation |
|---|---|
| Navigation | Minimal sticky top navigation with a very small set of links. It uses subtle shadow/border and modern spacing. |
| Hero layout | A modern card-like profile area with text on the left and image on the right. Affiliation logo and CV/contact links are prominent but not oversized. |
| Education / honors | Uses compact rows with institution logos, degree text, and right-aligned dates. |
| Publication cards | Publications are card-based, with a left thumbnail/venue block and a right content area containing venue badge, title, authors, status badges, description, and links. |
| Typography | Modern sans-serif, body around 15-16px, compact headings around 18-20px, strong use of metadata styling. |
| Whitespace | Card spacing and section spacing create breathing room without wasting the page. |
| Color palette | Clean white background, deep blue links, small colorful venue badges, light gray borders. |

## Fusion Strategy

Mingjun Wang's homepage should combine Bei Yu's rigorous academic organization with Yao Lai's modern visual hierarchy. The redesign therefore uses:

- A compact sticky top navigation.
- A profile header with a compact rounded-rectangle portrait, visually balanced affiliation-logo frames, CV and scholar links.
- Bei Yu-style chronological News and awards table.
- Yao Lai-style education rows and publication cards.
- A narrow 960px container, 15px body text, and 22px section headings.
- No decorative numbering, no oversized typography, and no patent or under-review content.

## Second-Pass Refinement

- The profile image is displayed as a rounded-rectangle portrait rather than a circular crop. The supplied certificate-style photo is already tightly framed, so a circle enlarges the face too much and removes useful context.
- Publications are ordered by year first, then by author contribution and relevance to the research narrative. First-author and co-first AI4EDA papers lead the 2026 group, while the IEEE TCAD Early Access paper remains clearly visible in the same year group.
- Awards are ordered by year and then by public research/competition signal before scholarships. The duplicate EDA2/EDA² 2023 award from the CV is represented once.
- Each publication card explicitly marks whether the entry is a journal article or a conference paper, because the selected list mixes TCAD journal papers with conference papers.
- The CSS file is versioned in the generated HTML to avoid old GitHub Pages/browser caches preserving the previous circular portrait rule.
- The hero, research cards, publication ordering, and research-experience order now foreground AI4EDA and 3D IC design automation as the primary research identity. Industrial-grade 3D IC EDA design flow is included as a recurring but not overbearing theme, while circuit representation learning and fault simulation remain explicit, visible research threads.

## July 2026 Refinement

- Publications are grouped by year to make the expanded record easier to scan without splitting the single-page structure.
- Within each year, first-author papers appear first, followed by co-first-author work and other collaborations. All publication cards use the same border treatment so author contribution is conveyed by ordering and bolded names rather than decorative lines.
- Newly accepted ICCAD 2026 papers use a small accepted-status badge; unavailable paper links are intentionally omitted until public records exist.
- Hover feedback, tabular date numerals, reduced-motion support, canonical metadata, and social-preview metadata improve polish and accessibility without changing the academic character.
