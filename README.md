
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
![GTM ContentOps Dashboard](screenshots/Dashboard.png)

### 2. Content Library
![Content Library](screenshots/Content-Library.png)

### 3. Content Requests
![Content Requests](screenshots/Content-Requests.png)

### 4. Web Publisher – Desktop Preview
![Web Publisher Desktop](screenshots/Web-Publisher-Desktop.png)

### 5. Web Publisher – Mobile Preview
![Web Publisher Mobile](screenshots/Web-Publisher-Mobile.png)

### 6. Quality Assurance
![Quality Assurance](screenshots/Quality-Assurance.png)

---

## Project Overview

GTM ContentOps Studio is a web-based content operations workspace that helps organize marketing assets, manage content requests, monitor publishing workflows and perform content quality checks.

## Project Evolution: Before and After

| Before | Current version |
| --- | --- |
| Static HTML, CSS and JavaScript portfolio prototype with browser-local asset data. | Preserves the dashboard, content library, requests, publisher and quality workflows, with refined management and preview experiences. |
| The GenAI demonstration used a fixed local text template and did not call an AI model. | OpenAI generation is an optional server-side feature for professional rewrites, headlines, SEO descriptions and image alt text. |
| Content quality checks included the interface and a Python CSV validator. | Keeps the interactive QA workflow and Python validator, with tests for both the local backend and validator. |
| No server-side API boundary existed. | A built-in Node.js server handles optional generation, validates requests, limits request size/frequency, and keeps API credentials out of browser code. |

The app's core workflows run locally without an OpenAI key or API billing. With
no key configured, the server does not call OpenAI; only submitting a GenAI
request requires the optional provider configuration.

## Key Features

- Content Operations Dashboard
- Centralized Content Library
- Content Request Management
- Web Publishing Workspace
- Quality Assurance and Validation
- GenAI Assistant with optional OpenAI generation

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Node.js
- Optional OpenAI Responses API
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
- Optional OpenAI Responses API generation for content optimization.

## Technology Stack

- Frontend: HTML5, CSS3, JavaScript
- Backend: Node.js built-in HTTP server
- Optional AI: OpenAI Responses API
- Data Processing: Python, Pandas
- Data Format: CSV
- Testing: Node.js built-in test runner and Pytest
- Version Control: Git and GitHub

The Node.js app has no third-party runtime packages. OpenAI usage is not
required to run the local workspace.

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
├── server.js
├── package.json
├── .env.example
├── README.md
└── requirements.txt
```

## Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Piyusha1211/gtm-contentops-studio.git
cd gtm-contentops-studio
```

### 2. Install Python dependencies for the validator

```bash
python -m pip install -r requirements.txt
```

### 3. Run locally without API billing

Use Node.js 18 or newer. No `.env` file or API key is needed for the app's
dashboard, content workflows or local tests.

```powershell
npm start
```

Open <http://127.0.0.1:3000>. Without an API key, the server does not send
requests to OpenAI; submitting a GenAI task displays setup guidance. Asset
changes are stored in browser `localStorage` and are scoped to the current
origin.

### 4. Enable optional OpenAI generation

Only do this if you want live AI generation, which may incur API charges.
Copy the placeholder template to `.env` and put the key in `.env` only; never
put a real key in `.env.example`, browser code or a public repository.

```powershell
Copy-Item .env.example .env
notepad .env
```

Set these values in `.env`:

```env
OPENAI_API_KEY=your_real_api_key
OPENAI_MODEL=gpt-6.2-sol
PORT=3000
HOST=127.0.0.1
```

Then start or restart the app with `npm start`. The server binds to localhost
by default and keeps the key out of the browser. Only submitted assistant
content and optional asset context are sent to OpenAI; do not submit
confidential content. Opening `index.html` directly or using the static GitHub
Pages demo does not provide the backend. Do not expose the unauthenticated
local server to the public internet.

### 5. Run the automated tests

```bash
npm test
python -m pytest tests -v
```

The Node tests mock provider responses and do not consume API credits.

### 6. Run the Python validator

```bash
python python/content_validator.py
```

The validator reads the sample CSV and generates:

`data/content_quality_report.csv`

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

The assistant sends the selected task as server-side instructions and the
textbox content as source material. Optional selected-asset context is sent
separately. Professional rewrite, headline, SEO description, and image alt
text each have a task-specific instruction. Generated content can be edited
and copied in the interface.

## Current Limitations

- Asset changes use browser localStorage and are scoped to the current origin; `file://` and `localhost` have separate data.
- No database integration.
- No live CMS publishing integration.
- Live AI generation is optional and requires an OpenAI API key; provider usage may incur charges.
- The local server has no user authentication and should not be exposed publicly.
- URL validation checks format, not actual website availability.

## Future Enhancements

- Database integration.
- User authentication and role-based access.
- Content approval workflows.
- CMS and marketing platform integrations.
- Persistent content request tracking.

## Author

Piyusha Mahesh Satam

M.Sc. Data Science and Big Data Analytics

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
![GTM ContentOps Dashboard](screenshots/Dashboard.png)

### 2. Content Library
![Content Library](screenshots/Content-Library.png)

### 3. Quality Assurance
![Quality Assurance](screenshots/Quality-Assurance.png)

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
