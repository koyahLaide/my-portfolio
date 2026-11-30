"""Generate public/Panaligan_Nickolaide_Frontend_Developer_CV.pdf.

The original CV was a one-page PDF with no source file, so this script
reproduces its layout (Helvetica, A4, 57pt side margins) and keeps it on a
single page. Run it with: python applications/build_cv.py
"""

from pathlib import Path

from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer

OUT = Path(__file__).resolve().parent.parent / "public" / "Panaligan_Nickolaide_Frontend_Developer_CV.pdf"

MARGIN_X = 57
MARGIN_TOP = 28
MARGIN_BOTTOM = 24

BODY = 8.9
LEAD = 10.3

name = ParagraphStyle(
    "name", fontName="Helvetica-Bold", fontSize=22, leading=25, spaceAfter=1.6
)
subtitle = ParagraphStyle("subtitle", fontName="Helvetica", fontSize=12, leading=13.6, spaceAfter=5.8)
contact = ParagraphStyle("contact", fontName="Helvetica", fontSize=BODY, leading=11.2)
section = ParagraphStyle(
    "section",
    fontName="Helvetica-Bold",
    fontSize=11,
    leading=13,
    spaceBefore=6,
    spaceAfter=4.8,
)
entry = ParagraphStyle("entry", fontName="Helvetica-Bold", fontSize=BODY, leading=LEAD)
meta = ParagraphStyle("meta", fontName="Helvetica", fontSize=BODY, leading=LEAD)
bullet = ParagraphStyle(
    "bullet",
    fontName="Helvetica",
    fontSize=BODY,
    leading=LEAD,
    leftIndent=11,
    bulletIndent=1,
    spaceBefore=0.6,
    alignment=TA_LEFT,
)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=BODY, leading=11.2)
skills = ParagraphStyle("skills", fontName="Helvetica-Bold", fontSize=BODY, leading=11.2)

DASH = "\u2013"


def bullets(items):
    return [Paragraph(item, bullet, bulletText="\u2022") for item in items]


def build():
    doc = BaseDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=MARGIN_X,
        rightMargin=MARGIN_X,
        topMargin=MARGIN_TOP,
        bottomMargin=MARGIN_BOTTOM,
        title="Nickolaide Andrey G. Panaligan - Frontend Developer CV",
        author="Nickolaide Andrey G. Panaligan",
    )
    frame = Frame(
        doc.leftMargin,
        doc.bottomMargin,
        doc.width,
        doc.height,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )
    doc.addPageTemplates([PageTemplate(id="main", frames=[frame])])

    story = [
        Paragraph("NICKOLAIDE ANDREY G. PANALIGAN", name),
        Paragraph("Frontend Developer", subtitle),
        Paragraph(
            "Phone: (+63) 956 147 7530 &nbsp;|&nbsp; Email: panaligan.nickolaideandrey18@gmail.com",
            contact,
        ),
        Paragraph("Portfolio: https://nickolaide-portfolio.vercel.app/", contact),
        Paragraph(
            "GitHub: https://github.com/koyahLaide &nbsp;|&nbsp; Trece Martires City, Cavite, Philippines",
            contact,
        ),
        Paragraph("PROFESSIONAL SUMMARY", section),
        Paragraph(
            "4th-year Information Technology student with a strong focus on frontend web development. "
            "Experienced in building responsive, user-friendly web applications with Next.js, "
            "TypeScript, Prisma, and SQLite. Passionate about improving UI/UX and continuously "
            "developing real-world coding skills.",
            body,
        ),
        Paragraph("EDUCATION", section),
        Paragraph("Bachelor of Science in Information Technology", entry),
        Paragraph(
            f"Cavite State University {DASH} Main Campus, Indang &nbsp;|&nbsp; 2023 {DASH} Present "
            f"(Expected 2027)",
            meta,
        ),
        Spacer(1, 3.4),
        Paragraph("ICT Strand, Senior High School " + DASH + " Graduated with Honors", entry),
        Paragraph(f"Notre Dame of Trece Martires &nbsp;|&nbsp; 2021 {DASH} 2023", meta),
        Paragraph("EXPERIENCE", section),
        Paragraph("Frontend Developer Intern &nbsp;|&nbsp; Layerflow", entry),
        Paragraph(f"May 2026 {DASH} October 2026", meta),
        Paragraph(
            "Technologies: React, Next.js, TypeScript, Tailwind CSS, shadcn/ui", meta
        ),
        *bullets(
            [
                "Designed and built 8 fully-wired dashboard UI tabs from scratch, including loading "
                "skeletons and empty states, replacing hardcoded mock data with live, real-time data",
                "Designed a Customer Journey Timeline UI for the customer profile view, with a vertical "
                "event layout and synced tab state",
                "Shipped a full brand design system across the product&rsquo;s UI",
                "Supported backend integration work, including new API routes and security hardening",
                "Contributed to a shared production codebase alongside 11 other contributors using Git "
                "and GitHub",
            ]
        ),
        Spacer(1, 3.4),
        Paragraph(
            "Developer &nbsp;|&nbsp; Academic Research Group, Cavite State University", entry
        ),
        Paragraph(f"February 2026 {DASH} Present", meta),
        *bullets(
            [
                "Built responsive front-end interfaces using HTML, CSS, and JavaScript",
                "Integrated frontend with backend database functionality",
                "Collaborated on modular feature development for system performance",
            ]
        ),
        Spacer(1, 3.4),
        Paragraph(
            "Work Immersion Intern &nbsp;|&nbsp; Barangay Hall of Cabuco, Trece Martires City", entry
        ),
        Paragraph("May 2023", meta),
        *bullets(
            [
                "Assisted in optimizing data entry workflows for faster processing",
                "Digitized and managed pension records with improved data accuracy",
            ]
        ),
        Paragraph("PROJECTS", section),
        Paragraph("AI Voice Agent Demo &nbsp;|&nbsp; Developer", entry),
        Paragraph(
            "Live: https://voice-agent-demo-azure.vercel.app &nbsp;|&nbsp; "
            "Repo: https://github.com/koyahLaide/voice-agent-demo",
            meta,
        ),
        Paragraph("Technologies: Next.js, TypeScript, Vapi Web SDK, WebRTC, Tailwind CSS", meta),
        *bullets(
            [
                "Built a browser based AI voice agent with Next.js and the Vapi Web SDK over WebRTC",
                "Wired the call state machine: call start and end, speech start and end, and clean "
                "teardown on unmount",
                "Handled microphone permission and missing-device cases, with an error state that tells "
                "the visitor what to do next",
                "Deployed on Vercel over HTTPS, since browsers only allow microphone access on a secure "
                "origin",
            ]
        ),
        Spacer(1, 3.4),
        Paragraph("Personal Portfolio Website &nbsp;|&nbsp; Developer", entry),
        Paragraph(
            "Live: https://nickolaide-portfolio.vercel.app/ &nbsp;|&nbsp; "
            "Repo: https://github.com/koyahLaide/my-portfolio",
            meta,
        ),
        Paragraph("Technologies: React, TypeScript, CSS, Vercel", meta),
        *bullets(
            [
                "Designed and built a responsive portfolio showcasing my projects, skills, and experience",
                "Developed with React and TypeScript, styled with CSS",
                "Deployed to production on Vercel from a GitHub repository",
            ]
        ),
        Spacer(1, 3.4),
        Paragraph("Capstone Research Project &nbsp;|&nbsp; Developer", entry),
        Paragraph("Technologies: Next.js, TypeScript, Prisma, SQLite", meta),
        *bullets(
            [
                "Developed a web-based system for managing facility service requests",
                "Designed a responsive UI and connected it to a database",
                "Improved request tracking and user interaction",
            ]
        ),
        Paragraph("SKILLS", section),
        Paragraph("Languages: HTML, CSS, JavaScript, TypeScript", skills),
        Paragraph("Frameworks / Libraries: React.js, Next.js, Tailwind CSS, shadcn/ui", skills),
        Paragraph("Database: SQLite, Prisma ORM", skills),
        Paragraph("Tools: Git, GitHub, Vercel", skills),
        Paragraph(
            "Other: Responsive Web Design, UI/UX Design, REST API Integration", skills
        ),
        Paragraph("REFERENCES", section),
        Paragraph("Character references available upon request.", body),
    ]

    doc.build(story)
    return doc


if __name__ == "__main__":
    build()
    print("wrote", OUT)
