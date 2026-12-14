
let assets = [
    {
        id: "GTM001",
        title: "Digital Transformation Guide",
        category: "Marketing",
        description: "Explore strategies for enterprise digital transformation",
        owner: "Marketing Team",
        status: "Published",
        image_alt: "Digital transformation illustration",
        url: "https://example.com/guide"
    },
    {
        id: "GTM002",
        title: "2026 Market Insights",
        category: "Research",
        description: "Industry trends and market opportunities",
        owner: "Research Team",
        status: "Published",
        image_alt: "",
        url: "https://example.com/insights"
    },
    {
        id: "GTM003",
        title: "Cloud Innovation Webinar",
        category: "Webinar",
        description: "Discover cloud technologies and business innovation",
        owner: "Events Team",
        status: "Draft",
        image_alt: "Cloud webinar banner",
        url: ""
    },
    {
        id: "GTM004",
        title: "Customer Growth Campaign",
        category: "Campaign",
        description: "Strategies to improve customer engagement and growth",
        owner: "Marketing Team",
        status: "In Review",
        image_alt: "Customer growth campaign image",
        url: "https://example.com/growth"
    },
    {
        id: "GTM005",
        title: "AI Business Solutions",
        category: "Marketing",
        description: "",
        owner: "Digital Team",
        status: "Draft",
        image_alt: "",
        url: "https://example.com/ai"
    },
    {
        id: "GTM006",
        title: "Global Technology Outlook",
        category: "Research",
        description: "Technology trends and business insights",
        owner: "Research Team",
        status: "Published",
        image_alt: "Global technology outlook graphic",
        url: "https://example.com/outlook"
    }
];

let requests = [
    {
        title: "Update market insights description",
        priority: "High",
        status: "Pending"
    },
    {
        title: "Review webinar publishing content",
        priority: "Medium",
        status: "In Progress"
    },
    {
        title: "Update campaign metadata",
        priority: "Low",
        status: "Completed"
    }
];

// Dashboard statistics
function updateDashboard() {
    document.getElementById("totalAssets").textContent = assets.length;

    document.getElementById("pendingRequests").textContent =
        requests.filter(r => r.status !== "Completed").length;

    document.getElementById("publishedAssets").textContent =
        assets.filter(a => a.status === "Published").length;

    document.getElementById("qaIssues").textContent =
        assets.filter(a =>
            !a.title.trim() ||
            !a.description.trim() ||
            !a.image_alt.trim() ||
            !a.url.trim()
        ).length;

    document.getElementById("recentAssets").innerHTML =
        assets.slice(0, 4).map(a =>
            `<p style="padding:10px;border-bottom:1px solid #eee">
                <strong>${escapeHTML(a.title)}</strong>
                <span class="status">${escapeHTML(a.status)}</span>
            </p>`
        ).join("");
}

// Prevent HTML injection when rendering user-entered content
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Navigation
function showSection(section) {
    document.getElementById("dashboard").style.display =
        section === "dashboard" ? "block" : "none";

    document.querySelectorAll(".workspace-section").forEach(s => {
        s.style.display = s.id === section ? "block" : "none";
    });

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + section
        );
    });
}

document.querySelectorAll(".sidebar nav a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showSection(link.getAttribute("href").substring(1));
    });
});

// Content library
function renderLibrary() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const filtered = assets.filter(a =>
        a.title.toLowerCase().includes(search) &&
        (!category || a.category === category)
    );

    document.getElementById("contentLibrary").innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${filtered.map(a => `
                    <tr>
                        <td>${escapeHTML(a.id)}</td>
                        <td>${escapeHTML(a.title)}</td>
                        <td>${escapeHTML(a.category)}</td>
                        <td><span class="status">${escapeHTML(a.status)}</span></td>
                        <td>
                            <button onclick="editContent('${a.id}')">Edit</button>
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
        ${filtered.length === 0 ? "<p>No matching assets found.</p>" : ""}
    `;
}

function addContent() {
    const title = prompt("Enter content title:");
    if (!title || !title.trim()) return;

    assets.push({
        id: "GTM" + String(Date.now()).slice(-6),
        title: title.trim(),
        category: "Marketing",
        description: "",
        owner: "Content Team",
        status: "Draft",
        image_alt: "",
        url: ""
    });

    renderLibrary();
    updateDashboard();
    alert("Content asset added successfully.");
}

function editContent(id) {
    const asset = assets.find(a => a.id === id);
    if (!asset) return;

    const title = prompt("Update title:", asset.title);
    if (title === null) return;
    if (!title.trim()) {
        alert("Title cannot be empty.");
        return;
    }

    const description = prompt("Update description:", asset.description);
    if (description === null) return;

    const status = prompt(
        "Enter status: Draft, In Review or Published",
        asset.status
    );

    if (status === null) return;

    if (!["Draft", "In Review", "Published"].includes(status)) {
        alert("Invalid status.");
        return;
    }

    asset.title = title.trim();
    asset.description = description.trim();
    asset.status = status;

    renderLibrary();
    updateDashboard();
}

// Request management
function renderRequests() {
    document.getElementById("requestList").innerHTML =
        requests.map((r, index) => `
            <div class="request-item">
                <div>
                    <strong>${escapeHTML(r.title)}</strong>
                    <p class="muted">
                        Priority: ${escapeHTML(r.priority)}
                        · ${escapeHTML(r.status)}
                    </p>
                </div>
                <button onclick="updateRequest(${index})">
                    Update
                </button>
            </div>
        `).join("");
}

function addRequest() {
    const title = prompt("What content needs updating?");
    if (!title || !title.trim()) return;

    const priority = prompt("Priority: Low, Medium or High", "Medium");

    if (priority === null) return;

    if (!["Low", "Medium", "High"].includes(priority)) {
        alert("Invalid priority.");
        return;
    }

    requests.push({
        title: title.trim(),
        priority,
        status: "Pending"
    });

    renderRequests();
    updateDashboard();
}

function updateRequest(index) {
    const status = prompt(
        "New status: Pending, In Progress or Completed",
        requests[index].status
    );

    if (status === null) return;

    if (!["Pending", "In Progress", "Completed"].includes(status)) {
        alert("Invalid status.");
        return;
    }

    requests[index].status = status;

    renderRequests();
    updateDashboard();
}

// Publishing preview
function previewPage() {
    const title = document.getElementById("pageTitle").value;
    const description = document.getElementById("pageDescription").value;
    const cta = document.getElementById("pageCTA").value;

    document.getElementById("pagePreview").innerHTML = `
        <p class="eyebrow">PUBLISHING PREVIEW</p>
        <h2>${escapeHTML(title)}</h2>
        <p>${escapeHTML(description)}</p>
        <button>${escapeHTML(cta)}</button>
    `;
}

// Content QA
function runQA() {
    let results = [];

    assets.forEach(a => {
        let issues = [];

        if (!a.title.trim()) issues.push("Missing title");
        if (!a.description.trim()) issues.push("Missing description");
        if (!a.image_alt.trim()) issues.push("Missing image alt text");

        if (!a.url.trim()) {
            issues.push("Missing URL");
        } else {
            try {
                const parsed = new URL(a.url);
                if (!["http:", "https:"].includes(parsed.protocol)) {
                    issues.push("Invalid URL protocol");
                }
            } catch {
                issues.push("Invalid URL format");
            }
        }

        results.push({ title: a.title, issues });
    });

    const issueCount = results.reduce(
        (total, item) => total + item.issues.length, 0
    );

    document.getElementById("qaResults").innerHTML = `
        <h3>Quality Assessment Results</h3>
        <p><strong>${issueCount}</strong> total issues identified.</p>
        ${results.map(item => `
            <div style="padding:12px;border-bottom:1px solid #eee">
                <strong>${escapeHTML(item.title)}</strong>
                ${item.issues.length
                    ? `<p class="error">${item.issues.map(escapeHTML).join(", ")}</p>`
                    : `<p class="success">All required fields passed.</p>`
                }
            </div>
        `).join("")}
    `;
}

// Local demonstration suggestion engine.
// This is NOT a live GenAI integration.
function generateSuggestion() {
    const input = document.getElementById("aiInput").value.trim();
    const task = document.getElementById("aiTask").value;

    if (!input) {
        alert("Please enter some content first.");
        return;
    }

    let output = "";

    if (task === "professional") {
        output = "Discover how " + input.charAt(0).toLowerCase() +
            input.slice(1).replace(/[.!?]+$/, "") +
            " can support business growth and strategic decision-making.";
    }

    if (task === "headline") {
        output = "Driving Business Value Through Innovation";
    }

    if (task === "seo") {
        output = input.substring(0, 150);
    }

    if (task === "alt") {
        output = "Illustration representing " + input.substring(0, 100);
    }

    document.getElementById("aiOutput").innerHTML =
        "<strong>Suggested content:</strong><p>" +
        escapeHTML(output) + "</p>";
}

// Initialize
updateDashboard();
renderLibrary();
renderRequests();
showSection("dashboard");