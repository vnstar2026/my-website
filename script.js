
const events = [
  {
    time: "09:30:00",
    event: "Client Disconnected",
    description: "iPad disconnected from MD STUDENT",
    severity: "green",
    userEntry: true
  },
  {
    time: "09:48:00",
    event: "Client Connected",
    description: "iPad connected to MD STUDENT",
    severity: "green",
    userEntry: true
  },
  {
    time: "10:44:00",
    event: "Client Disconnected",
    description: "iPad disconnected from MD STUDENT",
    severity: "green",
    userEntry: true
  },
  {
    time: "11:02:00",
    event: "Client Connected",
    description: "iPad connected to MD STUDENT",
    severity: "green",
    userEntry: true
  }
];

// Add 46 illustrative sample events to reach 50 rows.
// These are not actual controller records.
const sampleEvents = [
  ["Client Connected", "Client joined wireless network", "green"],
  ["Client Disconnected", "Client left wireless network", "green"],
  ["Client Roamed", "Client roamed to another access point", "green"],
  ["Client Connected", "Wireless association completed", "green"],
  ["Client Disconnected", "Wireless session ended", "green"],
  ["Client Roamed", "Client changed access point", "green"],
  ["Client Connected", "Client obtained network connection", "green"],
  ["Client Disconnected", "Client connection terminated", "green"],
  ["Client Connected", "Client reconnected to wireless network", "green"],
  ["Client Roamed", "Wireless roaming event detected", "green"],
  ["Client Connected", "Client association successful", "green"],
  ["Client Disconnected", "Client disconnected from access point", "green"],
  ["Client Roamed", "Client moved between access points", "green"],
  ["Client Connected", "Wireless client connection established", "green"],
  ["Client Disconnected", "Wireless client session closed", "green"],
  ["Client Connected", "Client joined the network", "green"],
  ["Client Roamed", "Client roaming activity", "green"],
  ["Client Disconnected", "Client connection ended", "green"],
  ["Client Connected", "Client connection restored", "green"],
  ["Client Connected", "Wireless authentication completed", "green"],
  ["Client Disconnected", "Client session disconnected", "green"],
  ["Client Roamed", "Access point transition completed", "green"],
  ["Client Connected", "Client successfully associated", "green"],
  ["Client Disconnected", "Wireless connection lost", "green"],
  ["Client Connected", "Client joined MD STUDENT", "green"],
  ["Client Roamed", "Client roaming transition", "green"],
  ["Client Disconnected", "Client left the access point", "green"],
  ["Client Connected", "Client connection established", "green"],
  ["Client Connected", "Wireless client detected", "green"],
  ["Client Disconnected", "Client session ended", "green"],
  ["Client Roamed", "Client switched wireless access point", "green"],
  ["Client Connected", "Client wireless session started", "green"],
  ["Client Disconnected", "Client disconnected normally", "green"],
  ["Client Connected", "Client rejoined network", "green"],
  ["Client Roamed", "Wireless roaming completed", "green"],
  ["Client Disconnected", "Client left wireless network", "green"],
  ["Client Connected", "Client association established", "green"],
  ["Client Roamed", "Client access point changed", "green"],
  ["Client Connected", "Wireless connection successful", "green"],
  ["Client Disconnected", "Client connection closed", "green"],
  ["Client Connected", "Client network access restored", "green"],
  ["Client Roamed", "Client roaming event", "green"],
  ["Client Disconnected", "Wireless session terminated", "green"],
  ["Client Connected", "Client connected successfully", "green"],
  ["Client Roamed", "Client transitioned to another access point", "green"],
  ["Client Disconnected", "Client disconnected from network", "green"]
];

const sampleTimes = [
  "08:02:14", "08:15:32", "08:27:09", "08:41:56",
  "08:53:21", "09:05:43", "09:12:18", "09:19:47",
  "09:24:06", "09:36:29", "09:42:51", "09:55:14",
  "10:03:37", "10:11:05", "10:18:42", "10:25:19",
  "10:31:54", "10:38:11", "10:51:28", "10:57:46",
  "11:08:13", "11:14:39", "11:21:02", "11:29:48",
  "11:36:17", "11:43:55", "11:51:20", "12:04:33",
  "12:12:08", "12:19:41", "12:27:16", "12:35:52",
  "12:42:09", "12:50:37", "13:03:14", "13:11:46",
  "13:19:22", "13:27:59", "13:35:08", "13:42:31",
  "13:50:17", "14:02:44", "14:11:26", "14:19:53",
  "14:28:05", "14:36:42"
];

sampleEvents.forEach((item, index) => {
  events.push({
    time: sampleTimes[index],
    event: item[0],
    description: item[1],
    severity: item[2],
    userEntry: false
  });
});

// Sort by time
events.sort((a, b) => a.time.localeCompare(b.time));

const rows = document.getElementById("rows");
const search = document.getElementById("search");
const eventSearch = document.getElementById("eventSearch");
const count = document.getElementById("count");

function severityBars(level) {
  const colors = {
    green: "#39bd78",
    yellow: "#e3cb37",
    orange: "#ed9a24",
    red: "#e76570"
  };

  return `
    <span class="bars">
      <i style="background:${colors[level]}"></i>
      <i></i><i></i><i></i>
    </span>
  `;
}

function renderEvents() {
  const query = (
    (search?.value || "") + " " +
    (eventSearch?.value || "")
  ).toLowerCase().trim();

  const filtered = events.filter(item => {
    const text = [
      item.event,
      item.description,
      item.time
    ].join(" ").toLowerCase();

    return text.includes(query);
  });

  rows.innerHTML = filtered.map(item => `
    <tr>
      <td>Client Devices</td>

      <td>
        ${item.event}
        <span class="manual ${item.userEntry ? "user" : "sample"}">
          ${item.userEntry ? "USER-ENTERED" : "SAMPLE"}
        </span>
      </td>

      <td>${item.description}</td>

      <td>${severityBars(item.severity)}</td>

      <td>Dec 14, 2026 ${item.time}</td>
    </tr>
  `).join("");

  count.textContent =
    `1–${filtered.length} of ${filtered.length} Logs`;

  document.getElementById("generalCount").textContent =
    filtered.length;

  document.getElementById("clientCount").textContent =
    filtered.length;
}

// Search
search?.addEventListener("input", renderEvents);
eventSearch?.addEventListener("input", renderEvents);

// Refresh
document.getElementById("refresh")?.addEventListener("click", () => {
  renderEvents();
});

// Clear filters
document.getElementById("clear")?.addEventListener("click", event => {
  event.preventDefault();

  if (search) search.value = "";
  if (eventSearch) eventSearch.value = "";

  renderEvents();
});

// Date range visual selection
document.querySelectorAll(".range button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".range button")
      .forEach(item => item.classList.remove("chosen"));

    button.classList.add("chosen");
  });
});

// Initial render
renderEvents();
