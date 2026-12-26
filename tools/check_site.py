#!/usr/bin/env python3
"""Offline release checks: python3 tools/check_site.py."""

import collections
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
import unicodedata
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

from export_cv_publications import Publications
from render_jemdoc import render

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / "index.html").read_text(encoding="utf-8")
errors = []


def check(condition, message):
    if not condition:
        errors.append(message)


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.anchors = []
        self.sections = []
        self.reading_profile = False
        self.profile = {}
        self.voids = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
        self.stack = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script":
            self.reading_profile = attrs.get("type") == "application/ld+json"
        if tag not in self.voids:
            self.stack.append(tag)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "section" and "id" in attrs:
            self.sections.append(attrs["id"])
        if tag == "article" and "pub-card" in attrs.get("class", "").split() and self.sections[-1] == "publications":
            topics = attrs.get("data-topics", "").split()
            check(bool(topics) and set(topics) <= {"ai", "3d", "test"} and len(topics) == len(set(topics)),
                  f"Missing, unknown or repeated publication topic: {attrs.get('id')}")
        if tag == "img":
            check("alt" in attrs, "Image is missing alt text")
        if tag == "a":
            href = attrs.get("href", "")
            if href.startswith("#"):
                self.anchors.append(href[1:])
            if href.startswith("https://"):
                check(attrs.get("target") == "_blank" and "noopener" in attrs.get("rel", "").split(), f"External link lacks safe new-tab attributes: {href}")
        for key in ("src", "href"):
            value = attrs.get(key, "")
            url = urlsplit(value)
            if value and not url.scheme and not url.netloc and url.path:
                check((ROOT / unquote(url.path.lstrip("/"))).is_file(), f"Missing local asset: {value}")

    def handle_data(self, data):
        if self.reading_profile:
            self.profile = json.loads(data)

    def handle_endtag(self, tag):
        if tag == "script":
            self.reading_profile = False
        if tag in self.voids:
            return
        check(bool(self.stack) and self.stack[-1] == tag, f"Mismatched HTML closing tag: {tag}")
        if self.stack:
            self.stack.pop()

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in self.voids:
            self.handle_endtag(tag)


page = Page()
page.feed(html)
check(not page.stack, "Unclosed HTML tags")
check(len(page.ids) == len(set(page.ids)), "Duplicate element IDs")
check(all(anchor in page.ids for anchor in page.anchors), "Broken internal anchor")
check(page.sections == ["about", "news", "research", "education", "publications", "preprints", "experience", "awards", "service", "skills", "contact"], "Unexpected section order")
check(html == render(ROOT / "index.jemdoc"), "index.html is stale; render index.jemdoc first")
check('<link rel="canonical" href="https://wang-mingjun.github.io/"' in html, "Incorrect canonical URL")
person = page.profile.get("mainEntity", {})
check(page.profile.get("@type") == "ProfilePage" and person.get("name") == "Mingjun Wang"
      and page.profile.get("url") == person.get("url") == "https://wang-mingjun.github.io/",
      "Profile metadata must identify the owner and canonical homepage")
check('<meta property="og:image" content="https://wang-mingjun.github.io/assets/share.png"' in html,
      "Share image URL differs from the canonical site")
with (ROOT / "assets/share.png").open("rb") as image:
    header = image.read(24)
    check(header.startswith(b"\x89PNG\r\n\x1a\n") and int.from_bytes(header[16:20], "big") == 1200
          and int.from_bytes(header[20:24], "big") == 630, "Expected 1200 by 630 PNG share image")
check(not re.search(r"noindex|nofollow", html, re.I), "Unexpected indexing block")
check((ROOT / "googleeb48c6bcf48b80a4.html").read_text().strip() == "google-site-verification: googleeb48c6bcf48b80a4.html", "Incorrect Google verification file")
duplicate = ROOT / "googleeb48c6bcf48b80a4 (1).html"
if duplicate.exists():
    check(duplicate.read_bytes() == (ROOT / "googleeb48c6bcf48b80a4.html").read_bytes(), "Downloaded verification file differs from public file")
try:
    bing = ET.parse(ROOT / "BingSiteAuth.xml").getroot()
    check(bing.tag == "users" and [child.tag for child in bing] == ["user"]
          and bing.findtext("user") == "3561CE51F4036B1DDB7C303457ED3D99",
          "Incorrect Bing verification file")
except (OSError, ET.ParseError) as error:
    check(False, f"Cannot read Bing verification file: {error}")
check("Disallow: /" not in (ROOT / "robots.txt").read_text(), "robots.txt blocks the website")
tree = ET.parse(ROOT / "sitemap.xml")
check(tree.findtext("{*}url/{*}loc") == "https://wang-mingjun.github.io/", "Incorrect sitemap URL")

publications = Publications()
publications.feed(html)
check(collections.Counter(p["type"] for p in publications.records) == {"Conference": 23, "Journal": 3, "Preprint": 1}, "Incorrect Conference/Journal/Preprint counts")
check(len({p["title"] for p in publications.records}) == len(publications.records), "Duplicate publication")
check(collections.Counter(p["role"] for p in publications.records) == {"Co-first †": 10, "Co-corresponding ‡": 1, "": 16}, "Incorrect shared author counts")
check(all(p["link"].startswith("https://") for p in publications.records), "Publication lacks a public record link")
check(sum(p["authors"].startswith("Mingjun Wang") or "Mingjun Wang†" in p["authors"] for p in publications.records) == 14, "Expected 14 first/co-first-author papers")
silica = next(p for p in publications.records if p["title"].startswith("SILICA-Bench:"))
check(silica["authors"].startswith("Mingjun Wang†, Xiaoyi Liu†, Xudong Guo,") and silica["authors"].count("†") == 2
      and silica["venue"] == "ICLR 2027" and silica["status"] == "Accepted"
      and silica["link"] == "https://openreview.net/forum?id=ali4PgRT0U", "Incorrect SILICA-Bench record")
check(html.count("Xiaoyi Liu") == sum(p["authors"].count("Xiaoyi Liu") for p in publications.records),
      "Keep the collaborator's name in the paper byline only")
check(any(p["venue"] == "ATS 2024" and p["authors"].split(", ")[4] == "Mingjun Wang" for p in publications.records), "Missing ATS record")
hightpi = next(p for p in publications.records if p["title"].startswith("HighTPI:"))
check(hightpi["link"] == "https://doi.org/10.1109/VTS65138.2025.11022820"
      and hightpi["venue"] == "VTS 2025" and hightpi["authors"].split(", ")[4] == "Minjun Wang"
      and len(hightpi["authors"].split(", ")) == 12, "Check HighTPI's published spelling and author order")
lpcm = next(p for p in publications.records if p["title"] == "Large processor chip model")
check(lpcm["link"] == "https://doi.org/10.1007/s11432-025-4739-1"
      and len(lpcm["authors"].split(", ")) == 43 and lpcm["authors"].split(", ")[28] == "Mingjun Wang"
      and lpcm["format"] == "Position Paper" and "69(5) · Article 153401" in lpcm["meta"]
      and "https://arxiv.org/abs/2506.02929" in html, "Incorrect LPCM journal or preprint record")
check([p["link"] for p in publications.records if p["type"] == "Preprint"] ==
      ["https://arxiv.org/abs/2604.27895"], "Check the separate preprint list")
check(any(p["title"].startswith("MigSizer:") for p in publications.records), "Confirmed accepted MigSizer paper is missing")
survey = next(p for p in publications.records if p["title"].startswith("LLM-Assisted Circuit Verification:"))
check(survey["format"] == "Invited Paper", "ASP-DAC 2026 survey invitation is missing")
events = {}
for p in publications.records:
    authors = p["authors"]
    expected = "Minjun Wang" if p is hightpi else "Mingjun Wang"
    check(p["owner"].rstrip("†‡") == expected, f"Incorrect bold author: {p['title']}")
    role = ("Co-first †" if "Mingjun Wang†" in authors else "Co-corresponding ‡" if "Mingjun Wang‡" in authors
            else "")
    check(p["role"] == role, f"Role tag differs from author line: {p['title']}")
    check(p["status"] == ("Accepted" if p["venue"].endswith(" 2027") else ""),
          f"Check acceptance status: {p['title']}")
    if role:
        check(authors.count(role[-1]) >= 2, f"Shared role has only one marked author: {p['title']}")
    check(re.fullmatch(r".+ 20\d{2}", p["venue"]), f"Expected venue and year only: {p['venue']}")
    kind = ("Journal" if p["meta"].startswith(("IEEE Transactions", "Science China Information Sciences"))
            else "Preprint" if p["meta"].startswith("arXiv:") else "Conference")
    check(p["type"] == kind, f"Venue/type mismatch: {p['title']}")
    if kind == "Conference":
        event = p["meta"].removesuffix(" Published as Minjun Wang.")
        parts = event.split(" · ")
        check(len(parts) == 3 and ", " in parts[1] and
              re.fullmatch(r"\d{1,2}–\d{1,2} [A-Z][a-z]{2} " + p["venue"][-4:] + r"\.", parts[2]),
              f"Check conference name, city, country and dates: {p['title']}")
        check(events.setdefault(p["venue"], event) == event, f"Inconsistent metadata: {p['venue']}")
    if kind == "Journal":
        check(re.search(r" · \d+\(\d+\) · (?:pp\. \d+–\d+|Article \d+) · " + p["venue"][-4:] + r"\.", p["meta"]),
              f"Check journal volume, issue, pages or article number: {p['title']}")
    check(p["format"] in {"", "Poster", "Invited Paper", "Position Paper"} and p["honors"] in {"", "Spotlight", "Best Paper Nomination"},
          f"Misclassified distinction: {p['title']}")
hoist = next(p for p in publications.records if p["title"].startswith("HOIST:"))
check("Mingjun Wang‡" in hoist["authors"] and "Binwu Zhu‡" in hoist["authors"] and "Mingjun Wang†" not in hoist["authors"], "Incorrect HOIST corresponding-author marks")
domsim = next(p for p in publications.records if p["title"].startswith("DomSim:"))
check("2026" in domsim["meta"] and "Zhongkai Yu, Zheng Liang" in domsim["authors"] and "Jing Ye, Xiaowei Li, Bei Yu, Huawei Li" in domsim["authors"], "DomSim final publication record differs")
check(html.count("Jul. 2023 — Mar. 2025") == 1 and html.count("Sep. 2021 — Jan. 2025") == 1, "Experience dates changed")
check(html.count("1st Prize — EDA²") == 1, "Duplicate EDA award")
for award in ["3rd Prize (Team Competition)", "Merit Student", "Future Star"]:
    check(award in html, f"Website missing audited award: {award}")
check("Huawei Intelligent Base Scholarship" not in html, "Outdated Huawei award name")
check("3.77/4.0" in html and "3.78/4.0" not in html, "Website GPA differs from the owner's confirmed value")
for word in ["DistillTune", "ADAPT:", "Patents", "18518983880", "SILICA-Bench_Technical"]:
    check(word not in html, f"Private/non-accepted material in public HTML: {word}")

cv_text = subprocess.check_output(["pdftotext", str(ROOT / "assets/cv.pdf"), "-"], text=True)
cv_text = unicodedata.normalize("NFKC", cv_text)
for detail in ["Principal Investigator", "Young Student Basic Research Program", "Timing-Gain Boundaries",
               "SILICA-Bench", "1,944", "Asian Test Symposium", "HighTPI:", "Minjun Wang",
               "Large processor chip model", "Graph World Models", "Preprints"]:
    check(detail in html and detail in cv_text, f"Missing shared detail: {detail}")
for label, content in [("homepage", html), ("public CV", cv_text)]:
    check(not re.search(r"\bco[- ]?(?:develop(?:s|ed|ing)?|built|build(?:s|ing)?)\b", content, re.I),
          f"Use direct verbs for research contributions in {label}")
    funding = content.partition("Research Funding")[2].partition("Education")[0]
    check(funding and not re.search(r"\b(?:grant\s+(?:no\.?|number)|\d{3}[A-Z]\d{4,}|RMB|CNY)\b|[¥￥]|\b\d{3},?\d{3}\b", funding, re.I),
          f"Check grant identifiers and amounts in {label}")
check(not re.search(r"\bBRID\b|Tencent|Project Up Scholarship", html + cv_text, re.I), "Non-public application details")
check("3.77/4.0" in cv_text and "3.78/4.0" not in cv_text, "Public CV GPA differs from the owner's confirmed value")
for name in ["SPECTRA-3D", "CU-3D:", "HOIST:", "Distill3D:", "MigSizer:", "LLM4EDA / AI4EDA", "Co-corresponding"]:
    check(name in cv_text, f"Public CV missing {name}")
for award in ["Third Prize, Team Competition", "Merit Student", "Future Star"]:
    check(award in cv_text, f"Public CV missing audited award: {award}")
for word in ["18518983880", "DistillTune", "ADAPT:", "CN119272672A"]:
    check(word not in cv_text, f"Private material in public CV: {word}")

if errors:
    raise SystemExit("FAILED:\n" + "\n".join("- " + error for error in errors))
print("PASS: render, HTML, assets, anchors, metadata, Google/Bing verification, publications and preprints, funding, public CV and content boundaries")
