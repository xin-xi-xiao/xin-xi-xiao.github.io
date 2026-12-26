#!/usr/bin/env python3
"""Regression checks for CV export; optionally inspect compiled PDF targets."""

import argparse
import re
import subprocess
import tempfile
import unittest
from pathlib import Path

from export_cv_publications import Publications, export, tex, tex_url

ROOT = Path(__file__).resolve().parents[1]


class ExportTests(unittest.TestCase):
    def test_url_keeps_tilde_and_escapes_tex_syntax(self):
        self.assertEqual(tex_url("https://example.org/~name/a_b?q=one&x=20%25#s"),
                         r"https://example.org/~name/a\_b?q=one\&x=20\%25\#s")
        self.assertEqual(tex_url("https://example.org/{x} ^"),
                         r"https://example.org/\%7Bx\%7D\%20\%5E")
        self.assertEqual(tex("a~b"), r"a\textasciitilde{}b")

    def test_real_publication_export(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "papers.tex"
            export(ROOT / "index.jemdoc", path)
            result = path.read_text()
        papers, preprints = result.split(r"\subsection*{Preprints}")
        self.assertEqual(papers.count(r"\publication{"), 26)
        self.assertEqual(preprints.count(r"\publication{"), 1)
        self.assertIn(r"\href{https://arxiv.org/abs/2604.27895}{Graph World Models:", preprints)
        self.assertIn(r"\href{https://doi.org/10.1007/s11432-025-4739-1}{Large processor chip model}", papers)
        self.assertIn(r"\href{https://arxiv.org/abs/2506.02929}{arXiv}", papers)
        self.assertNotIn("2506.02929", preprints)
        hightpi = next(line for line in papers.splitlines() if "{HighTPI:" in line)
        self.assertIn(r"Ge Yu, \textbf{Minjun~Wang}, Wenxing Li", hightpi)
        self.assertIn("VLSI Test Symposium (VTS)", hightpi)
        silica = next(line for line in result.splitlines() if "{SILICA-Bench:" in line)
        self.assertIn(r"\href{https://openreview.net/forum?id=ali4PgRT0U}", silica)
        self.assertIn(r"\textbf{Mingjun~Wang}\textsuperscript{\dag}, Xiaoyi Liu\textsuperscript{\dag}", silica)
        self.assertTrue(silica.endswith(r"(ICLR) \textperiodcentered{} San Francisco, CA, USA \textperiodcentered{} 26--30 Apr 2027. Accepted.}{}"))
        cu3d = next(line for line in result.splitlines() if "{CU-3D:" in line)
        self.assertIn(r"\href{https://arxiv.org/pdf/2611.11475v2}{CU-3D:", cu3d)
        self.assertIn(r"\textbf{Mingjun~Wang}\textsuperscript{\dag}, Guanqi Li\textsuperscript{\dag}, Yihan Wen", cu3d)
        self.assertEqual(cu3d.count(r"\textsuperscript{\dag}"), 2)
        spectra = next(line for line in result.splitlines() if "SPECTRA-3D" in line)
        self.assertIn(r"Guanqi Li\textsuperscript{\dag}, \textbf{Mingjun~Wang}\textsuperscript{\dag}, Siqi Hong", spectra)
        self.assertIn(r"(DATE) \textperiodcentered{} Dresden, Germany \textperiodcentered{} 22--24 Mar 2027.", spectra)
        poster = next(line for line in result.splitlines() if "CircuitNet 3.0:" in line)
        self.assertTrue(poster.endswith("{Poster}"))
        self.assertTrue(spectra.endswith("Accepted.}{}"))
        self.assertNotIn("{Co-first", result)
        self.assertIn(r"\href{https://sklp.ict.ac.cn/", spectra)
        self.assertIn(r"\href{https://doi.org/10.1109/ATS64447.2024.10915319}", result)
        self.assertNotIn(r"\href{https://www.cse.cuhk.edu.hk/\textasciitilde", result)


def check_pdf(path):
    parser = Publications()
    parser.feed((ROOT / "index.jemdoc").read_text())
    expected = {r["link"] for r in parser.records if r["link"]}
    output = subprocess.check_output(["pdfinfo", "-url", str(path)], text=True)
    actual = {m.group(1) for line in output.splitlines()
              if (m := re.match(r"\s*\d+\s+Annotation\s+(\S+)\s*$", line))}
    missing = expected - actual
    if missing:
        raise AssertionError(f"PDF has missing or altered publication targets: {sorted(missing)}")
    if "https://arxiv.org/abs/2506.02929" not in actual:
        raise AssertionError("Missing arXiv version of the LPCM journal article")
    contents = subprocess.check_output(["pdftotext", "-layout", str(path), "-"], text=True)
    for title in ["HighTPI:", "Graph World Models:", "Large processor chip model"]:
        if contents.count(title) != 1:
            raise AssertionError(f"Missing or repeated paper: {title}")
    if any("{" in url or "}" in url or "textasciitilde" in url for url in actual):
        raise AssertionError("PDF contains LaTeX artifacts in URL annotations")
    print(f"PASS: {path.name}: all {len(expected)} unique publication URLs preserved")


if __name__ == "__main__":
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--pdf", type=Path, action="append", default=[])
    options = args.parse_args()
    result = unittest.TextTestRunner().run(unittest.defaultTestLoader.loadTestsFromTestCase(ExportTests))
    if not result.wasSuccessful():
        raise SystemExit(1)
    for pdf in options.pdf:
        check_pdf(pdf)
