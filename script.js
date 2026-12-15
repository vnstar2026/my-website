
const events = [
  {
    category: "Wi-Fi",
    event: "Disconnected",
    description: "Demo event — illustrative connectivity interruption (user-provided interval: 09:30–09:48).",
    severity: "Warning",
    datetime: "2026-12-14 09:30:00",
    source: "DEMO"
  },
  {
    category: "Wi-Fi",
    event: "Connected",
    description: "Demo event — illustrative reconnection (user-provided interval: 09:30–09:48).",
    severity: "Info",
    datetime: "2026-12-14 09:48:00",
    source: "DEMO"
  },
  {
    category: "Wi-Fi",
    event: "Disconnected",
    description: "Demo event — illustrative connectivity interruption (user-provided interval: 10:44–11:02).",
    severity: "Warning",
    datetime: "2026-12-14 10:44:00",
    source: "DEMO"
  },
  {
    category: "Wi-Fi",
    event: "Connected",
    description: "Demo event — illustrative reconnection (user-provided interval: 10:44–11:02).",
    severity: "Info",
    datetime: "2026-12-14 11:02:00",
    source: "DEMO"
  }
];

let allEvents = [...events];

const tableBody = document.getElementById("eventTableBody");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const eventFilter = document.getElementById("eventFilter");
const dateFilter = document.getElementById("dateFilter");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderEvents() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const eventType = eventFilter.value;
  const selectedDate = dateFilter.value;

  const filtered = allEvents.filter(item => {
    const searchable = [
      item.category,
      item.event,
      item.description,
      item.severity,
      item.datetime,
      item.source
    ].join(" ").toLowerCase();

    return (
      searchable.includes(search) &&
      (category === "all" || item.category === category) &&
      (eventType === "all" || item.event === eventType) &&
      (!selectedDate || item.datetime.startsWith(selectedDate))
    );
  });

  tableBody.innerHTML = filtered.map(item => `
    <tr>
      <td>${escapeHTML(item.category)}</td>
      <td>
        <span class="event-badge ${item.event === "Connected" ? "connected" : "disconnected"}">
          ${escapeHTML(item.event)}
        </span>
      </td>
      <td>${escapeHTML(item.description)}</td>
      <td>${escapeHTML(item.severity)}</td>
      <td class="timestamp">${escapeHTML(item.datetime)}</td>
      <td>${escapeHTML(item.source)}</td>
    </tr>
  `).join("");

  document.getElementById("resultCount").textContent =
    `Showing ${filtered.length} of ${allEvents.length} events`;

  updateStats();
}

function updateStats() {
  document.getElementById("totalEvents").textContent =
    allEvents.length;

  document.getElementById("connectedEvents").textContent =
    allEvents.filter(item => item.event === "Connected").length;

  document.getElementById("disconnectedEvents").textContent =
    allEvents.filter(item => item.event === "Disconnected").length;
}

// Search and filters
searchInput.addEventListener("input", renderEvents);
categoryFilter.addEventListener("change", renderEvents);
eventFilter.addEventListener("change", renderEvents);
dateFilter.addEventListener("change", renderEvents);

// Reset filters
document.getElementById("resetFilters").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  eventFilter.value = "all";
  dateFilter.value = "";
  renderEvents();
});

// CSV parser
function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char === '"' && quoted && text[i + 1] === '"') {
      value += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(value);
      if (row.some(cell => cell.trim() !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some(cell => cell.trim() !== "")) rows.push(row);

  if (rows.length < 2) return [];

  const headers = rows[0].map(h => h.trim().toLowerCase());

  return rows.slice(1).map(row => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });

    return normalizeEvent(record);
  });
}

// Normalize imported CSV/JSON field names
function normalizeEvent(record) {
  const get = (...names) => {
    for (const name of names) {
      if (record[name] !== undefined && record[name] !== "") {
        return record[name];
      }
    }
    return "";
  };

  return {
    category: String(get("category", "type", "event category") || "Network"),
    event: String(get("event", "action", "status") || "Unknown"),
    description: String(get("description", "details", "message") || "Imported record"),
    severity: String(get("severity", "level") || "Info"),
    datetime: String(get("datetime", "date/time", "timestamp", "time") || "Unknown"),
    source: String(get("source", "origin") || "IMPORTED")
  };
}

// Import CSV or JSON
document.getElementById("fileInput").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const text = await file.text();
    let imported = [];

    if (file.name.toLowerCase().endsWith(".json")) {
      const data = JSON.parse(text);
      const records = Array.isArray(data) ? data : (data.events || data.data || []);
      imported = records.map(normalizeEvent);
    } else {
      imported = parseCSV(text);
    }

    if (!imported.length) {
      alert("No event records were found. Please check the file format.");
      return;
    }

    allEvents = imported.map(item => ({
      ...item,
      source: item.source === "IMPORTED" ? "IMPORTED" : item.source
    }));

    renderEvents();
    alert(`Successfully imported ${imported.length} records.`);
  } catch (error) {
    alert("Unable to import file. Please check its format.");
    console.error(error);
  }

  event.target.value = "";
});

// Export currently visible events as CSV
document.getElementById("exportButton").addEventListener("click", () => {
  const headers = [
    "Category",
    "Event",
    "Description",
    "Severity",
    "Date/Time",
    "Source"
  ];

  const visibleRows = [...tableBody.querySelectorAll("tr")].map(row =>
    [...row.querySelectorAll("td")].map(cell => cell.innerText)
  );

  const csvCell = value =>
    `"${String(value).replace(/"/g, '""')}"`;

  const csv = [
    headers.map(csvCell).join(","),
    ...visibleRows.map(row => row.map(csvCell).join(","))
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "network-event-log.csv";
  link.click();

  URL.revokeObjectURL(url);
});

// Clock
function updateClock() {
  document.getElementById("currentClock").textContent =
    new Date().toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);

// Initial display
renderEvents();
