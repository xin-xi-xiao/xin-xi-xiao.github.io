# Design Analysis

## December 26, 2026: Making results easy to evaluate

### Positioning

Lead with one question: **Which design changes still help after routing?** It connects AI for chip design to 3D implementation without reducing either field to a keyword. The third strand, design for test, explains the earlier engineering work on simulation. The investigator role belongs next to the research question; the exact project title belongs in Funding.

For a short introduction: *I build models and agents for chip design, then verify what they deliver on routed circuits. I also study when stacking a design across dies improves timing.*

Use the first paragraph and one relevant project in a personal introduction. For a general audience send the homepage; for a specialist send the specific paper link or the matching topic. Never lead with a sum of the three topic counts, since they overlap.

### New references

This round reviewed 19 additional references including faculty, students, practitioners and two technical blogs. The comparison uses public page text and static browser captures. Dynamic imagery may be missing; Deming Chen and Joseph Zuckerman are text-only comparisons. These are design choices, not rankings.

| Examples | What a reader sees | Decision for this site |
|---|---|---|
| [Krste Asanović](https://people.eecs.berkeley.edu/~krste/), [Andrew B. Kahng](https://vlsicad.ucsd.edu/~abk/) | Named chip projects alongside short context, or compact indexes into a large technical record. | Make the three schematics useful entry points; keep the full bibliography in a separate scannable index. |
| [Evangeline F. Y. Young](https://www.cse.cuhk.edu.hk/~fyyoung/), [Deming Chen](https://dchen.ece.illinois.edu/), [Hao Zhuang](https://cseweb.ucsd.edu/~hazhuang/) | Distinct paths for publications, research, software and updates. | Keep the grant separate from news. Put code, datasets and presentation files with the work they support. |
| [Adrian Sampson](https://www.cs.cornell.edu/~asampson/), [Arvind Satyanarayan](https://arvindsatya.com/) | A short, first-person research position before the details. | Start with a design decision and how it can be tested. Give the background in Education rather than repeating dates in the introduction. |
| [Chris Olah](https://colah.github.io/), [Lilian Weng](https://lilianweng.github.io/), [Jason Wei](https://www.jasonwei.net/) | Thematic illustrated entries, article previews, or very short dated lists. | Keep the preview to a finding. Let an interested reader open the comparison, then go straight to the source. |
| [Sean Wu](https://seannwu.github.io/), [Zixian Ma](https://zixianma.github.io/), [Yanjun Zhao](https://yanjun-zhao.github.io/) | Current identity, specific research goals and compact routes to recent work. | Distinguish the goal of the research from measured results. Lead with current AI and 3D work. |
| [Pin-Han Chen](https://pinhan-chen.github.io/), [Che-Ming Chang](https://jerry1249756.github.io/), [Haoyi Zhang](https://zhywhite.github.io/) | Portraits, technical summaries and direct profile links, with different amounts of visual emphasis. | Retain the compact rectangular portrait, small affiliation marks and direct CV link. Give the extra space to results, not counters. |
| [Joseph Zuckerman](https://www.cs.columbia.edu/~jzuck/), [Suhail Basalama](https://suhailb.github.io/), [Quan Liu](https://iamliuquan.github.io/) | Hardware and agent research identities, career context and quick contact options. | Use a restrained light/dark palette and consistent topic colors. Do not turn the academic record into a sales pitch. |

### Reading the results

- [SILICA-Bench](https://openreview.net/forum?id=ali4PgRT0U): show the study design (36 × 6 × 3 × 3) as **scheduled** runs. Retrospective best candidates and submitted designs answer different questions.
- [CU-3D, Table 2](https://arxiv.org/pdf/2611.11475v2#page=7): distinguish ten routed designs from five paired comparisons. The plotted values are 3D minus 2D worst setup slack, converted from ns to ps. The worst endpoint and aggregate deficit can move in opposite directions.
- [DomSim, Table III and discussion](https://www.cse.cuhk.edu.hk/~byu/papers/J179-TCAD2026-DomSim.pdf#page=10): label all four baselines and distinguish the geometric mean across circuits from the large-circuit subset. Never present 10.29× as a speedup over every simulator.

## December 26, 2026: From a project to a citable result

The third pass adds 21 distinct pages to the earlier 26. We compared the page text against static Chromium views at 1360 × 860, with site scripts disabled. This permits layout comparisons, not judgments about interactive behavior. Dynamically loaded elements may be absent; in particular the Mirhoseini page is represented by its text and navigation. Profiles span faculty, students and practitioners. Inclusion here is not a ranking.

### How to introduce the work

**One-sentence introduction:** I develop AI for chip design and test whether changes proposed by LLM agents improve power, timing and area after routing.

For an introductory email, use that sentence and the [homepage](https://wang-mingjun.github.io/). For a technical discussion, use a single link and a question specific to that reader:

| Audience | Question to lead with | Next step |
|---|---|---|
| Agent evaluation | Does the agent deliver the best circuit it found? | [SILICA-Bench](https://wang-mingjun.github.io/#pub-silica) distinguishes the final choice from earlier attempts. Link to [AI for chip design](https://wang-mingjun.github.io/#papers-ai) for the models and data behind that line of work. |
| Chip design and implementation | When do shorter wires justify a connection between dies? | Show the [3D IC papers](https://wang-mingjun.github.io/#papers-3d), then the [funded research question](https://wang-mingjun.github.io/#nsfc). Passing layout checks and closing timing are different claims. |
| Test and engineering | How much simulation work can be shared across faults? | Use [design for test](https://wang-mingjun.github.io/#papers-test). Retain separate baselines for DomSim and EPICS. |
| Potential dataset users | What can I train or compare? | Send the [CircuitNet data](https://huggingface.co/datasets/SKLP-EDA-LAB/CircuitNet3.0) directly. Source designs and augmented circuit instances are distinct counts. |

Do not turn first authorship or the number of papers into a headline. The first screen shows what was measured, the research section explains why, and the publication list preserves the evidence. Topic totals overlap; a shared paper is one bibliographic record. Use the canonical link for sharing and the source DOI or proceedings for citation.

### New comparisons

| Reference | Observable choice | Decision here |
|---|---|---|
| [Azalia Mirhoseini](https://www.azaliamirhoseini.com/) | Separate research, highlights and publications. | Let a reader find a result before the full bibliography. Preserve a readable static version. |
| [Yakun Sophia Shao](https://people.eecs.berkeley.edu/~ysshao/) | A compact identity block links directly to academic profiles and the CV. | Keep the contact row adjacent to the introduction and distinguish current affiliation from prior institutions. |
| [Chelsea Finn](https://ai.stanford.edu/~cbfinn/) | A research interest is stated in terms of what an agent should learn to do. | Express agent evaluation as a decision between further exploration and verification. |
| [Dawn Song](https://dawnsong.io/) | Selected research threads and a broader archive have distinct destinations. | Link every research area to its filtered bibliography, even if the work spans two areas. |
| [Zhihao Jia](https://www.cs.cmu.edu/~zhihaoj2/) | Short project descriptions connect systems to concrete objectives. | Explain what the circuit simulator avoids recomputing before presenting the speedup. |
| [Zhiru Zhang](https://www.csl.cornell.edu/~zhiruz/) | Software releases are separate from publications. | Keep Dataset and Code independent from the paper and its citation. |
| [Christopher Ré](https://cs.stanford.edu/~chrismre/) | Projects have a short explanation and a small set of relevant links. | Retain direct paper access and keep related links local rather than adding another top-level section. |
| [Omar Khattab](https://omarkhattab.com/) | The introduction relates research questions to named systems. | Connect the question of post-route performance to a concrete benchmark and flow. |
| [Shunyu Yao](https://ysymyth.github.io/) | Selected projects have compact descriptions and distinct publication resources, including BibTeX. | Put one finding per illustration and add inspectable citations to all records. |
| [Chip Huyen](https://huyenchip.com/) | A first-person account starts with a clear applied goal. | Give one precise engineering objective instead of a list of research acronyms. |
| [John Yang](https://john-b-yang.github.io/) | A compact personal introduction links named benchmarks immediately. | Make SILICA-Bench the first example; explain the importance of the submitted design. |
| [Aaron J. Li](https://aaron-jx-li.github.io/) | Selected publications use a narrow visual column and a consistent reading column. | Align venues separately from the reading column on wide screens. Retain full titles, bylines and resource links. |
| [Aneesh Pappu](https://aneeshpappu.com/) | Topic-specific groups serve different audiences. | Use shareable topics instead of duplicated sections for cross-listed research. |
| [Youngjin Luke Kim](https://youngjin-luke-kim.github.io/) | The 2.5D/3D focus is visible before detailed publication entries. | Name the inter-die timing tradeoff next to the current project. |
| [Yucheng Jiang](https://cs.stanford.edu/~yuchengj/) | A topic introduces several related systems. | Link predictors and agents through feedback from physical implementation. |
| [Jiadong Zhu](https://jdzhu19.github.io/) | Education, research interests and recent news are visually distinct. | Preserve that distinction without squeezing long institutional names into narrow side-by-side columns. |
| [Yichuan Wang](https://yichuan-w.github.io/) | Long-form material is reachable through an index. | Keep year jumps and searchable metadata instead of an always-visible side menu. |
| [Jing Mai](https://magic3007.github.io/) | Focused research interests precede a year-based EDA archive. | Keep the chronological bibliography independent of the narrative order. |
| [Niansong Zhang](https://www.zzzdavid.tech/) | Dated updates surface the venue and link the work in a single row. | Keep news short, with the details in the publication, not repeated twice. |
| [Yuxiang Zhao](https://endeavourzyx.github.io/) | AI4EDA as a specialty is explicit beside academic identity. | Use the expanded English term up front and technical terms in research and experience. |
| [Xiaohan Gao](https://gaoxiaohan.com/) | Biography distinguishes current work from previous research appointments. | Keep the current PI question above the test and industrial history. |

At 1360 × 860 the revised Selected Work begins at 410 px and News at 804 px. The additional space goes to an observed finding for each of three projects. On mobile the venue column becomes a row above the citation. The copy-link and citation controls stay together even on a 320 px screen.

## December 26, 2026: From question to evidence

The first screen has two audiences. A researcher outside EDA needs to understand the problem and the outcome. A specialist needs an exact paper, author list or implementation detail. Keep the short paths to both, without duplicating publication records or turning the introduction into a second CV.

### Reference review

Across two passes we reviewed 26 distinct personal pages: eight initial references and 18 additional ones. The second pass revisited Lin and Liang. We reviewed page text and static first screens in Chromium at 1360 × 860 with external scripts disabled. Tri Dao's page was available as text only. Some external pages load images, fonts or publication lists dynamically, so the observations below concern content hierarchy, not missing assets or site performance. No visual assets or code from these sites ship here. This is a qualitative comparison, not a ranking or a user study.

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

### Additional faculty and researcher examples

| Reference | Pattern | Application or limit |
|---|---|---|
| [David Z. Pan](https://users.ece.utexas.edu/~dpan/) | Direct biography and CV followed by a dated archive. | Keep CV prominent but collapse older updates so that a long record does not bury research. |
| [Zishen Wan](https://zishenwan.github.io/) | Names a cross-layer problem, then organizes research around the relationship between hardware and AI. | Show what design automation contributes to agent evaluation as well as what AI contributes to chip design. |
| [Zhengqi Gao](https://zhengqigao.github.io/) | ML and design automation publications have recognizable thematic groupings. | Keep overlapping topics filterable without counting a cross-listed paper twice. |
| [Tianqi Chen](https://tqchen.com/) | Named open-source systems make an abstract research statement concrete. | Give CircuitNet a direct data and code path alongside its citation. |
| [Tri Dao](https://tridao.me/) | A very short description connects systems objectives and hardware-aware methods. | State the engineering objective before discussing training methods. |
| [Matei Zaharia](https://people.eecs.berkeley.edu/~matei/) | Distinct interests and software links, with a much longer publication archive below. | Separate the five examples from the complete searchable bibliography. |
| [Kaiming He](https://people.csail.mit.edu/kaiming/) | Selected publications carry different combinations of paper, code and reading links. | Do not force a Code link onto a paper without a released implementation. |
| [Jun-Yan Zhu](https://www.cs.cmu.edu/~junyanz/) | Visual examples paired with paper-specific materials. | Connect each technical figure to its own full author record; use the venue for the external source. |
| [Jon Barron](https://jonbarron.info/) | A short finding next to a thumbnail helps compare projects quickly. | Show a measured result or an evaluation protocol rather than repeating the paper title. |
| [Andrej Karpathy](https://karpathy.ai/) | A plain statement of interests and a chronological account. | Keep a personal, first-person voice; reserve the career timeline for Experience. |

### Additional student and early-career examples

| Reference | Pattern | Application or limit |
|---|---|---|
| [Michael Ryan](https://michryan.com/) | Publications and open-source outputs have separate, direct links. | Visitors can access the data independently of reading the full paper. |
| [Perry Dong](https://pd-perry.github.io/) | Research examples begin soon after a short introduction and contact row. | Avoid another biography between the profile and selected work. |
| [Wenji Fang](https://fangwenji.github.io/) | Figures, dated venues and a distinct preprint group make a long list scannable. | Use diagrams selectively; keep the rest of the list lighter and text-searchable. |
| [Jianwei Jia](https://jianweijia.github.io/) | A chip gallery separates physical artifacts from bibliographic records. | Use technical schematics, not simulated die photographs that could imply fabricated devices. |
| [Siying Yu](https://sy2u.github.io/) | Compact introduction and venue-led publication entries. | Preserve exact bylines and conference status with compact view enabled. |
| [Jiaxiang Yu](https://jiaxiang-yu.github.io/) | Selected systems papers offer multiple resource types together. | Direct reading, code and data links have explicit labels and distinct targets. |
| [Hyunji Alex Nam](https://nam630.github.io/) | Topics connect to example publications and a separate full-list route. | Preserve the short research-area paths and the All publications reset. |
| [Qian Huang](https://q-hwang.github.io/) | Paper summaries explain contributions; preprints are distinct. | Keep one-line takeaways near the top and precise comparisons in the formal entries. |

### What to share

The strongest common thread is whether a decision made early in chip design still helps after routing. That frames a concrete question for both ML and EDA readers. The chip examples are evidence for that question, not interchangeable claims: a benchmark, a design flow, a simulation method, a dataset and a predictor.

| Reader | Entry point | Evidence |
|---|---|---|
| ML researcher | [SILICA-Bench](https://wang-mingjun.github.io/#pub-silica) | The submitted circuit, not a retrospectively chosen best attempt, is evaluated. |
| Physical designer | [CU-3D](https://wang-mingjun.github.io/#pub-cu3d) and [funding](https://wang-mingjun.github.io/#nsfc) | Separate the ten routed layouts from the next question about setup and hold constraints. |
| Reproducibility or dataset user | [CircuitNet 3.0](https://wang-mingjun.github.io/#pub-circuitnet) | The [data release](https://huggingface.co/datasets/SKLP-EDA-LAB/CircuitNet3.0) distinguishes 8,659 source designs from 15,863 instances. The [code repository](https://github.com/sklp-eda-lab/iclr-circuitnet_3.0/) is a companion, not a complete mirror of layout files. |
| Timing researcher | [RTLDistil](https://wang-mingjun.github.io/#pub-rtldistil) | Use [PMLR](https://proceedings.mlr.press/v267/wang25dn.html). At review time the [GitHub repository](https://github.com/sklp-eda-lab/RTLDistil) contained a license and a heading, so it is not advertised as code. Recheck before relinking. |
| Test engineer | [DomSim](https://wang-mingjun.github.io/#pub-domsim) | The speedup is an average against the commercial simulator in that study, not a general claim about every circuit. |

For a general introduction, share the canonical homepage. The title identifies the researcher, domain and university. The [Open Graph](https://ogp.me/) preview uses the same portrait and diagrams; the [profile metadata](https://developers.google.com/search/docs/appearance/structured-data/profile-page) identifies the person and institution. Neither controls how a third party actually displays a search result. Use a paper's link button for a specific discussion; URL fragments locate the record, not a separate social preview.

### Page decisions

- **About:** The opening now serves as the biography. It starts with timing prediction and LLM agents, moves to the funded 3D question and ends with earlier test work. The current degree and institution are next to the name. The original portrait and institution marks stay together on mobile.
- **Selected Work:** SILICA-Bench, CU-3D and DomSim represent evaluation, physical implementation and test. The diagrams illustrate mechanisms, not measured data. Brief captions distinguish study size (36 designs), checks passed (10 routed layouts) and an average speedup (10.29× against the stated baseline).
- **Research:** The area rows describe methods and link to supporting work. Funding retains the official title, PI role, institution and dates. Experience records what was built. Education and awards remain separate records.
- **Publications:** Topic counts reflect the query. Searching by author, venue or title never merges preprints into the accepted set. Paper links still work when a filter would otherwise hide the target. The CV exporter reads only the original publication records.
- **Type and color:** Source Serif 4 headings and Source Sans 3 text are served locally. Blue, teal and copper connect topics to their examples. The dark palette preserves those distinctions. Text and link destinations identify each area even without color.

### Checks

At 1360 × 860, News began around 922 px in `adadaba` and 699 px in `32efb0b`. The revised Selected Work starts around 410 px; the two extra studies move News to 782 px. This spends about 83 px on a dataset and an ICML Spotlight while keeping all five examples visible. These measurements are not a fixed layout contract. On phones the figures scale to fit rather than crop. Check the 320, 375, 768, 896 and 1440 px layouts in both themes after any copy change. Verify the CV export, keyboard navigation, search, compact view, empty years and in-page links separately.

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
