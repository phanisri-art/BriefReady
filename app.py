
from flask import Flask, render_template, request, jsonify, send_file

from services.analyzer import analyze_request

from io import BytesIO
from xml.sax.saxutils import escape
import re

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable
)

from reportlab.lib.styles import (
    getSampleStyleSheet,
    ParagraphStyle
)

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER


app = Flask(__name__)


# ============================================
# HOMEPAGE
# ============================================

@app.route("/")
def home():
    return render_template("index.html")


# ============================================
# BACKEND HEALTH CHECK
# ============================================

@app.route("/health")
def health():
    return jsonify({
        "status": "success",
        "message": "BriefReady backend is running!"
    })


# ============================================
# PROJECT REQUIREMENT ANALYSIS API
# ============================================

@app.route("/analyze", methods=["POST"])
def analyze():

    try:

        data = request.get_json(silent=True) or {}

        project_request = data.get("request", "")

        # Validate input type
        if not isinstance(project_request, str):

            return jsonify({
                "error": "Project request must be text."
            }), 400

        project_request = project_request.strip()

        # Empty input validation
        if not project_request:

            return jsonify({
                "error": "Please enter your project request."
            }), 400

        # Minimum length validation
        if len(project_request) < 20:

            return jsonify({
                "error": "Please provide more details about your project."
            }), 400

        # Maximum length validation
        if len(project_request) > 10000:

            return jsonify({
                "error": "Project request cannot exceed 10000 characters."
            }), 400

        # Analyze project request
        result = analyze_request(project_request)

        return jsonify({
            "status": "success",
            "analysis": result
        })

    except Exception:

        app.logger.exception("Analysis failed")

        return jsonify({
            "error": "Something went wrong while analysing the request."
        }), 500


# ============================================
# PROFESSIONAL PDF GENERATION
# ============================================

@app.route("/download-pdf", methods=["POST"])
def download_pdf():

    try:

        data = request.get_json(silent=True) or {}

        brief = data.get("brief", "")

        # Validate PDF input
        if not isinstance(brief, str) or not brief.strip():

            return jsonify({
                "error": "No project brief provided."
            }), 400

        if len(brief) > 20000:

            return jsonify({
                "error": "Project brief is too long."
            }), 400

        # Create PDF in memory
        pdf_buffer = BytesIO()

        # Theme colours
        navy = colors.HexColor("#172554")
        purple = colors.HexColor("#7C3AED")
        grey = colors.HexColor("#64748B")
        dark_text = colors.HexColor("#334155")
        light_grey = colors.HexColor("#E2E8F0")

        # PDF document settings
        document = SimpleDocTemplate(
            pdf_buffer,
            pagesize=A4,
            rightMargin=22 * mm,
            leftMargin=22 * mm,
            topMargin=25 * mm,
            bottomMargin=22 * mm
        )

        styles = getSampleStyleSheet()

        # Main title
        title_style = ParagraphStyle(
            "BriefReadyTitle",
            parent=styles["Title"],
            fontName="Helvetica-Bold",
            fontSize=22,
            leading=28,
            textColor=navy,
            alignment=TA_CENTER,
            spaceAfter=8
        )

        # Subtitle
        subtitle_style = ParagraphStyle(
            "BriefReadySubtitle",
            parent=styles["Normal"],
            fontSize=10,
            textColor=grey,
            alignment=TA_CENTER,
            spaceAfter=20
        )

        # Section heading
        heading_style = ParagraphStyle(
            "SectionHeading",
            parent=styles["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=12,
            leading=16,
            textColor=purple,
            spaceBefore=14,
            spaceAfter=7,
            keepWithNext=True
        )

        # Normal paragraph
        body_style = ParagraphStyle(
            "BriefBody",
            parent=styles["BodyText"],
            fontName="Helvetica",
            fontSize=9,
            leading=14,
            textColor=dark_text,
            spaceAfter=5,
            wordWrap="CJK"
        )

        story = []

        # Add document branding
        story.append(
            Paragraph("BRIEFREADY", title_style)
        )

        story.append(
            Paragraph(
                "SMART PROJECT REQUIREMENT ANALYSIS",
                subtitle_style
            )
        )

        story.append(
            HRFlowable(
                width="100%",
                thickness=2,
                color=purple,
                spaceAfter=15
            )
        )

        # Process project brief
        lines = brief.splitlines()

        first_line_skipped = False

        for line in lines:

            clean_line = line.strip()

            if not clean_line:

                story.append(Spacer(1, 4))
                continue

            # Skip original title
            if not first_line_skipped:

                first_line_skipped = True
                continue

            # Skip separator lines
            if set(clean_line) <= {"="} or set(clean_line) <= {"-"}:
                continue

            # Detect section headings
            if re.match(r"^\d+\.\s+", clean_line):

                story.append(
                    Paragraph(
                        escape(clean_line),
                        heading_style
                    )
                )

            # Detect bullet points
            elif clean_line.startswith("- "):

                story.append(
                    Paragraph(
                        "&#8226;&nbsp;" + escape(clean_line[2:]),
                        body_style
                    )
                )

            # Normal text
            else:

                story.append(
                    Paragraph(
                        escape(clean_line),
                        body_style
                    )
                )

        # ====================================
        # PAGE FOOTER AND PAGE NUMBER
        # ====================================

        def add_page_number(canvas, doc):

            canvas.saveState()

            canvas.setStrokeColor(light_grey)

            canvas.line(
                22 * mm,
                17 * mm,
                A4[0] - 22 * mm,
                17 * mm
            )

            canvas.setFont("Helvetica", 8)
            canvas.setFillColor(grey)

            canvas.drawString(
                22 * mm,
                11 * mm,
                "BriefReady | Project Brief"
            )

            canvas.drawRightString(
                A4[0] - 22 * mm,
                11 * mm,
                f"Page {doc.page}"
            )

            canvas.restoreState()

        # Generate PDF
        document.build(
            story,
            onFirstPage=add_page_number,
            onLaterPages=add_page_number
        )

        pdf_buffer.seek(0)

        return send_file(
            pdf_buffer,
            as_attachment=True,
            download_name="BriefReady_Project_Brief.pdf",
            mimetype="application/pdf"
        )

    except Exception:

        app.logger.exception("PDF generation failed")

        return jsonify({
            "error": "Unable to generate the PDF. Please try again."
        }), 500


# ============================================
# RUN FLASK APPLICATION
# ============================================

if __name__ == "__main__":

    app.run(debug=True)
