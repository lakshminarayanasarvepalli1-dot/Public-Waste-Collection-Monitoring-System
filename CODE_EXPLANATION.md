# Code Explanation Guide
## Public Waste Collection Monitoring System (PWCMS)

*A line-by-line and file-by-file technical guide written for students who have never programmed before.*

---

## 📁 Architecture Overview

Our application follows the **Single-Page Application (SPA)** pattern using clean, modern Vanilla JavaScript without any heavy frameworks.

```
c:\community pj\
├── index.html           <-- The visual structure and all 7 views
├── css\
│   └── styles.css       <-- Colors, layouts, cards, and responsiveness
└── js\
    ├── data.js          <-- The "Database" in localStorage
    ├── app.js           <-- The "Traffic Police" (handles routing & alerts)
    ├── report.js        <-- The Citizen Report Form logic
    ├── tracking.js      <-- The Search & Visual Timeline logic
    ├── my-complaints.js <-- The Citizen Complaints Cards Gallery
    ├── dashboard.js     <-- The Municipal Officers' Table & Status Updates
    ├── analytics.js     <-- The Chart.js graphs
    └── map.js           <-- The OpenStreetMap & GPS logic
```

---

## 1. `index.html` — The Skeleton of the Web App

In a Single-Page Application, all the screens (Home, Report, Track, Dashboard, Analytics, About) live inside a single HTML file inside `<section class="page-view">` tags.

### Key Sections:
- `<aside class="demo-banner">`: The black top bar that shows the **DEMO MODE** badge and the **Reset Demo Data** button.
- `<header class="site-header">`: Contains the CleanCityMonitor logo and the navigation links (`data-view="home"`, `data-view="report"`, etc.).
- `<main class="main-view-container">`: Holds the 7 views:
  - `<section id="view-home">`: Hero banner, counters, 3 steps, and mini-map.
  - `<section id="view-report">`: Form with inputs, image upload zone, and Leaflet map picker.
  - `<section id="view-track">`: Search box and the 4-step timeline.
  - `<section id="view-my-complaints">`: Filter buttons and cards grid.
  - `<section id="view-dashboard">`: Municipal officer metrics and data table.
  - `<section id="view-analytics">`: HTML `<canvas>` elements for the charts.
  - `<section id="view-about">`: Educational cards and team roster.
- `<div class="modal-overlay">`: Hidden popups for Success, Update Status, Details, and Reset Confirmation.
- `<div id="toast-container">`: Floating notifications on the bottom right.

---

## 2. `css/styles.css` — The Design System

We use **CSS Variables** defined at the very top under `:root`:
```css
:root {
  --primary-green: #15803d;      /* Forest Emerald Green */
  --accent-green: #22c55e;       /* Vibrant Green */
  --charcoal-dark: #0f172a;      /* Dark Slate Charcoal */
  --bg-page: #f8fafc;            /* Clean light grey background */
  --surface-white: #ffffff;      /* Pure white cards */
}
```

### Important CSS concepts used:
1. **Flexbox (`display: flex`)**: Used for navigation bars, buttons, and card headers to arrange items side-by-side cleanly.
2. **CSS Grid (`display: grid`)**: Used for the statistics counters, complaint cards, and charts so they arrange automatically into 2, 3, or 4 columns based on screen width.
3. **Media Queries (`@media (max-width: 900px)`)**: When the user views the website on a mobile phone or small tablet, this automatically switches the layout into a single vertical column and toggles the mobile hamburger drawer menu.

---

## 3. `js/data.js` — The Data Store & LocalStorage

This file acts like our database engine.

### How LocalStorage Works:
`localStorage` is a browser feature that lets JavaScript store text that persists even after closing the tab.
```javascript
// Reading from LocalStorage
localStorage.getItem('PWCMS_COMPLAINTS_DATA_V1');

// Saving to LocalStorage
localStorage.setItem('PWCMS_COMPLAINTS_DATA_V1', JSON.stringify(complaintsArray));
```

### Main Methods in `DataStore`:
- `getComplaints()`: Reads stored complaints. If the browser is empty (first time visit), it initializes it with 6 pre-loaded realistic sample complaints.
- `addComplaint(complaint)`: Prepends a new complaint to the top of the array with an initial status of `'Submitted'`.
- `updateStatus(id, newStatus, note)`: Updates a complaint's status (e.g. from *In Progress* to *Resolved*) and appends an entry to its history log with the current date and time.
- `getComplaintById(id)`: Searches complaints by ID case-insensitively.
- `getStats()`: Counts how many complaints are Total, Pending, In Progress, and Resolved, plus counts by category and city ward.
- `generateComplaintId()`: Generates random IDs like `PWC-2026-1042` and verifies uniqueness.

---

## 4. `js/app.js` — The Navigation Router

This file connects all the individual modules together.

### How Page Switching Works:
Instead of loading separate HTML files (which causes slow page reloads), `navigateTo(viewId)` simply changes CSS classes:
```javascript
navigateTo(viewId) {
  // Hide all sections
  document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active'));
  
  // Show only the target section
  document.getElementById(`view-${viewId}`).classList.add('active');
  
  // Update URL hash (e.g. #dashboard)
  window.location.hash = viewId;
}
```

### Toast Notifications:
`App.showToast(message, type)` creates a floating badge on the bottom-right for 3.5 seconds with an icon and auto-dismiss animation.

---

## 5. `js/report.js` — Form Handling & File Upload

### Reading Citizen Photos:
When the user picks a photo from their computer or phone:
```javascript
const reader = new FileReader();
reader.onload = (e) => {
  this.selectedPhotoData = e.target.result; // Base64 image string
  previewImg.src = this.selectedPhotoData;  // Display preview
};
reader.readAsDataURL(file);
```
Converting the image to a Base64 string allows the photo to be saved directly inside `localStorage` alongside the text fields!

---

## 6. `js/tracking.js` — The 4-Stage Visual Timeline

The timeline has four stages:
`Submitted` ➔ `Pending` ➔ `In Progress` ➔ `Resolved`.

In `tracking.js`:
```javascript
const steps = ['Submitted', 'Pending', 'In Progress', 'Resolved'];
const currentIndex = steps.indexOf(complaint.status);

steps.forEach((stepName, idx) => {
  if (idx < currentIndex) {
    stepEl.classList.add('completed'); // Turned solid green with checkmark
  } else if (idx === currentIndex) {
    stepEl.classList.add('active');    // Pulsing green circle
  }
});
```

---

## 7. `js/dashboard.js` — Municipal Management Console

- Reads complaints from `DataStore.getComplaints()`.
- Filters rows using JavaScript's `.filter()` based on:
  - Search query text (matching ID, citizen name, or area).
  - Status dropdown (`all`, `submitted`, `pending`, `in progress`, `resolved`).
  - Category dropdown (`all`, `plastic waste`, `overflowing dustbin`, etc.).
- When an officer clicks **"Action"**, `openStatusModal(id)` opens the status modal. Submitting the form calls `DataStore.updateStatus()`, which immediately refreshes both the table and citizen tracking.

---

## 8. `js/analytics.js` — Chart.js Visualizations

Uses the free open-source `Chart.js` library:
- `chart-category`: A Doughnut chart showing the percentage of each waste category.
- `chart-area`: A Bar chart showing complaint counts across city areas.
- `chart-trend`: A Line chart showing 5-month reporting vs resolution rate trends.

---

## 9. `js/map.js` — Leaflet.js & OpenStreetMap

- Uses Leaflet (`L.map`) to render free open-source map tiles from `https://{s}.tile.openstreetmap.org/`.
- `navigator.geolocation.getCurrentPosition()` reads device GPS coordinates.
- Plots custom HTML circular map pins color-coded by complaint status:
  - Blue = Submitted
  - Amber = Pending
  - Purple = In Progress
  - Green = Resolved
- Clicking any map pin opens a popup with complaint info and a button to track it.
