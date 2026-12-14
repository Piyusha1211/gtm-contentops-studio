
# GTM ContentOps Studio

### Content Operations & GTM Management Platform

A modern enterprise-style Content Operations platform designed to manage, organize, validate and publish Go-To-Market (GTM) content.

<p align="center">

  <a href="https://piyusha1211.github.io/gtm-contentops-studio/">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Website-4263EB?style=for-the-badge" />
  </a>

  <a href="https://github.com/Piyusha1211/gtm-contentops-studio">
    <img src="https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github" />
  </a>

</p>

## Live Demo

**Explore the application:**  
https://piyusha1211.github.io/gtm-contentops-studio/

## Application Screenshots

### 1. Dashboard
![GTM ContentOps Dashboard](screenshots/dashboard.png)

### 2. Content Library
![Content Library](screenshots/content-library.png)

### 3. Quality Assurance
![Quality Assurance](screenshots/quality-assurance.png)

---

## Project Overview

GTM ContentOps Studio is a web-based content operations workspace that helps organize marketing assets, manage content requests, monitor publishing workflows and perform content quality checks.

## Key Features

- Content Operations Dashboard
- Centralized Content Library
- Content Request Management
- Web Publishing Workspace
- Quality Assurance and Validation
- GenAI Assistant Interface

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Python
- Pandas
- Pytest

## Repository

https://github.com/Piyusha1211/gtm-contentops-studio

# GTM ContentOps Studio
### AI-Assisted Content Management, Publishing & Quality Assurance Platform

GTM ContentOps Studio is a portfolio MVP that simulates enterprise go-to-market (GTM) content delivery workflows.

The platform helps demonstrate how marketing and content operations teams can organize digital assets, track content requests, preview web content, and identify metadata quality issues before publication.

## Business Problem

Enterprise content teams manage multiple digital assets across campaigns, websites and marketing channels.

Incomplete descriptions, missing image alt text, invalid URLs and untracked content requests can affect publishing readiness and operational efficiency.

This project demonstrates a lightweight approach to organizing content workflows and performing quality checks.

## Key Features

- Content dashboard with dynamic KPI statistics.
- Searchable and filterable content library.
- Content creation and editing.
- Content request and priority tracking.
- Web publishing preview.
- Content metadata quality assurance.
- Python and Pandas CSV validation.
- Automated testing using Pytest.
- Reusable GenAI prompt templates for content optimization.

## Technology Stack

- Frontend: HTML5, CSS3, JavaScript
- Data Processing: Python, Pandas
- Data Format: CSV
- Testing: Pytest
- Version Control: Git and GitHub

## Project Structure

```text
gtm-contentops-studio/
├── css/
├── data/
├── js/
├── prompts/
├── python/
├── screenshots/
├── tests/
├── index.html
├── README.md
└── requirements.txt
```

## Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/gtm-contentops-studio.git
cd gtm-contentops-studio
```

### 2. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 3. Run the frontend

Open `index.html` in a browser or use the VS Code Live Server extension.

### 4. Run the Python validator

```bash
python python/content_validator.py
```

The validator reads the sample CSV and generates:

`data/content_quality_report.csv`

### 5. Run automated tests

```bash
python -m pytest tests -v
```

## Quality Assurance

The Python validator checks:

- Missing content descriptions.
- Missing image alternative text.
- Missing URLs.
- Invalid URL formats.
- Duplicate content IDs.

The automated tests verify missing metadata detection and valid content handling.

## GenAI Prompt Templates

The project includes reusable prompts for:

- Marketing content optimization.
- SEO metadata generation.
- Image alt text generation.
- Brand consistency review.
- Content migration review.

The current browser-based suggestion feature is a local demonstration, not a live GenAI API integration.

## Current Limitations

- Browser changes are not persisted after refreshing.
- No database integration.
- No live CMS publishing integration.
- No external GenAI API integration.
- URL validation checks format, not actual website availability.

## Future Enhancements

- Database integration.
- User authentication and role-based access.
- Live GenAI API integration.
- Content approval workflows.
- CMS and marketing platform integrations.
- Persistent content request tracking.

## Author

Piyusha Mahesh Satam

M.Sc. Data Science and Big Data Analytics
