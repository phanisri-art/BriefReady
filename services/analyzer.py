
import re


def find_evidence(text, pattern):
    """Return the exact matching phrase from the original request."""
    match = re.search(pattern, text, re.IGNORECASE)
    return match.group(0).strip() if match else None


def analyze_request(request):

    confirmed = []
    unclear = []
    missing = []

    # --------------------------------
    # 1. CONFIRMED REQUIREMENTS
    # --------------------------------

    confirmed_patterns = [

        # Project type
        (
            "Project type",
            r"\b(?:website|web app|web application|mobile app|mobile application|application|software system)\b"
        ),

        # Business or project
        (
            "Business or project",
            r"\b(?:for my|for our|for the)\s+[^.,;!\n?]{1,40}"
        ),

        # User registration
        (
            "Student/User Registration",
            r"\b(?:student registration|user registration|register|registration|sign up|signup)\b"
        ),

        # Login
        (
            "User Login",
            r"\b(?:login|log in|sign in|user authentication)\b"
        ),

        # Attendance
        (
            "Attendance Management",
            r"\b(?:attendance|attendance tracking|attendance management|view attendance|check attendance)\b"
        ),

        # Academic results
        (
            "Academic Results",
            r"\b(?:academic results|view results|check results|results|grades|marks)\b"
        ),

        # Admin dashboard
        (
            "Admin Dashboard",
            r"\b(?:admin dashboard|administrator dashboard|admin panel|admin portal)\b"
        ),

        # Student management
        (
            "Student Management",
            r"\b(?:student management|manage students|student records)\b"
        ),

        # Product display
        (
            "Product Display",
            r"\b(?:display|show|list|showcase|view)\s+(?:the\s+)?products?\b"
        ),

        # Customer contact
        (
            "Customer Contact",
            r"\b(?:contact|reach|get in touch with)\s+(?:us|me|the business)\b"
        ),

        # Online booking
        (
            "Online Booking",
            r"\b(?:online booking|book appointments|make reservations|booking system)\b"
        ),

        # Payment
        (
            "Online Payment",
            r"\b(?:online payment|payment gateway|accept payments|make payments)\b"
        ),

        # Dashboard
        (
            "Dashboard",
            r"\b(?:dashboard|control panel)\b"
        ),

        # Notifications
        (
            "Notifications",
            r"\b(?:notifications|alerts|send notifications)\b"
        ),

        # Search
        (
            "Search Functionality",
            r"\b(?:search|search functionality|search feature)\b"
        ),

        # Reports
        (
            "Reports",
            r"\b(?:reports|generate reports|report generation)\b"
        ),

        # Data management
        (
            "Data Management",
            r"\b(?:manage data|data management|store data|database)\b"
        ),
    ]

    for label, pattern in confirmed_patterns:

        evidence = find_evidence(request, pattern)

        if evidence:
            confirmed.append({
                "requirement": label,
                "evidence": evidence
            })

    # --------------------------------
    # 2. UNCLEAR REQUIREMENTS
    # --------------------------------

    vague_terms = [
        "modern",
        "quickly",
        "fast",
        "soon",
        "asap",
        "simple",
        "attractive",
        "professional",
        "user-friendly",
        "affordable",
        "easy",
        "beautiful",
        "efficient",
        "advanced",
        "best"
    ]

    for term in vague_terms:

        pattern = r"\b" + re.escape(term) + r"\b"

        evidence = find_evidence(request, pattern)

        if evidence:
            unclear.append({
                "requirement": f"Clarify the meaning of '{term}'",
                "evidence": evidence
            })

    # --------------------------------
    # 3. MISSING REQUIREMENTS
    # --------------------------------

    is_mobile_app = bool(
        re.search(
            r"\b(?:mobile app|mobile application|android app|ios app)\b",
            request,
            re.IGNORECASE
        )
    )

    if is_mobile_app:
        scope_label = "Number of screens or modules"
        scope_question = "How many screens or modules should the mobile application contain?"
    else:
        scope_label = "Number of pages"
        scope_question = "How many pages should the website contain?"

    missing_checks = [

        (
            scope_label,
            r"\b\d+\s+(?:pages?|screens?|modules?)\b|\b(?:one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:pages?|screens?|modules?)\b",
            scope_question
        ),

        (
            "Project deadline",
            r"\b(?:by|before|on)\s+\d{1,2}(?:st|nd|rd|th)?\s+\w+|\bdeadline\s*(?:is|:)\s*\w+|\bwithin\s+\d+\s+(?:days?|weeks?|months?)\b",
            "What is the expected project deadline?"
        ),

        (
            "Content and data",
            r"\b(?:provide|supplied|supply|upload|available)\s+(?:the\s+)?(?:content|images|photos|data)\b",
            "Who will provide the required content, images and project data?"
        ),

        (
            "Completion criteria",
            r"\b(?:acceptance criteria|definition of done|completion criteria|success criteria)\b",
            "What conditions must be satisfied for the project to be considered complete?"
        )
    ]

    # Ask about contact method only when customer contact is requested.
    needs_contact_method = bool(
        re.search(
            r"\b(?:contact|reach|get in touch with)\s+(?:us|me|the business)\b",
            request,
            re.IGNORECASE
        )
    )

    if needs_contact_method:
        missing_checks.append(
            (
                "Contact method",
                r"\b(?:email|phone number|contact form|whatsapp|telephone)\b",
                "How should customers contact the business?"
            )
        )

    for label, pattern, question in missing_checks:

        if not re.search(pattern, request, re.IGNORECASE):

            missing.append({
                "requirement": label,
                "question": question
            })

    # --------------------------------
    # 4. PRIORITY-BASED QUESTIONS
    # --------------------------------

    questions = []

    high_priority_items = [
        "Project deadline",
        "Number of pages",
        "Number of screens or modules",
        "Completion criteria"
    ]

    for item in missing:

        if item["requirement"] in high_priority_items:
            priority = "High"
        else:
            priority = "Medium"

        questions.append({
            "question": item["question"],
            "priority": priority
        })

    for item in unclear:

        questions.append({
            "question": f"What exactly do you mean by '{item['evidence']}'?",
            "priority": "Medium"
        })

    # --------------------------------
    # 5. FINAL STRUCTURED OUTPUT
    # --------------------------------

    return {
        "confirmed": confirmed,
        "unclear": unclear,
        "missing": missing,
        "questions": questions
    }
