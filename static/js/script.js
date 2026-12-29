
// ============================================
// BRIEFREADY - SMART PROJECT BRIEF GENERATOR
// ============================================

const requestInput = document.getElementById("projectRequest");
const charCount = document.getElementById("charCount");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const statusMessage = document.getElementById("statusMessage");

const resultsSection = document.getElementById("resultsSection");

const confirmedResults = document.getElementById("confirmedResults");
const unclearResults = document.getElementById("unclearResults");
const missingResults = document.getElementById("missingResults");

const projectBrief = document.getElementById("projectBrief");
const deliverablesChecklist = document.getElementById("deliverablesChecklist");
const clientQuestions = document.getElementById("clientQuestions");

const copyBriefBtn = document.getElementById("copyBriefBtn");
const copyStatus = document.getElementById("copyStatus");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");


// ============================================
// CHARACTER COUNTER
// ============================================

// ============================================
// SAMPLE PROJECT REQUESTS
// ============================================

const sampleButtons = document.querySelectorAll(".sample-btn");

const sampleRequests = {

    ecommerce:
        "I need an e-commerce website where users can register, log in, browse products, search for products, add products to a shopping cart, and make online payments. Admin should manage products and view customer orders.",

    college:
        "I need a college management system where students can register, log in, view attendance, check academic results, and access course information. Admin should manage student records, faculty details, and academic reports.",

    food:
        "I need a food delivery application where customers can register, log in, browse restaurants, view food menus, add items to a cart, place orders, and make online payments. Customers should receive order notifications."
};

sampleButtons.forEach(button => {

    button.addEventListener("click", function () {

        const sampleType = button.dataset.sample;

        requestInput.value = sampleRequests[sampleType] || "";

        // Update character counter
        charCount.textContent =
            `${requestInput.value.length} / 10000 characters`;

        // Hide previous results
        resultsSection.hidden = true;

        // Clear previous messages
        statusMessage.textContent = "";
        copyStatus.textContent = "";

        // Focus on request box
        requestInput.focus();

    });

});


requestInput.addEventListener("input", function () {
    charCount.textContent =
        `${requestInput.value.length} / 10000 characters`;
});


// ============================================
// CLEAR / RESET FUNCTIONALITY
// ============================================

clearBtn.addEventListener("click", function () {

    // Clear project request
    requestInput.value = "";

    // Reset character counter
    charCount.textContent = "0 / 10000 characters";

    // Clear all analysis results
    confirmedResults.replaceChildren();
    unclearResults.replaceChildren();
    missingResults.replaceChildren();

    // Clear generated project brief
    projectBrief.value = "";

    // Clear deliverables checklist
    deliverablesChecklist.replaceChildren();

    // Clear client questions
    clientQuestions.replaceChildren();

    // Hide previous results
    resultsSection.hidden = true;

    // Clear status messages
    statusMessage.textContent = "";
    copyStatus.textContent = "";

    // Reset button labels and states
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze Request →";

    downloadPdfBtn.disabled = false;
    downloadPdfBtn.textContent = "Download PDF";

    // Focus on input
    requestInput.focus();

});


// ============================================
// EMPTY MESSAGE
// ============================================

function showEmptyMessage(container, message) {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    container.replaceChildren(paragraph);
}


// ============================================
// DISPLAY CONFIRMED REQUIREMENTS
// ============================================

function displayConfirmed(items) {

    confirmedResults.replaceChildren();

    if (!items.length) {
        showEmptyMessage(
            confirmedResults,
            "No confirmed requirements identified."
        );
        return;
    }

    items.forEach(item => {

        const card = document.createElement("div");
        card.className = "result-item";

        const heading = document.createElement("h4");
        heading.textContent = item.requirement;

        const evidence = document.createElement("p");
        evidence.textContent = `Evidence: "${item.evidence}"`;

        card.append(heading, evidence);
        confirmedResults.appendChild(card);
    });
}


// ============================================
// DISPLAY UNCLEAR REQUIREMENTS
// ============================================

function displayUnclear(items) {

    unclearResults.replaceChildren();

    if (!items.length) {
        showEmptyMessage(
            unclearResults,
            "No unclear requirements identified."
        );
        return;
    }

    items.forEach(item => {

        const card = document.createElement("div");
        card.className = "result-item";

        const heading = document.createElement("h4");
        heading.textContent = item.requirement;

        const evidence = document.createElement("p");
        evidence.textContent =
            `Original phrase: "${item.evidence}"`;

        card.append(heading, evidence);
        unclearResults.appendChild(card);
    });
}


// ============================================
// DISPLAY MISSING REQUIREMENTS
// ============================================

function displayMissing(items) {

    missingResults.replaceChildren();

    if (!items.length) {
        showEmptyMessage(
            missingResults,
            "No missing requirements identified by current checks."
        );
        return;
    }

    items.forEach(item => {

        const card = document.createElement("div");
        card.className = "result-item";

        const heading = document.createElement("h4");
        heading.textContent = item.requirement;

        const question = document.createElement("p");
        question.textContent = item.question;

        card.append(heading, question);
        missingResults.appendChild(card);
    });
}


// ============================================
// GENERATE PROFESSIONAL PROJECT BRIEF
// ============================================

function generateProjectBrief(request, analysis) {

    let brief = "";

    brief += "========================================\n";
    brief += "       BRIEFREADY - PROJECT BRIEF\n";
    brief += "========================================\n\n";

    // Project overview
    brief += "1. PROJECT OVERVIEW\n";
    brief += "----------------------------------------\n";
    brief += "Original Client Request:\n";
    brief += request + "\n\n";

    // Project type
    brief += "2. PROJECT TYPE\n";
    brief += "----------------------------------------\n";

    const projectTypes = analysis.confirmed.filter(item =>
        item.requirement === "Project type"
    );

    if (projectTypes.length) {
        projectTypes.forEach(item => {
            brief += `- ${item.evidence}\n`;
        });
    } else {
        brief += "- To be confirmed with the client.\n";
    }

    // Confirmed requirements
    brief += "\n3. CONFIRMED FUNCTIONAL REQUIREMENTS\n";
    brief += "----------------------------------------\n";

    if (analysis.confirmed.length) {

        analysis.confirmed.forEach(item => {
            brief += `- ${item.requirement}\n`;
            brief += `  Evidence: "${item.evidence}"\n`;
        });

    } else {
        brief += "- No confirmed requirements identified.\n";
    }

    // Unclear requirements
    brief += "\n4. UNCLEAR REQUIREMENTS\n";
    brief += "----------------------------------------\n";

    if (analysis.unclear.length) {

        analysis.unclear.forEach(item => {
            brief += `- ${item.requirement}\n`;
            brief += `  Evidence: "${item.evidence}"\n`;
        });

    } else {
        brief += "- None identified by current checks.\n";
    }

    // Missing information
    brief += "\n5. MISSING INFORMATION\n";
    brief += "----------------------------------------\n";

    if (analysis.missing.length) {

        analysis.missing.forEach(item => {
            brief += `- ${item.requirement}\n`;
        });

    } else {
        brief += "- No missing information identified by current checks.\n";
    }

    // Client questions
    brief += "\n6. CLIENT CLARIFICATION QUESTIONS\n";
    brief += "----------------------------------------\n";

    if (analysis.questions && analysis.questions.length) {

        analysis.questions.forEach((item, index) => {
            brief += `${index + 1}. ${item.question}\n`;
            brief += `   Priority: ${item.priority}\n`;
        });

    } else {
        brief += "- No additional questions generated.\n";
    }

    // Important note
    brief += "\n7. IMPORTANT NOTE\n";
    brief += "----------------------------------------\n";
    brief += "Only explicitly stated requirements are treated as confirmed.\n";
    brief += "Unclear and missing details must be discussed with the client.\n";
    brief += "The project brief should be reviewed and approved before development.\n";

    brief += "\n========================================\n";
    brief += "Generated using BriefReady\n";

    return brief;
}


// ============================================
// DELIVERABLES CHECKLIST
// ============================================

function displayDeliverables(analysis) {

    deliverablesChecklist.replaceChildren();

    const deliverables = analysis.confirmed || [];

    if (!deliverables.length) {

        showEmptyMessage(
            deliverablesChecklist,
            "No confirmed deliverables yet. Clarify requirements with the client."
        );

        return;
    }

    deliverables.forEach(item => {

        const label = document.createElement("label");
        label.className = "checklist-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const text = document.createElement("span");
        text.textContent = item.requirement;

        label.append(checkbox, text);
        deliverablesChecklist.appendChild(label);
    });
}


// ============================================
// DISPLAY PRIORITY-BASED QUESTIONS
// ============================================

function displayQuestions(items) {

    clientQuestions.replaceChildren();

    if (!items.length) {

        showEmptyMessage(
            clientQuestions,
            "No additional questions generated by current checks."
        );

        return;
    }

    items.forEach(item => {

        const card = document.createElement("div");
        card.className = "question-item";

        const priority = document.createElement("span");

        const priorityLevel =
            ["high", "medium", "low"].includes(
                String(item.priority).toLowerCase()
            )
                ? String(item.priority).toLowerCase()
                : "medium";

        priority.className = `priority ${priorityLevel}`;
        priority.textContent = `${priorityLevel.toUpperCase()} Priority`;

        const question = document.createElement("p");
        question.textContent = item.question;

        card.append(priority, question);
        clientQuestions.appendChild(card);
    });
}


// ============================================
// ANALYZE PROJECT REQUEST
// ============================================

analyzeBtn.addEventListener("click", async function () {

    const request = requestInput.value.trim();

    if (!request) {

        statusMessage.textContent =
            "Please enter your project request first.";

        resultsSection.hidden = true;
        return;
    }

    if (request.length < 20) {

        statusMessage.textContent =
            "Please provide more details about your project.";

        resultsSection.hidden = true;
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";

    statusMessage.textContent =
        "Analyzing your project request...";

    resultsSection.hidden = true;

    try {

        const response = await fetch("/analyze", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                request: request
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Unable to analyze the request."
            );
        }

        if (
            data.status !== "success" ||
            !data.analysis
        ) {
            throw new Error(
                "Invalid analysis response from server."
            );
        }

        const analysis = data.analysis;

        displayConfirmed(analysis.confirmed || []);
        displayUnclear(analysis.unclear || []);
        displayMissing(analysis.missing || []);

        projectBrief.value =
            generateProjectBrief(request, analysis);

        displayDeliverables(analysis);
        displayQuestions(analysis.questions || []);

        resultsSection.hidden = false;

        statusMessage.textContent =
            "Project analysis completed successfully!";

        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {

        statusMessage.textContent =
            error.message || "Something went wrong.";

        console.error(
            "BriefReady analysis error:",
            error
        );

    } finally {

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Request →";
    }
});


// ============================================
// COPY PROJECT BRIEF
// ============================================

copyBriefBtn.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(
            projectBrief.value
        );

        copyStatus.textContent =
            "Project brief copied successfully!";

    } catch (error) {

        projectBrief.select();

        const copied = document.execCommand("copy");

        copyStatus.textContent = copied
            ? "Project brief copied successfully!"
            : "Unable to copy. Please copy manually.";
    }
});


// ============================================
// DOWNLOAD PROJECT BRIEF AS PDF
// ============================================

downloadPdfBtn.addEventListener("click", async function () {

    const brief = projectBrief.value.trim();

    if (!brief) {
        copyStatus.textContent =
            "Please generate a project brief first.";
        return;
    }

    downloadPdfBtn.disabled = true;
    downloadPdfBtn.textContent = "Generating PDF...";

    try {

        const response = await fetch("/download-pdf", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                brief: brief
            })

        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(
                errorData.error || "PDF generation failed."
            );
        }

        const pdfBlob = await response.blob();

        const pdfUrl = URL.createObjectURL(pdfBlob);

        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = "BriefReady_Project_Brief.pdf";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(pdfUrl);

        copyStatus.textContent =
            "PDF downloaded successfully!";

    } catch (error) {

        copyStatus.textContent = error.message;

        console.error("PDF download error:", error);

    } finally {

        downloadPdfBtn.disabled = false;
        downloadPdfBtn.textContent = "Download PDF";

    }

});
