# Public Waste Collection Monitoring System (PWCMS)

A modern, responsive, beginner-friendly civic-tech web application built for college community projects. It connects citizens with local municipal sanitation authorities to report, monitor, and resolve uncollected public garbage.

![CleanCityMonitor Project Demo](https://img.shields.io/badge/Status-Fully%20Functional-15803d?style=for-the-badge)
![Built With](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-2563eb?style=for-the-badge)
![Mapping](https://img.shields.io/badge/Maps-OpenStreetMap%20(Leaflet)-16a34a?style=for-the-badge)
![Analytics](https://img.shields.io/badge/Charts-Chart.js-f59e0b?style=for-the-badge)

---

## 🌟 Key Features

### 1. Citizen Portal
- **One-Click Waste Reporting:** Citizens report overflowing dustbins, plastic dumps, construction rubble, or illegal waste sites.
- **Photo Upload & Instant Preview:** Take or upload photos of waste with instant preview.
- **GPS Location Detection:** Geolocation captures exact coordinates (`latitude`, `longitude`) with interactive pin adjustment on OpenStreetMap.
- **Manual Street Input:** Fallback to manual street or area selection if GPS is disabled.
- **Unique Complaint Tracking:** Every report automatically generates a complaint ID (e.g., `PWC-2026-1001`).
- **4-Stage Visual Status Timeline:** Real-time visual progress tracker:
  - `Submitted` ➔ `Pending` ➔ `In Progress` ➔ `Resolved`.
- **My Complaints Archive:** View and filter past complaints by status (`Submitted`, `Pending`, `In Progress`, `Resolved`).

### 2. Municipal Authority Console
- **Centralized Dispatch Table:** Filterable by status, waste category, or search keywords.
- **Status Updates & Resolution Notes:** Officers can transition complaints from *Pending* to *In Progress* to *Resolved* and attach official notes (e.g., *"Collection vehicle MH-04 dispatched. Waste cleared."*).
- **Synchronized Citizen Tracking:** Updates made in the municipal dashboard instantly reflect on the citizen's tracking page.

### 3. City Waste Analytics & Maps
- **Interactive OpenStreetMap (Leaflet.js):** Color-coded map markers showing reported waste hotspots across the city.
- **Visual Analytics (Chart.js):**
  - Waste breakdown by category (Doughnut Chart)
  - Reports frequency per city ward (Bar Chart)
  - 5-Month reporting vs resolution rate trends (Line Chart)

### 4. Zero-Setup Demo Mode
- **No Database or Cloud Setup Required:** Built on browser `localStorage` — works instantly on any PC or laptop.
- **Pre-loaded Sample Complaints:** Comes with 6 realistic complaints across all 4 statuses so your team can present immediately.
- **One-Click Demo Reset:** A `Reset Demo Data` button in the top banner allows restoring initial demo complaints at any time.

---

## 🚀 How to Run the Project

### Option A: Double-Click (Simplest)
1. Navigate to the project folder `c:\community pj`.
2. Double-click `index.html` to open it in your favorite web browser (Google Chrome, Microsoft Edge, Firefox, or Safari).

### Option B: Local Web Server (Recommended for Presentation)
Using a lightweight local server ensures OpenStreetMap tiles load smoothly:

#### Using Python (Built-in on most PCs):
```bash
# 1. Open Terminal or PowerShell in the project folder
cd "c:\community pj"

# 2. Run the simple HTTP server
python -m http.server 8080

# 3. Open your browser and visit:
http://localhost:8080
```

#### Using VS Code Live Server:
1. Open the folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and click **"Open with Live Server"**.

---

## 📁 Project Folder Structure

```
c:\community pj\
│
├── index.html                 # Single Page Application (all views & modals)
│
├── css\
│   └── styles.css             # Modern civic-tech styling (green, white, charcoal)
│
├── js\
│   ├── data.js                # Data store, sample complaints, and LocalStorage logic
│   ├── map.js                 # Leaflet OpenStreetMap integration & GPS handler
│   ├── report.js              # Report form validation, photo preview, & submission
│   ├── tracking.js            # Complaint tracking search & 4-stage visual timeline
│   ├── my-complaints.js       # Citizen complaint cards & status filter tabs
│   ├── dashboard.js           # Municipal authority table, search, & status update modal
│   ├── analytics.js           # Chart.js graphs (Category, Area, Monthly trend)
│   └── app.js                 # App initialization, view navigation router, & toast alerts
│
├── README.md                  # Project overview & running instructions (this file)
├── TEAM_WORK_DIVISION.md      # Work distribution among 4 team members
├── PROJECT_EXPLANATION.md      # Beginner-friendly conceptual guide
├── PRESENTATION_GUIDE.md      # Step-by-step viva & demonstration script
└── CODE_EXPLANATION.md        # Beginner guide explaining the source code
```

---

## 🛠️ Technology Stack

| Layer | Technology | Why We Chose It |
|---|---|---|
| **Structure** | HTML5 Semantic Elements | Clean, readable, accessible tags |
| **Styling** | Custom CSS3 (Flexbox + CSS Grid) | Responsive on mobile, tablet, and desktop |
| **Icons** | FontAwesome 6 (CDN) | Recognizable civic, trash, and vehicle icons |
| **Scripting** | Vanilla JavaScript (ES6) | No complex build tools or NPM dependencies |
| **Storage** | Browser `localStorage` API | Persists data across page refreshes with zero backend configuration |
| **Mapping** | Leaflet.js + OpenStreetMap | 100% free and open-source, requires no paid API keys |
| **Charts** | Chart.js | Modern, animated civic analytics graphs |

---

## 👥 College Team Credits
- **Student 1:** Project Lead & Citizen UI (Home, Report Form, GPS Location)
- **Student 2:** Citizen Tracking & 4-Stage Visual Status Timeline
- **Student 3:** Municipal Authority Console & Real-time Status Dispatch
- **Student 4:** City Analytics (Chart.js) & OpenStreetMap Integration

*Developed for the Community Service Project / Final Year Academic Evaluation.*
