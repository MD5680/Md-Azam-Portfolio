
// ============================================
// PORTFOLIO 2.0 — PROJECT SHOWCASE
// ============================================

const projects = [

    // 01 — DATA ENGINEERING

    {
        number: "01",
        category: "DATA ENGINEERING",
        title: "E-Commerce Data Engineering Pipeline",

        description:
            "Built a Python and Snowflake pipeline to clean, transform, validate, and analyze e-commerce data.",

        technologies: [
            "Python",
            "SQL",
            "Pandas",
            "Snowflake",
            "Git",
            "GitHub"
        ],

        highlights: [
            "Processed 99K+ orders and 112K+ order items.",
            "Designed RAW, STAGING, and ANALYTICS layers.",
            "Created analytical tables and data quality checks."
        ],

        github: "",
        demo: "",
        status: "Completed"
    },


    // 02 — DATABASE ARCHITECTURE

    {
        number: "02",
        category: "DATABASE ARCHITECTURE",
        title: "Student–LSA Matching Database",

        description:
            "Designed a normalized PostgreSQL database for student–LSA matching, session management, and payout reporting.",

        technologies: [
            "PostgreSQL",
            "SQL",
            "ERD",
            "Database Design",
            "Data Modeling"
        ],

        highlights: [
            "Designed relational database tables and ERD.",
            "Implemented primary keys, foreign keys, and constraints.",
            "Developed SQL queries for reporting and data management."
        ],

        github:
            "https://github.com/MD5680/Student-LSA-Matching-Database.git",

        demo: "",
        status: "Completed"
    },


    // 03 — AI MCQ GENERATOR

    {
        number: "03",
        category: "ARTIFICIAL INTELLIGENCE",
        title: "AI MCQ Generator",

        description:
            "Developed an AI-powered application that generates multiple-choice questions and answers from learning content.",

        technologies: [
            "AI",
            "n8n",
            "LLM",
            "Prompt Engineering",
            "Automation"
        ],

        highlights: [
            "Automated MCQ generation using AI workflows.",
            "Generated questions with multiple answer options.",
            "Designed an interactive learning experience."
        ],

        github: "",
        demo: "https://md5680.github.io/mcqs-generator/",
        status: "Completed"
    },


    // 04 — AI INVOICE VERIFICATION

    {
        number: "04",
        category: "GENERATIVE AI",
        title: "AI Invoice Verification System",

        description:
            "Built an AI-powered application to extract and analyze invoice information from uploaded PDF documents.",

        technologies: [
            "Python",
            "Gemini API",
            "Streamlit",
            "Tesseract OCR",
            "PyMuPDF"
        ],

        highlights: [
            "Extracted invoice text using PDF processing and OCR.",
            "Used Gemini API for structured invoice data extraction.",
            "Processed invoice details using Python."
        ],

        github:
            "https://github.com/MD5680/ai-invoice-verification-system.git",

        demo: "",
        status: "Completed"
    },


    // 05 — AI CHATBOT

    {
        number: "05",
        category: "ARTIFICIAL INTELLIGENCE",
        title: "AI Chatbot — Pipeline Rescue Lab",

        description:
            "Developed an AI chatbot as part of a project focused on helping users with pipeline-related information and assistance.",

        technologies: [
            "AI",
            "LLM",
            "Prompt Engineering",
            "JavaScript",
            "GitHub Pages"
        ],

        highlights: [
            "Integrated an AI chatbot into a web application.",
            "Designed a user-friendly chatbot interface.",
            "Published the application using GitHub Pages."
        ],

        github:
            "https://github.com/MD5680/pipeline-rescue-lab.git",

        demo:
            "https://md5680.github.io/pipeline-rescue-lab/",

        status: "Completed"
    }

];


// ============================================
// RENDER PROJECT CARDS
// ============================================

const projectsContainer =
    document.getElementById("projects-container");


if (projectsContainer) {

    projectsContainer.innerHTML = "";

    projects.forEach((project) => {

        const projectCard =
            document.createElement("article");

        projectCard.className = "project-card";


        // TECHNOLOGIES

        const technologiesHTML =
            project.technologies
                .map((tech) => `<span>${tech}</span>`)
                .join("");


        // PROJECT HIGHLIGHTS

        const highlightsHTML =
            project.highlights
                .map((item) => `<li>${item}</li>`)
                .join("");


        // GITHUB LINK

        const githubHTML = project.github
            ? `
                <a
                    href="${project.github}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-action primary-action">

                    GitHub Repository ↗

                </a>
            `
            : "";


        // LIVE DEMO LINK

        const demoHTML = project.demo
            ? `
                <a
                    href="${project.demo}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-action secondary-action">

                    Live Demo ↗

                </a>
            `
            : "";


        // PROJECT CARD CONTENT

        projectCard.innerHTML = `

            <div class="project-content">

                <div class="project-topline">

                    <span class="project-number">
                        ${project.number}
                    </span>

                    <span class="project-category">
                        ${project.category}
                    </span>

                    <span class="project-status">
                        ${project.status}
                    </span>

                </div>


                <h3>
                    ${project.title}
                </h3>


                <p class="project-description">
                    ${project.description}
                </p>


                <div class="project-highlights">

                    <h4>Key Contributions</h4>

                    <ul>
                        ${highlightsHTML}
                    </ul>

                </div>


                <div class="project-technologies">

                    ${technologiesHTML}

                </div>


                <div class="project-links">

                    ${githubHTML}
                    ${demoHTML}

                    ${
                        !project.github && !project.demo
                            ? `<span class="project-link-disabled">
                                Repository link will be added soon
                               </span>`
                            : ""
                    }

                </div>

            </div>

        `;


        projectsContainer.appendChild(projectCard);

    });

}
