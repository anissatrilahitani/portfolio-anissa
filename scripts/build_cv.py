"""Build the portfolio CV from the current profile, projects, and experience."""

from __future__ import annotations

from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "resume.pdf"

WIDTH, HEIGHT = A4
LEFT = 18 * mm
RIGHT = WIDTH - 18 * mm
CONTENT_W = RIGHT - LEFT

NAVY = (0.12, 0.27, 0.45)
INK = (0.12, 0.14, 0.16)
MUTED = (0.35, 0.38, 0.42)
RULE = (0.55, 0.62, 0.70)


def register_fonts() -> tuple[str, str]:
    regular = Path(r"C:\Windows\Fonts\calibri.ttf")
    bold = Path(r"C:\Windows\Fonts\calibrib.ttf")
    italic = Path(r"C:\Windows\Fonts\calibrii.ttf")
    if regular.exists() and bold.exists() and italic.exists():
        pdfmetrics.registerFont(TTFont("Body", str(regular)))
        pdfmetrics.registerFont(TTFont("Body-Bold", str(bold)))
        pdfmetrics.registerFont(TTFont("Body-Italic", str(italic)))
        return "Body", "Body-Bold"
    return "Times-Roman", "Times-Bold"


FONT, FONT_BOLD = register_fonts()
FONT_ITALIC = "Body-Italic" if FONT == "Body" else "Times-Italic"


def wrap(text: str, font: str, size: float, width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if pdfmetrics.stringWidth(trial, font, size) <= width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


class CV:
    def __init__(self, path: Path) -> None:
        self.c = canvas.Canvas(str(path), pagesize=A4)
        self.c.setTitle("Anissa Tri Lahitani CV")
        self.c.setAuthor("Anissa Tri Lahitani")
        self.c.setSubject("CV for graduate, internship and junior data roles")
        self.y = HEIGHT - 16 * mm
        self.page = 1

    def need(self, height: float) -> None:
        if self.y - height < 16 * mm:
            self.c.showPage()
            self.page += 1
            self.y = HEIGHT - 16 * mm

    def section(self, title: str) -> None:
        self.need(22 * mm)
        self.y -= 3.2 * mm
        self.c.setFillColorRGB(*NAVY)
        self.c.setFont(FONT_BOLD, 11.5)
        self.c.drawString(LEFT, self.y, title)
        self.y -= 5.4 * mm

    def paragraph(self, text: str, size: float = 10, leading: float = 13.2) -> None:
        lines = wrap(text, FONT, size, CONTENT_W)
        self.need(len(lines) * leading + 1 * mm)
        self.c.setFillColorRGB(*INK)
        self.c.setFont(FONT, size)
        for line in lines:
            self.c.drawString(LEFT, self.y, line)
            self.y -= leading
        self.y -= 1.2 * mm

    def role(self, title: str, detail: str, when: str) -> None:
        self.need(8 * mm)
        self.c.setFillColorRGB(*INK)
        self.c.setFont(FONT_BOLD, 10.5)
        self.c.drawString(LEFT, self.y, title)
        title_w = pdfmetrics.stringWidth(title, FONT_BOLD, 10.5)
        self.c.setFillColorRGB(*MUTED)
        self.c.setFont(FONT_ITALIC, 10)
        detail_x = LEFT + title_w + 2.2 * mm
        self.c.drawString(detail_x, self.y, f"|  {detail}")
        self.c.setFont(FONT, 9.5)
        self.c.drawRightString(RIGHT, self.y, when)
        self.y -= 4.6 * mm

    def bullet(self, text: str) -> None:
        lines = wrap(text, FONT, 10, CONTENT_W - 5 * mm)
        self.need(len(lines) * 12.8 + 0.6 * mm)
        self.c.setFillColorRGB(*INK)
        self.c.setFont(FONT, 10)
        self.c.drawString(LEFT + 1.2 * mm, self.y, "•")
        for i, line in enumerate(lines):
            self.c.drawString(LEFT + 5 * mm, self.y, line)
            self.y -= 12.8
        self.y -= 0.4 * mm

    def link_line(self, label: str, url: str, x: float) -> float:
        self.c.setFillColorRGB(*NAVY)
        self.c.setFont(FONT, 9)
        self.c.drawString(x, self.y, label)
        width = pdfmetrics.stringWidth(label, FONT, 9)
        self.c.linkURL(url, (x, self.y - 1.5, x + width, self.y + 9), relative=0)
        return x + width

    def save(self) -> None:
        self.c.save()


def build() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    cv = CV(OUT)
    c = cv.c

    c.setFillColorRGB(*NAVY)
    c.setFont(FONT_BOLD, 20)
    c.drawCentredString(WIDTH / 2, cv.y, "Anissa Tri Lahitani")
    cv.y -= 6.2 * mm
    c.setFillColorRGB(*MUTED)
    c.setFont(FONT, 9)
    c.drawCentredString(
        WIDTH / 2,
        cv.y,
        "Sandyford View, Dublin, Ireland  |  +353 83 313 7199  |  lahitanianissa32@gmail.com",
    )
    cv.y -= 4.6 * mm
    links = [
        ("portfolio-anissa.vercel.app", "https://portfolio-anissa.vercel.app"),
        ("github.com/anissatrilahitani", "https://github.com/anissatrilahitani"),
        ("linkedin.com/in/anissa-tri-lahitani", "https://www.linkedin.com/in/anissa-tri-lahitani/"),
    ]
    gap = 4.2 * mm
    widths = [pdfmetrics.stringWidth(label, FONT, 9) for label, _ in links]
    total = sum(widths) + gap * (len(links) - 1) + 3.2 * mm * (len(links) - 1)
    x = (WIDTH - total) / 2
    for i, (label, url) in enumerate(links):
        x = cv.link_line(label, url, x)
        if i < len(links) - 1:
            c.setFillColorRGB(*MUTED)
            c.setFont(FONT, 9)
            c.drawString(x + 1.6 * mm, cv.y, "|")
            x += gap + 3.2 * mm
    cv.y -= 3.4 * mm
    c.setStrokeColorRGB(*RULE)
    c.setLineWidth(0.8)
    c.line(LEFT, cv.y, RIGHT, cv.y)
    cv.y -= 2 * mm

    cv.section("PROFILE")
    cv.paragraph(
        "MSc student in Data & Computational Science at University College Dublin, with a Bachelor of Informatics Engineering. I analyse data in Python, R, SQL, Power BI and Tableau. Recent portfolio work covers customer retention, card transaction risk, and Ireland Exchequer tax. I am looking for a graduate, internship or junior role in data, software or related technology work."
    )

    cv.section("EDUCATION")
    cv.role(
        "MSc Data & Computational Science",
        "University College Dublin, Ireland",
        "2026 – Present",
    )
    cv.bullet("Coursework includes statistical analysis and data programming in Python and R.")
    cv.role(
        "Bachelor of Informatics Engineering",
        "UIN Sunan Gunung Djati Bandung",
        "2021 – 2025",
    )
    cv.bullet(
        "Final year project: web-based SIBI sign language learning application using YOLOv8."
    )

    cv.section("SELECTED PROJECTS")
    cv.role(
        "Retail Customer Retention Review",
        "Python, SQL, DuckDB, Power BI",
        "Jan 2027",
    )
    cv.bullet(
        "Cleaned UCI Online Retail II invoices in SQL and scored 5,253 customers on 9 September 2011."
    )
    cv.bullet(
        "In the next 90 days, active customers bought again at 69.0%, at-risk customers at 45.5%, and lapsed customers at 23.0%."
    )
    cv.bullet(
        "Listed 40 high-value customers who did not return, holding £173,489 of trailing revenue."
    )
    cv.bullet(
        "Published a Power BI report and briefing PDF. A missing later order is not a closed account."
    )

    cv.role(
        "Card Transaction Risk Review",
        "Python, scikit-learn, FastAPI, SHAP",
        "Dec 2026",
    )
    cv.bullet(
        "Trained and calibrated models on the public ULB card-fraud extract, split in time order."
    )
    cv.bullet(
        "Chose a hold threshold of 0.66 on validation by lowest expected cost. A hold means review, not a finding of fraud."
    )
    cv.bullet(
        "On 56,962 later test transactions, the rule caught 51 of 75 frauds and held 6 legitimate payments. Precision was 89.5%, and expected cost was €3,338 against €7,729 if nothing was held."
    )

    cv.role(
        "Ireland Exchequer and Corporation Tax Monitor",
        "Python, SQL, DuckDB, Power BI",
        "Jan 2027",
    )
    cv.bullet(
        "Cleaned the Department of Finance monthly tax file in SQL and checked the end-November 2026 headlines."
    )
    cv.bullet(
        "To end-November 2026, tax receipts were €106.4bn, 7.8% ahead of 2025, and corporation tax was €34.7bn."
    )
    cv.bullet(
        "Published a Power BI report and briefing PDF. These are Exchequer cash receipts, not accrual statistics."
    )

    cv.section("ACADEMIC PROJECTS")
    cv.role(
        "SIBI Sign Language Learning Application",
        "YOLOv8, React.js, NestJS, Flask, MongoDB",
        "2024 – 2025",
    )
    cv.bullet(
        "Trained a YOLOv8-cls model on SIBI letters A–Z and numbers 1–9. The selected model reached Top-1 accuracy of 90.27%."
    )
    cv.bullet(
        "Built the web app with camera practice, quizzes and live model feedback."
    )
    cv.role(
        "Customer Churn Analysis",
        "STAT40800, University College Dublin",
        "Autumn 2026",
    )
    cv.bullet(
        "Explored churn for 1,400 telecom customers with pandas, statistical tests, logistic regression, Random Forest, and clustering."
    )
    cv.role(
        "Ireland Earnings and Employment Analysis",
        "STAT30340, University College Dublin",
        "Autumn 2026",
    )
    cv.bullet(
        "Analysed CSO earnings and employment for 17 sectors from 2008 to 2025 in R, including growth rates and confidence intervals."
    )

    cv.section("TECHNICAL SKILLS")
    cv.bullet("Programming: Python, R, SQL, PHP, JavaScript, HTML")
    cv.bullet(
        "Data: pandas, NumPy, Excel, DuckDB, Power BI, Tableau, data cleaning, data visualisation, dplyr, ggplot2, purrr, readr"
    )
    cv.bullet("Machine learning: scikit-learn, SHAP, YOLOv8, PyTorch, OpenCV")
    cv.bullet("Web: Laravel, React.js, NestJS, Flask, FastAPI")
    cv.bullet("Tools: Git, Google Colab, Microsoft Word, Excel and PowerPoint")

    cv.section("PROFESSIONAL EXPERIENCE")
    cv.role(
        "Data Analyst Assistant",
        "DPMPTSP Kabupaten Sumedang",
        "Sep 2024 – Dec 2024",
    )
    cv.bullet("Organised and checked business registration (NIB) data for local UMKM using Excel.")
    cv.bullet("Helped members of the public create, update and verify their business records.")
    cv.bullet(
        "Built a new DPMPTSP website in PHP with the Laravel framework. The office IT team later studied this work because Laravel was not yet in use in the team."
    )
    cv.bullet(
        "Prepared Mall Pelayanan Publik (MPP) reports for Q1, Q2 and Q3 2024: office NIB data (DP.NIB Kantor), project data (DP.Proyek), risk-based business licensing reports for Kabupaten Sumedang, and the permit list (List Izin)."
    )
    cv.role("Freelance Social Media Content Producer", "Instagram", "Jul 2025 – Present")
    cv.bullet(
        "Create, edit and publish Instagram content, and use reach and engagement figures to decide what to post next."
    )
    cv.role("English and Mathematics Teacher", "SDN Awilega", "Aug 2025 – Aug 2026")
    cv.bullet("Taught basic English to grades 3–5 and mathematics to grade 3 students.")
    cv.role("Small Gift Business", "Bouquets and balloons", "Jan 2024 – May 2025")
    cv.bullet(
        "Took customer orders on WhatsApp with a small team of friends, then helped make and send flower bouquets and balloons."
    )
    cv.role("Part-time Food Sales Assistant", "Local food seller", "Mar 2024 – Apr 2025")
    cv.bullet(
        "Sold food such as risol and packed rice meals on university class days, usually from 8:00 to 16:00."
    )
    cv.role("English and Mathematics Teacher", "TKM Lansia Berkah", "Aug 2022 – Jan 2024")
    cv.bullet(
        "Taught basic English vocabulary and simple mathematics to children in local communities."
    )

    cv.section("ADDITIONAL EXPERIENCE")
    cv.bullet(
        "Orientation Staff, 2022–2023: served as event MC and helped coordinate schedules with organising committees."
    )
    cv.bullet(
        "SEMA FST, 2023–2024: recorded official letters, supported administration and helped organise faculty events."
    )

    cv.section("CERTIFICATIONS")
    for item in [
        "Certified International Specialist in Data Engineering (Foundation), PASAS Institute, 2024",
        "Database Programming with SQL, Oracle Academy, 2023",
        "Database Design, Oracle Academy, 2023",
        "Introduction to Programming with Python, Dicoding, 2024",
        "Introduction to Machine Learning, Dicoding, 2024",
        "Data Visualisation, Dicoding, 2024",
        "Introduction to Networks, Cisco, 2023",
        "Back-End: Designing Applications with Clean Architecture, Dicoding, 2024",
        "Project Management, DBS Foundation Coding Camp, 2024",
    ]:
        cv.bullet(item)

    cv.save()
    print(OUT)
    print("pages", cv.page)


if __name__ == "__main__":
    build()
