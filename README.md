
# BriefReady – Smart Project Brief Generator

## About the Project

BriefReady is a web-based project requirement analysis system designed to convert unstructured client project requests into organized and understandable project briefs.

It identifies confirmed requirements, unclear requirements, and missing information. It also generates a structured project brief, deliverables checklist, and clarification questions to help developers understand client expectations before starting development.

## Problem Statement

Clients often provide incomplete or unclear project requirements. This can lead to misunderstandings, incorrect implementation, project delays, and additional development costs.

BriefReady helps address this problem by analyzing client requests and organizing the available information into a structured format.

## Key Features

- **Confirmed Requirements:** Identifies clearly mentioned project requirements.
- **Unclear Requirements:** Highlights vague words and ambiguous descriptions.
- **Missing Requirements:** Identifies important information that has not been provided.
- **Project Brief Generation:** Creates a structured project brief.
- **Deliverables Checklist:** Generates a checklist based on identified requirements.
- **Client Clarification Questions:** Suggests questions with priority levels.
- **Sample Project Requests:** Provides sample requests for quick testing.
- **Copy Project Brief:** Allows users to copy the generated brief.
- **PDF Download:** Downloads the generated project brief as a PDF.
- **Clear and Reset:** Clears previous inputs and results.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask

### Other Libraries
- ReportLab
- Python-dotenv
- Requests

## System Architecture

1. User enters a project request.
2. Frontend sends the request to the Flask backend.
3. The analyzer processes the request using rule-based NLP techniques.
4. Requirements are classified into confirmed, unclear, and missing categories.
5. The backend returns structured results in JSON format.
6. The frontend displays the analysis and generates the project brief.
7. Users can copy or download the brief as a PDF.

## Project Structure

```text
BriefReady/
│
├── services/
│   └── analyzer.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
├── app.py
├── requirements.txt
├── README.md
└── .gitignore
```

## Installation and Execution

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd BriefReady
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

For Windows PowerShell:

```bash
venv\Scripts\Activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

### 7. Open in Browser

```text
http://127.0.0.1:5000
```

## Example Use Cases

- E-Commerce Website
- College Management System
- Food Delivery Application
- Business Website
- Library Management System

## Future Enhancements

- Integration of advanced AI language models.
- Improved requirement extraction and classification.
- User authentication and project history.
- Multilingual requirement analysis.
- Advanced project estimation and planning.

## Responsible AI

BriefReady is designed to highlight missing information rather than assume unspecified requirements. Users can review and edit the generated project brief before using it.

## Team Information

**Team Name:** Lady_Legends

**Team Leader:** Cherukuri Bhavana

**Team Members:**
- Kothapalli Pushpa Sarayu Phani Sri
- Merugu Ashritha

## Conclusion

BriefReady aims to make project requirement analysis easier, clearer, and more organized by converting client requests into structured project briefs.
