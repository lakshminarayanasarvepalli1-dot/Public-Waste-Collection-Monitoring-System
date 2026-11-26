# Team Work Division Document
## Public Waste Collection Monitoring System (PWCMS)

This document is prepared for college faculty evaluation and viva examination. It clearly divides the project responsibilities into 4 distinct, balanced roles so that each student can speak confidently about their contributions.

---

### Team Overview

| Student | Assigned Role | Modules Owned | Key Files Owned |
|---|---|---|---|
| **Student 1** | **Team Leader & Citizen Reporting Module** | System Architecture, Home Page, Report Garbage Form, GPS Location, Photo Upload | `index.html` (Views 1 & 2), `js/report.js`, `css/styles.css` |
| **Student 2** | **Citizen Tracking & Complaints Archive Module** | Complaint ID Search, 4-Stage Visual Status Timeline, My Complaints Gallery, Status Filter Pills | `index.html` (Views 3 & 4), `js/tracking.js`, `js/my-complaints.js` |
| **Student 3** | **Municipal Authority Dashboard & Workflow Lead** | Municipal Authority Management Console, Complaints Table, Search & Filter Controls, Status Update Modal, Resolution Notes | `index.html` (View 5 & Modals), `js/dashboard.js`, `js/data.js` |
| **Student 4** | **Data Analytics, Visualization & Mapping Lead** | City Waste Analytics (Chart.js), OpenStreetMap (Leaflet.js) Integration, Demo Data Reset & Storage Management | `index.html` (Views 6 & 7), `js/analytics.js`, `js/map.js` |

---

## Detailed Student Breakdown & Viva Topics

### 👤 Student 1: Team Leader & Citizen Reporting Module
- **Responsibilities:**
  1. Defined the overall project objective, civic problem statement, and user journey.
  2. Designed the responsive civic-tech interface (Green, White, and Charcoal color palette).
  3. Implemented the **Report Garbage Form**:
     - Citizen name and optional mobile input.
     - 6 garbage categories (`Household waste`, `Plastic waste`, `Construction waste`, `Overflowing dustbin`, `Illegal dumping`, `Other`).
     - Ward/Area selector and street landmark input.
     - Description validation (minimum 10 characters).
  4. Built the **Photo Upload & Instant Preview** feature with removal capability.
  5. Implemented the **GPS Location Capture** using the browser's `navigator.geolocation` API with fallback to manual pin placement on the map.
  6. Implemented automatic Complaint ID generation (e.g. `PWC-2026-XXXX`) and the success modal.
- **Viva Questions Student 1 Should Prepare For:**
  - *Q: How does the application capture the citizen's location?*
    - **Answer:** We use the HTML5 Geolocation API (`navigator.geolocation.getCurrentPosition`). If GPS permission is denied or unavailable, the user can manually drag the pin on OpenStreetMap or type their street name.
  - *Q: How is the uploaded photograph handled without a backend server?*
    - **Answer:** We use JavaScript's `FileReader` API to convert the uploaded image into a Base64 Data URL string, which is then stored in the browser's `localStorage`.

---

### 👤 Student 2: Citizen Tracking & Complaints Archive Module
- **Responsibilities:**
  1. Designed and built the **Track Complaint View**:
     - Quick search input for Complaint ID (case-insensitive).
     - Informative error card when an ID is not found with quick links to sample complaints.
  2. Implemented the **4-Stage Visual Status Timeline**:
     - Stages: `Submitted` ➔ `Pending` ➔ `In Progress` ➔ `Resolved`.
     - Dynamically adds the `completed` or `active` CSS classes to highlight the current progress of the complaint with timestamps.
  3. Displayed the municipal resolution note when a complaint is marked *Resolved*.
  4. Built the **My Complaints Gallery**:
     - Responsive card grid displaying image thumbnail, category badge, date, area, and status badge.
     - Interactive filter buttons to filter complaints by status (`All`, `Submitted`, `Pending`, `In Progress`, `Resolved`).
- **Viva Questions Student 2 Should Prepare For:**
  - *Q: How does the visual timeline know which step to highlight?*
    - **Answer:** The status is stored as a string. In `tracking.js`, we compare the complaint's current status against an ordered array `['Submitted', 'Pending', 'In Progress', 'Resolved']`. Any index lower than the current index gets marked as `completed`, while the current step gets highlighted as `active`.
  - *Q: What happens if a citizen forgets their complaint ID?*
    - **Answer:** They can visit the "My Complaints" section, which displays all complaints submitted in that browser session with a direct "Track" button on each card.

---

### 👤 Student 3: Municipal Authority Dashboard & Workflow Lead
- **Responsibilities:**
  1. Built the **Municipal Authority Console**:
     - High-level metric summary cards showing counts for Total Filed, Pending Review, Dispatched (In Progress), and Resolved complaints.
  2. Developed the **Complaints Management Table**:
     - Displays photo thumbnail, complaint ID, citizen name, contact, category, area, and status badge.
     - Real-time search filter allowing officers to find complaints by ID, citizen name, area, or description keywords.
     - Dropdown filters for status and waste category.
  3. Created the **Action Modal for Updating Status**:
     - Municipal officers can change status from `Submitted` to `Pending`, `In Progress`, or `Resolved`.
     - Added an official resolution note input (e.g. *"Truck dispatched"*, *"Debris cleared"*).
  4. Connected municipal updates directly to citizen tracking so updates reflect in real time without refreshing.
- **Viva Questions Student 3 Should Prepare For:**
  - *Q: How does the municipal dashboard synchronize with citizen tracking?*
    - **Answer:** Both modules read and write to the same centralized `DataStore` object in `js/data.js`, which wraps browser `localStorage`. When the officer updates a complaint, `DataStore.updateStatus()` writes the new status and resolution note, updating both views immediately.
  - *Q: Why did you separate the citizen view from the municipal view?*
    - **Answer:** Citizens need a clean, simple interface to file and track their own issues, while municipal sanitation supervisors need a data-dense dashboard with sorting, filtering, and workflow controls.

---

### 👤 Student 4: Data Analytics, Visualization & Mapping Lead
- **Responsibilities:**
  1. Integrated **Chart.js** for real-time civic visual analytics:
     - **Doughnut Chart:** Percentage breakdown across the 6 waste categories.
     - **Bar Chart:** Frequency of garbage hotspots across city wards and areas.
     - **Line Chart:** 5-Month trend comparing reports filed versus complaints resolved.
     - Summary KPI cards for Total Reports, Overall Resolution Rate (%), and Active vs Closed counts.
  2. Integrated **OpenStreetMap via Leaflet.js**:
     - Embedded an interactive city map on the Home page with color-coded custom map pins for each complaint.
     - Clicking a pin opens a popup showing the complaint ID, category, location, and a one-click "Track" button.
     - Embedded a draggable pin map in the report form.
  3. Implemented the **Demo Mode & Data Reset System**:
     - Pre-populated 6 realistic sample complaints so the team can demonstrate all features without manual entry.
     - Built the "Reset Demo Data" button and confirmation dialog in the top navigation banner.
- **Viva Questions Student 4 Should Prepare For:**
  - *Q: Why did you choose OpenStreetMap and Leaflet over Google Maps?*
    - **Answer:** Google Maps requires a paid billing account and private API keys. OpenStreetMap is 100% free, open-source, requires zero API keys, and Leaflet is lightweight and easy for beginner students to configure.
  - *Q: How are the charts updated when a new complaint is filed?*
    - **Answer:** In `analytics.js`, `AnalyticsManager.render()` recalculates the category and area counts from `DataStore.getStats()` and destroys/recreates the Chart.js instances with the latest data.
