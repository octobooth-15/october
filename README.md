# October admin dashboard prototype

October is a fictional endpoint security product. This repository contains **only an interactive admin dashboard prototype**, built with dependency-free HTML, CSS, and JavaScript. It uses no build step, packages, or CDN libraries.

## Run locally

Open `index.html` directly in a modern browser. Alternatively, from this directory run `python3 -m http.server 8000` and visit `http://localhost:8000`.

The prototype includes an overview with time-range-filtered alert activity, endpoint inventory and details, an alert queue and details, policy controls, a malware sandbox dummy page, and workspace settings. Search, filters, navigation, and response actions operate on fictional in-memory data. Actions are explicitly simulated; changes reset when the page is refreshed or closed.

The **Malware sandbox** tab lets you pick any endpoint and file path (or a suggested file), "pull" it, and watch a simulated retrieval → detonation → report flow with a verdict, threat score, behaviors, network indicators, and MITRE ATT&CK techniques. Offline endpoints fail retrieval. Each completed submission has a 6-character hex report ID (for example `#sandbox/c4d201`) in the queue that opens a full analysis page: score, verdict, detections, entropy, file hashes, analysis timeline, process tree, behaviors, network connections and DNS, file system and registry changes, MITRE ATT&CK techniques, YARA matches, notable strings, IOCs, and simulated quarantine/block/hunt actions. No file is copied from any device and nothing is executed; all results are fictional.

Clicking any endpoint opens a Grafana-style **device dashboard** (`#endpoints/EP-002`, for example). It shows a health score; stat panels with sparklines for CPU usage, clock speed, temperature, memory, and storage; time-series panels with thresholds and last/max/mean legends; storage volume gauges; and a searchable, level-filterable log table. A 1h/6h/24h/48h range selector and a Live/Paused toggle (simulated 5-second updates) are included. Offline endpoints show their last-reported data. All telemetry and logs are generated from a seeded pseudo-random source and are fictional.

**Add endpoint** on the Endpoints page opens a three-step enrollment drawer: enter a unique device name, user, OS, and group; copy the generated one-time token and OS-specific install command; then simulate the agent check-in. The new endpoint appears in the inventory, sandbox, and activity feed, and its dashboard starts collecting baseline telemetry. The installer, token, and check-in are fictional; nothing is downloaded or contacted.

There is no desktop client, detection engine, authentication, backend API, real monitoring, notification delivery, or device command functionality. The interface does not connect to real endpoints or security services.

## License

Licensing is pending. No license or reuse rights have been granted.
