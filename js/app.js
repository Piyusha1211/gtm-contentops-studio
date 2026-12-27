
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

let assistantPromptHistory = [];
let assistantRequestId = 0;
let libraryPage = 1;
const libraryPageSize = 5;
let librarySort = { key: "title", direction: "asc" };

// Dashboard statistics

// Persistent browser storage
function saveAppData() {
    localStorage.setItem("gtm_assets", JSON.stringify(assets));
    localStorage.setItem("gtm_requests", JSON.stringify(requests));
}

function loadAppData() {
    try {
        const savedAssets = localStorage.getItem("gtm_assets");
        const savedRequests = localStorage.getItem("gtm_requests");

        if (savedAssets) {
            const parsedAssets = JSON.parse(savedAssets);
            if (Array.isArray(parsedAssets)) {
                assets = parsedAssets;
            }
        }

        if (savedRequests) {
            const parsedRequests = JSON.parse(savedRequests);
            if (Array.isArray(parsedRequests)) {
                requests = parsedRequests;
            }
        }
    } catch (error) {
        console.error("Unable to load saved application data:", error);
    }
}

// Load saved data when the application starts
loadAppData();

function updateDashboard() {
    const countStatus = status => assets.filter(asset => asset.status === status).length;
    const draftCount = countStatus("Draft");
    const reviewCount = countStatus("In Review");
    const publishedCount = countStatus("Published");
    const openRequests = requests.filter(request => request.status !== "Completed").length;
    const assetsWithGaps = assets.filter(asset =>
        !asset.title.trim() ||
        !asset.description.trim() ||
        !asset.image_alt.trim() ||
        !asset.url.trim()
    ).length;

    document.getElementById("draftAssets").textContent = draftCount;
    document.getElementById("reviewAssets").textContent = reviewCount;
    document.getElementById("pendingRequests").textContent = openRequests;
    document.getElementById("publishedAssets").textContent = publishedCount;
    document.getElementById("qaIssues").textContent = assetsWithGaps;
    document.getElementById("assetStatusTotal").textContent = assets.length;

    const statusSlices = [
        { label: "Published", value: publishedCount, color: "#21c66b" },
        { label: "Draft", value: draftCount, color: "#f4ae22" },
        { label: "In Review", value: reviewCount, color: "#e52b9b" }
    ];
    let sliceStart = 0;
    const gradientStops = statusSlices.map(slice => {
        const sliceEnd = assets.length
            ? sliceStart + (slice.value / assets.length) * 100
            : sliceStart;
        const stop = `${slice.color} ${sliceStart}% ${sliceEnd}%`;
        sliceStart = sliceEnd;
        return stop;
    });
    document.getElementById("assetStatusDonut").style.background =
        assets.length
            ? `conic-gradient(${gradientStops.join(", ")})`
            : "conic-gradient(#39404d 0 100%)";
    document.getElementById("assetStatusLegend").innerHTML =
        statusSlices.map((slice, index) => `
            <div class="status-legend-row">
                <span class="status-legend-dot status-legend-${index}"></span>
                <span>${slice.label}</span>
                <strong>${slice.value}</strong>
            </div>
        `).join("") + `
            <div class="status-legend-row status-legend-requests">
                <span class="status-legend-dot status-legend-requests-dot"></span>
                <span>Open requests</span>
                <strong>${openRequests}</strong>
            </div>
        `;

    const categoryNames = ["Marketing", "Research", "Campaign", "Webinar"];
    const categoryCounts = categoryNames.map(name => ({
        name,
        count: assets.filter(asset => asset.category === name).length
    }));
    const largestCategory = Math.max(1, ...categoryCounts.map(item => item.count));
    document.getElementById("categoryPerformance").innerHTML =
        categoryCounts.map((item, index) => `
            <div class="category-chart-row">
                <span>${item.name}</span>
                <div class="category-bar-track">
                    <i class="category-bar category-bar-${index}" style="width:${(item.count / largestCategory) * 100}%"></i>
                </div>
                <strong>${item.count}</strong>
            </div>
        `).join("");

    const metadataFields = [
        { label: "Title", key: "title" },
        { label: "Description", key: "description" },
        { label: "Image alt text", key: "image_alt" },
        { label: "Destination URL", key: "url" }
    ];
    document.getElementById("metadataCompletion").innerHTML =
        metadataFields.map((field, index) => {
            const completed = assets.filter(asset => asset[field.key].trim()).length;
            const percent = assets.length
                ? Math.round((completed / assets.length) * 100)
                : 0;
            return `
                <div class="metadata-field-row">
                    <span>${field.label}</span>
                    <div class="metadata-bar-track">
                        <i class="metadata-bar metadata-bar-${index}" style="width:${percent}%"></i>
                    </div>
                    <strong>${percent}%</strong>
                </div>
            `;
        }).join("");

    renderDashboardAssets();
}

function renderDashboardAssets() {
    const searchInput = document.getElementById("dashboardSearch");
    const categoryInput = document.getElementById("dashboardCategoryFilter");
    if (!searchInput || !categoryInput) return;

    const search = searchInput.value.trim().toLowerCase();
    const category = categoryInput.value;
    const filtered = assets.filter(a => {
        const searchableText = [
            a.id, a.title, a.category, a.status, a.owner
        ].join(" ").toLowerCase();
        return searchableText.includes(search) &&
            (!category || a.category === category);
    });

    document.getElementById("dashboardAssetTable").innerHTML = `
        <table class="dashboard-assets-table">
            <thead>
                <tr>
                    <th>Asset name</th>
                    <th>Category</th>
                    <th>Owner</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${filtered.map(a => `
                    <tr>
                        <td>
                            <span class="table-file-icon" aria-hidden="true">▧</span>
                            <strong>${escapeHTML(a.title)}</strong>
                        </td>
                        <td>${escapeHTML(a.category)}</td>
                        <td>${escapeHTML(a.owner)}</td>
                        <td><span class="status">${escapeHTML(a.status)}</span></td>
                        <td><button class="table-edit-button" onclick="editContent('${escapeHTML(a.id)}')">Edit</button></td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
        ${filtered.length === 0 ? `<p class="dashboard-empty-state">No matching assets found.</p>` : ""}
    `;
}

function openLibraryCategory(category) {
    document.getElementById("categoryFilter").value = category;
    document.getElementById("libraryStatusFilter").value = "";
    document.getElementById("searchInput").value = "";
    libraryPage = 1;
    showSection("library");
    renderLibrary();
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
    document.body.classList.toggle("assistant-only-mode", section === "ai");
    document.body.classList.toggle(
        "dark-workspace-mode",
        ["dashboard", "library", "requests", "publisher", "quality"].includes(section)
    );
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

    if (section === "ai") {
        renderAssistantContextOptions();
    }
}

document.querySelectorAll(".sidebar nav a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showSection(link.getAttribute("href").substring(1));
    });
});

// Content library
function renderLibrary() {
    const search = document.getElementById("searchInput").value.trim().toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const status = document.getElementById("libraryStatusFilter").value;

    const filtered = assets.filter(asset => {
        const searchableText = [
            asset.id, asset.title, asset.owner, asset.category,
            asset.description, asset.status
        ].join(" ").toLowerCase();
        return searchableText.includes(search) &&
            (!category || asset.category === category) &&
            (!status || asset.status === status);
    }).sort((left, right) => {
        const leftValue = librarySort.key === "completeness"
            ? getAssetCompleteness(left)
            : String(left[librarySort.key] || "").toLowerCase();
        const rightValue = librarySort.key === "completeness"
            ? getAssetCompleteness(right)
            : String(right[librarySort.key] || "").toLowerCase();
        const comparison = typeof leftValue === "number"
            ? leftValue - rightValue
            : leftValue.localeCompare(rightValue);
        return librarySort.direction === "asc" ? comparison : -comparison;
    });

    const pageCount = Math.max(1, Math.ceil(filtered.length / libraryPageSize));
    libraryPage = Math.min(libraryPage, pageCount);
    const start = (libraryPage - 1) * libraryPageSize;
    const pageAssets = filtered.slice(start, start + libraryPageSize);
    const sortIndicator = key => librarySort.key === key
        ? (librarySort.direction === "asc" ? "↑" : "↓")
        : "↕";

    document.getElementById("contentLibrary").innerHTML = `
        <table class="library-assets-table">
            <thead>
                <tr>
                    <th class="select-column">
                        <input type="checkbox" aria-label="Select all visible assets" onchange="toggleLibrarySelection(this)">
                    </th>
                    <th><button class="sort-header" onclick="sortLibraryBy('title')">Asset name <span>${sortIndicator("title")}</span></button></th>
                    <th><button class="sort-header" onclick="sortLibraryBy('owner')">Owner <span>${sortIndicator("owner")}</span></button></th>
                    <th><button class="sort-header" onclick="sortLibraryBy('category')">Category <span>${sortIndicator("category")}</span></button></th>
                    <th><button class="sort-header" onclick="sortLibraryBy('completeness')">Metadata <span>${sortIndicator("completeness")}</span></button></th>
                    <th><button class="sort-header" onclick="sortLibraryBy('status')">Status <span>${sortIndicator("status")}</span></button></th>
                    <th class="action-column">Action</th>
                </tr>
            </thead>
            <tbody>
                ${pageAssets.length ? pageAssets.map(asset => {
                    const completeness = getAssetCompleteness(asset);
                    const statusClass = {
                        "Draft": "draft",
                        "In Review": "review",
                        "Published": "published"
                    }[asset.status] || "other";
                    const sourceLink = isValidHttpURL(asset.url)
                        ? `<a class="library-icon-action" href="${escapeHTML(asset.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(asset.title)} source" title="Open source">↗</a>`
                        : `<button class="library-icon-action" disabled aria-label="No source URL available" title="No source URL">↗</button>`;
                    return `
                        <tr>
                            <td class="select-column"><input type="checkbox" class="library-row-select" aria-label="Select ${escapeHTML(asset.title)}"></td>
                            <td class="asset-name-cell">
                                <span class="library-file-icon" aria-hidden="true">▧</span>
                                <span><strong>${escapeHTML(asset.title)}</strong><small>${escapeHTML(asset.id)}</small></span>
                            </td>
                            <td>${escapeHTML(asset.owner)}</td>
                            <td>${escapeHTML(asset.category)}</td>
                            <td>
                                <div class="library-completeness">
                                    <span>${completeness}%</span>
                                    <span class="library-progress-track"><i style="width:${completeness}%"></i></span>
                                </div>
                            </td>
                            <td><span class="library-status status-${statusClass}">${escapeHTML(asset.status)}</span></td>
                            <td><div class="library-actions">
                                    ${sourceLink}
                                    <button class="library-icon-action" onclick="editContent('${escapeHTML(asset.id)}')" aria-label="Edit ${escapeHTML(asset.title)}" title="Edit">✎</button>
                                </div>
                            </td>
                        </tr>
                    `;
                }).join("") : `<tr><td class="library-empty-state" colspan="7">No matching assets found.</td></tr>`}
            </tbody>
        </table>
    `;

    const visibleStart = filtered.length ? start + 1 : 0;
    const visibleEnd = Math.min(start + libraryPageSize, filtered.length);
    document.getElementById("libraryPagination").innerHTML = `
        <span class="pagination-summary">Showing ${visibleStart}-${visibleEnd} of ${filtered.length} assets</span>
        <div class="pagination-controls">
            <button onclick="setLibraryPage(${libraryPage - 1})" ${libraryPage === 1 ? "disabled" : ""}>← <span>Previous</span></button>
            ${Array.from({ length: pageCount }, (_, index) => index + 1).map(page => `
                <button class="pagination-page ${page === libraryPage ? "is-current" : ""}"
                        onclick="setLibraryPage(${page})"
                        aria-label="Page ${page}"
                        ${page === libraryPage ? 'aria-current="page"' : ""}>${page}</button>
            `).join("")}
            <button onclick="setLibraryPage(${libraryPage + 1})" ${libraryPage === pageCount ? "disabled" : ""}><span>Next</span> →</button>
        </div>
    `;
}

function getAssetCompleteness(asset) {
    const fields = [asset.title, asset.description, asset.image_alt, asset.url];
    const completed = fields.filter(value => String(value || "").trim()).length;
    return Math.round((completed / fields.length) * 100);
}

function isValidHttpURL(value) {
    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

function setLibraryFilters() {
    libraryPage = 1;
    renderLibrary();
}

function sortLibraryBy(key) {
    if (librarySort.key === key) {
        librarySort.direction = librarySort.direction === "asc" ? "desc" : "asc";
    } else {
        librarySort = { key, direction: "asc" };
    }
    libraryPage = 1;
    renderLibrary();
}

function setLibraryPage(page) {
    libraryPage = page;
    renderLibrary();
}

function clearLibraryFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "";
    document.getElementById("libraryStatusFilter").value = "";
    setLibraryFilters();
}

function toggleLibrarySelection(masterCheckbox) {
    document.querySelectorAll(".library-row-select").forEach(checkbox => {
        checkbox.checked = masterCheckbox.checked;
    });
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

    saveAppData();

    renderLibrary();
    updateDashboard();
    alert("Content asset added successfully.");
}

function editContent(id) {
    const asset = assets.find(a => a.id === id);
    if (!asset) return;

    document.getElementById("assetEditId").value = asset.id;
    document.getElementById("assetEditTitle").value = asset.title;
    document.getElementById("assetEditDescription").value = asset.description;
    document.getElementById("assetEditImageAlt").value = asset.image_alt || "";
    document.getElementById("assetEditUrl").value = asset.url || "";
    document.getElementById("assetEditStatus").value = asset.status;
    document.getElementById("assetEditDialog").showModal();
}

function closeAssetEdit() {
    document.getElementById("assetEditDialog").close();
}

function saveAssetEdit(event) {
    event.preventDefault();

    const asset = assets.find(a =>
        a.id === document.getElementById("assetEditId").value
    );
    if (!asset) {
        alert("The selected asset could not be found.");
        closeAssetEdit();
        return;
    }

    const title = document.getElementById("assetEditTitle").value.trim();
    const description = document.getElementById("assetEditDescription").value.trim();
    const imageAlt = document.getElementById("assetEditImageAlt").value.trim();
    const url = document.getElementById("assetEditUrl").value.trim();
    const status = document.getElementById("assetEditStatus").value;

    if (!title) {
        alert("Title cannot be empty.");
        return;
    }

    if (url && !isValidHttpURL(url)) {
        alert("Please enter a valid HTTP or HTTPS destination URL.");
        return;
    }

    asset.title = title;
    asset.description = description;
    asset.image_alt = imageAlt;
    asset.url = url;
    asset.status = status;

    closeAssetEdit();
    saveAppData();
    renderLibrary();
    updateDashboard();
}

// Request management
function renderRequests() {
    const statusCounts = {
        Pending: requests.filter(request => request.status === "Pending").length,
        "In Progress": requests.filter(request => request.status === "In Progress").length,
        Completed: requests.filter(request => request.status === "Completed").length
    };
    const openCount = statusCounts.Pending + statusCounts["In Progress"];
    const priorityCounts = ["High", "Medium", "Low"].map(priority => ({
        priority,
        count: requests.filter(request => request.priority === priority).length
    }));
    const largestPriorityCount = Math.max(1, ...priorityCounts.map(item => item.count));
    const statusSlices = [
        { label: "Pending", value: statusCounts.Pending, color: "#f2ad19", className: "pending" },
        { label: "In Progress", value: statusCounts["In Progress"], color: "#438dff", className: "progress" },
        { label: "Completed", value: statusCounts.Completed, color: "#35bd68", className: "completed" }
    ];
    let sliceStart = 0;
    const gradientStops = statusSlices.map(slice => {
        const sliceEnd = requests.length
            ? sliceStart + (slice.value / requests.length) * 100
            : sliceStart;
        const stop = `${slice.color} ${sliceStart}% ${sliceEnd}%`;
        sliceStart = sliceEnd;
        return stop;
    });

    document.getElementById("requestOpenCount").textContent = openCount;
    document.getElementById("requestPendingCount").textContent = statusCounts.Pending;
    document.getElementById("requestProgressCount").textContent = statusCounts["In Progress"];
    document.getElementById("requestCompletedCount").textContent = statusCounts.Completed;
    document.getElementById("requestStatusTotal").textContent = requests.length;
    const statusDonut = document.getElementById("requestStatusDonut");
    statusDonut.style.background = requests.length
        ? `conic-gradient(${gradientStops.join(", ")})`
        : "conic-gradient(#39404d 0 100%)";
    statusDonut.setAttribute(
        "aria-label",
        `Request status: ${statusCounts.Pending} pending, ${statusCounts["In Progress"]} in progress, ${statusCounts.Completed} completed`
    );
    document.getElementById("requestStatusLegend").innerHTML =
        statusSlices.map(slice => `
            <div class="status-legend-row">
                <span class="status-legend-dot request-legend-${slice.className}"></span>
                <span>${slice.label}</span>
                <strong>${slice.value}</strong>
            </div>
        `).join("");
    document.getElementById("requestPriorityChart").innerHTML =
        priorityCounts.map(item => `
            <div class="request-priority-row priority-${item.priority.toLowerCase()}">
                <span>${item.priority}</span>
                <div class="request-priority-track">
                    <i style="width:${(item.count / largestPriorityCount) * 100}%"></i>
                </div>
                <strong>${item.count}</strong>
            </div>
        `).join("");

    const statusClasses = {
        Pending: "pending",
        "In Progress": "progress",
        Completed: "completed"
    };
    const priorityClasses = {
        High: "high",
        Medium: "medium",
        Low: "low"
    };
    document.getElementById("requestList").innerHTML = `
        <div class="request-table-wrap">
            <table class="request-table">
                <thead>
                    <tr>
                        <th>Request</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${requests.length
                        ? requests.map((request, index) => `
                            <tr>
                                <td><strong>${escapeHTML(request.title)}</strong></td>
                                <td><span class="request-priority-badge ${priorityClasses[request.priority] || "other"}">${escapeHTML(request.priority)}</span></td>
                                <td><span class="request-status-badge ${statusClasses[request.status] || "other"}">${escapeHTML(request.status)}</span></td>
                                <td><button class="request-update-button" onclick="updateRequest(${index})">Update</button></td>
                            </tr>
                        `).join("")
                        : `<tr><td class="request-empty-state" colspan="4">No content requests yet. Create a request to start a delivery workflow.</td></tr>`
                    }
                </tbody>
            </table>
        </div>
    `;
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

    saveAppData();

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

    saveAppData();

    renderRequests();
    updateDashboard();
}

// Publishing preview
function previewPage() {
    const eyebrow = document.getElementById("pageEyebrow").value.trim();
    const title = document.getElementById("pageTitle").value.trim();
    const description = document.getElementById("pageDescription").value.trim();
    const image = document.getElementById("pageImage").value.trim();
    const imageAlt = document.getElementById("pageImageAlt").value.trim();
    const cta = document.getElementById("pageCTA").value.trim();
    const ctaUrl = document.getElementById("pageCTAUrl").value.trim();

    const promoTitle = document.getElementById("promoTitle").value.trim();
    const promoDescription = document.getElementById("promoDescription").value.trim();
    const promoCTA = document.getElementById("promoCTA").value.trim();
    const promoCTAUrl = document.getElementById("promoCTAUrl").value.trim();

    const featureSectionTitle =
        document.getElementById("featureSectionTitle").value.trim();
    const featureCards = [1, 2, 3].map(number => ({
        title: document.getElementById(`featureTitle${number}`).value.trim(),
        description: document.getElementById(`featureDesc${number}`).value.trim()
    }));

    const isValidWebURL = value => {
        try {
            return ["http:", "https:"].includes(new URL(value).protocol);
        } catch {
            return false;
        }
    };

    if (!title || !description || !cta) {
        alert("Please complete the page heading, description and CTA text.");
        return;
    }

    if (image && !isValidWebURL(image)) {
        alert("Please enter a valid hero image URL.");
        return;
    }

    if (image && !imageAlt) {
        alert("Please provide alternative text for the hero image.");
        return;
    }

    if (ctaUrl && !isValidWebURL(ctaUrl)) {
        alert("Please enter a valid main CTA destination URL.");
        return;
    }

    if (promoTitle && !promoDescription) {
        alert("Please provide a description for the promotional banner.");
        return;
    }

    if (promoCTAUrl && !isValidWebURL(promoCTAUrl)) {
        alert("Please enter a valid promotional CTA URL.");
        return;
    }

    if (promoCTA && !promoTitle) {
        alert("Please enter a promotional banner heading.");
        return;
    }

    const incompleteCard = featureCards.some(card =>
        (card.title && !card.description) ||
        (!card.title && card.description)
    );

    if (incompleteCard) {
        alert("Each feature card must have both a heading and description.");
        return;
    }

    const imagePreview = image
        ? `<img class="landing-hero-image" src="${escapeHTML(image)}" alt="${escapeHTML(imageAlt)}">`
        : "";
    const mainCTAHTML = ctaUrl
        ? `<a class="preview-cta landing-hero-cta" href="${escapeHTML(ctaUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(cta)}</a>`
        : `<button class="landing-hero-cta" type="button" disabled>${escapeHTML(cta)}</button>`;
    const navCTAHTML = ctaUrl
        ? `<a class="landing-nav-contact" href="${escapeHTML(ctaUrl)}" target="_blank" rel="noopener noreferrer">Contact Us</a>`
        : `<span class="landing-nav-contact" aria-disabled="true">Contact Us</span>`;
    const promoCTAHTML = promoCTA
        ? (promoCTAUrl
            ? `<a class="preview-cta" href="${escapeHTML(promoCTAUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(promoCTA)}</a>`
            : `<button type="button" disabled>${escapeHTML(promoCTA)}</button>`)
        : "";
    const promoHTML = promoTitle
        ? `<section class="promo-component" id="preview-promo">
                <h2>${escapeHTML(promoTitle)}</h2>
                <p>${escapeHTML(promoDescription)}</p>
                ${promoCTAHTML}
           </section>`
        : "";
    const activeCards = featureCards.filter(card =>
        card.title && card.description
    );
    const featureHTML = activeCards.length
        ? `<section class="feature-component" id="preview-capabilities">
                <h2>${escapeHTML(featureSectionTitle || "Our Capabilities")}</h2>
                <div class="feature-grid">
                    ${activeCards.map(card => `
                        <article class="feature-card">
                            <h3>${escapeHTML(card.title)}</h3>
                            <p>${escapeHTML(card.description)}</p>
                        </article>
                    `).join("")}
                </div>
           </section>`
        : "";

    document.getElementById("pagePreview").innerHTML = `
        <div class="landing-page">
            <header class="landing-nav">
                <a class="landing-brand" href="#preview-hero">
                    <span class="landing-brand-mark" aria-hidden="true"></span>
                    <span>ContentOps</span>
                </a>
                <nav class="landing-nav-links" aria-label="Page preview navigation">
                    <a href="#preview-hero">Services</a>
                    <a href="#preview-capabilities">Capabilities</a>
                    <a href="#preview-promo">Insights</a>
                    <a href="#preview-hero">Company</a>
                </nav>
                <div class="landing-nav-actions">
                    <span class="landing-nav-highlight">Explore</span>
                    ${navCTAHTML}
                </div>
            </header>
            <main class="landing-hero" id="preview-hero">
                <p class="eyebrow landing-eyebrow">${escapeHTML(eyebrow)}</p>
                <h1>${escapeHTML(title)}</h1>
                <p class="landing-description">${escapeHTML(description)}</p>
                ${imagePreview}
                <div class="landing-hero-actions">${mainCTAHTML}</div>
            </main>
            ${promoHTML}
            ${featureHTML}
        </div>
    `;
}

function setPreviewMode(mode) {
    const preview = document.getElementById("pagePreview");

    if (mode === "mobile") {
        preview.style.maxWidth = "390px";
        preview.style.margin = "20px auto";
        preview.style.minHeight = "600px";
    } else {
        preview.style.maxWidth = "100%";
        preview.style.margin = "20px 0";
        preview.style.minHeight = "auto";
    }
}

function updatePublisherSummary() {
    const promoTitle = document.getElementById("promoTitle").value.trim();
    const featureCards = [1, 2, 3].filter(number =>
        document.getElementById(`featureTitle${number}`).value.trim() &&
        document.getElementById(`featureDesc${number}`).value.trim()
    );
    const hasFeatures = featureCards.length > 0;
    const hasCoreContent = Boolean(
        document.getElementById("pageTitle").value.trim() &&
        document.getElementById("pageDescription").value.trim() &&
        document.getElementById("pageCTA").value.trim()
    );

    document.getElementById("publisherSections").textContent =
        1 + Number(Boolean(promoTitle)) + Number(hasFeatures);
    document.getElementById("publisherCards").textContent = featureCards.length;
    document.getElementById("publisherCoreStatus").textContent =
        hasCoreContent ? "Ready" : "Needs input";
    document.getElementById("publisherImageStatus").textContent =
        document.getElementById("pageImage").value.trim() ? "Added" : "Optional";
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
    const readyCount = results.filter(item => item.issues.length === 0).length;
    const attentionCount = results.length - readyCount;

    document.getElementById("qaAssetsChecked").textContent = results.length;
    document.getElementById("qaReadyCount").textContent = readyCount;
    document.getElementById("qaIssueCount").textContent = issueCount;
    document.getElementById("qaAttentionCount").textContent = attentionCount;

    document.getElementById("qaResults").innerHTML = `
        <div class="ops-panel-heading qa-results-heading">
            <div>
                <h3>Quality Assessment Results</h3>
                <p>${results.length} assets reviewed · ${issueCount} total issues identified</p>
            </div>
            <span class="ops-panel-kicker">${attentionCount ? "ACTION REQUIRED" : "ALL CLEAR"}</span>
        </div>
        <div class="qa-result-list">
            ${results.map(item => `
                <article class="qa-result-row">
                    <div class="qa-result-asset">
                        <span class="qa-file-icon" aria-hidden="true">▤</span>
                        <strong>${escapeHTML(item.title)}</strong>
                    </div>
                    <div class="qa-result-details">
                        ${item.issues.length
                            ? `<span class="qa-result-status needs-attention">${item.issues.length} ${item.issues.length === 1 ? "issue" : "issues"}</span>
                               <p class="error">${item.issues.map(escapeHTML).join(" · ")}</p>`
                            : `<span class="qa-result-status ready">Ready</span>
                               <p class="success">All required fields passed.</p>`
                        }
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

async function generateSuggestion() {
    const input = document.getElementById("aiInput").value.trim();
    const task = document.getElementById("aiTask").value;

    if (!input) {
        alert("Please enter some content first.");
        return;
    }

    const contextAsset = assets.find(
        asset => asset.id === document.getElementById("aiContextAsset").value
    );
    const context = contextAsset
        ? [contextAsset.title, contextAsset.description].filter(Boolean).join("\n")
        : "";
    const outputElement = document.getElementById("aiOutput");
    const sendButton = document.querySelector("#ai .assistant-send-button");
    const requestId = ++assistantRequestId;

    outputElement.hidden = false;
    outputElement.classList.remove("assistant-output-error");
    outputElement.setAttribute("aria-busy", "true");
    outputElement.innerHTML = "<p>Generating a response...</p>";
    sendButton.disabled = true;
    sendButton.setAttribute("aria-busy", "true");

    try {
        const response = await fetch("/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ task, input, context })
        });

        let result;
        try {
            result = await response.json();
        } catch (error) {
            throw new Error("The server returned an invalid response.");
        }

        if (!response.ok) {
            throw new Error(
                result && typeof result.error === "string"
                    ? result.error
                    : `Generation failed with HTTP ${response.status}.`
            );
        }
        if (!result || typeof result.text !== "string" || !result.text.trim()) {
            throw new Error("The AI service returned no generated content.");
        }

        if (requestId !== assistantRequestId) return;

        const output = result.text.trim();
        renderAssistantResult(output);
        assistantPromptHistory.unshift({ input, output, task });
        assistantPromptHistory = assistantPromptHistory.slice(0, 10);
    } catch (error) {
        if (requestId !== assistantRequestId) return;

        const message = error instanceof TypeError
            ? "Unable to reach the local ContentOps server. Start it with npm start and try again."
            : (error.message || "Generation failed. Please try again.");
        outputElement.classList.add("assistant-output-error");
        outputElement.innerHTML = `<p role="alert">${escapeHTML(message)}</p>`;
    } finally {
        if (requestId === assistantRequestId) {
            sendButton.disabled = false;
            sendButton.removeAttribute("aria-busy");
            outputElement.removeAttribute("aria-busy");
        }
    }
}

function renderAssistantResult(text) {
    const outputElement = document.getElementById("aiOutput");
    outputElement.classList.remove("assistant-output-error");
    outputElement.innerHTML = `
        <strong>Suggested content</strong>
        <textarea id="assistantResult" aria-label="Editable generated content">${escapeHTML(text)}</textarea>
        <div class="assistant-result-actions">
            <button type="button" class="assistant-copy-button" onclick="copyAssistantResult()">Copy</button>
            <span id="assistantCopyStatus" role="status"></span>
        </div>
    `;
    outputElement.hidden = false;
}

async function copyAssistantResult() {
    const result = document.getElementById("assistantResult");
    const status = document.getElementById("assistantCopyStatus");
    if (!result || !status) return;

    try {
        await navigator.clipboard.writeText(result.value);
        status.textContent = "Copied.";
    } catch (error) {
        console.error("Unable to copy generated content:", error);
        status.textContent = "Copy failed. Select the text and copy it manually.";
    }
}

function renderAssistantContextOptions() {
    const contextSelect = document.getElementById("aiContextAsset");
    if (!contextSelect) return;

    const selectedAsset = contextSelect.value;
    contextSelect.innerHTML = `
        <option value="">Company Content Agent</option>
        ${assets.map(asset => `
            <option value="${escapeHTML(asset.id)}">${escapeHTML(asset.title)}</option>
        `).join("")}
    `;
    if (assets.some(asset => asset.id === selectedAsset)) {
        contextSelect.value = selectedAsset;
    }
}

function selectAssistantPrompt(task, button) {
    assistantRequestId += 1;
    const sendButton = document.querySelector("#ai .assistant-send-button");
    sendButton.disabled = false;
    sendButton.removeAttribute("aria-busy");
    document.getElementById("aiOutput").removeAttribute("aria-busy");
    document.getElementById("aiTask").value = task;
    document.querySelectorAll(".prompt-card").forEach(card => {
        card.classList.toggle("is-selected", card === button);
        card.setAttribute("aria-pressed", card === button ? "true" : "false");
    });

    const placeholders = {
        professional: "Paste the content you want rewritten in a professional tone...",
        headline: "Paste your content to create a headline...",
        seo: "Paste your content to create an SEO description...",
        alt: "Describe the image you need alt text for..."
    };
    document.getElementById("aiInput").placeholder = placeholders[task];
    document.getElementById("aiInput").focus();
    document.getElementById("aiOutput").hidden = true;
}

function toggleAssistantPrompts() {
    const grid = document.getElementById("assistantPromptGrid");
    const button = document.getElementById("togglePromptsButton");
    const expanded = grid.classList.toggle("is-expanded");
    button.textContent = expanded ? "See less" : "See all";
    button.setAttribute("aria-expanded", expanded ? "true" : "false");
}

function resetAssistant() {
    assistantRequestId += 1;
    const sendButton = document.querySelector("#ai .assistant-send-button");
    sendButton.disabled = false;
    sendButton.removeAttribute("aria-busy");
    document.getElementById("aiInput").value = "";
    document.getElementById("aiInput").placeholder =
        "Enter content or choose a prompt suggestion to get started...";
    document.getElementById("aiTask").value = "professional";
    document.getElementById("aiContextAsset").value = "";
    document.getElementById("aiOutput").hidden = true;
    document.getElementById("aiOutput").innerHTML = "";
    document.getElementById("aiOutput").classList.remove("assistant-output-error");
    document.getElementById("aiOutput").removeAttribute("aria-busy");
    document.getElementById("assistantHistory").hidden = true;
    document.querySelectorAll(".prompt-card").forEach(card => {
        card.classList.remove("is-selected");
        card.setAttribute("aria-pressed", "false");
    });
    if (document.getElementById("assistantPromptGrid").classList.contains("is-expanded")) {
        toggleAssistantPrompts();
    }
}

function insertAssistantContext() {
    const assetId = document.getElementById("aiContextAsset").value;
    const asset = assets.find(item => item.id === assetId);
    if (!asset) {
        alert("Choose a content asset from the context menu first.");
        return;
    }

    const context = [asset.title, asset.description].filter(Boolean).join("\n");
    const input = document.getElementById("aiInput");
    input.value = input.value
        ? input.value + "\n\n" + context
        : context;
    input.focus();
}

function toggleAssistantHistory() {
    const historyPanel = document.getElementById("assistantHistory");
    const showHistory = historyPanel.hidden;
    historyPanel.hidden = !showHistory;
    if (!showHistory) return;

    historyPanel.innerHTML = assistantPromptHistory.length
        ? `<p class="assistant-history-title">Recent prompts in this session</p>
            ${assistantPromptHistory.map((item, index) => `
                <button class="assistant-history-item" onclick="restoreAssistantPrompt(${index})">
                    <strong>${escapeHTML(item.input)}</strong>
                    <span>${escapeHTML(item.output)}</span>
                </button>
            `).join("")}`
        : `<p class="assistant-history-empty">No prompts yet in this session.</p>`;
}

function restoreAssistantPrompt(index) {
    const item = assistantPromptHistory[index];
    if (!item) return;

    assistantRequestId += 1;
    const sendButton = document.querySelector("#ai .assistant-send-button");
    sendButton.disabled = false;
    sendButton.removeAttribute("aria-busy");
    document.getElementById("aiTask").value = item.task;
    document.getElementById("aiInput").value = item.input;
    renderAssistantResult(item.output);
    document.getElementById("assistantHistory").hidden = true;
}

// Initialize
updateDashboard();
renderLibrary();
renderRequests();
document.querySelectorAll("#publisher input, #publisher textarea").forEach(field => {
    field.addEventListener("input", updatePublisherSummary);
});
updatePublisherSummary();
showSection("dashboard");