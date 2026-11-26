/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: my-complaints.js
 * Renders citizen complaint cards with status filters
 */

const MyComplaintsManager = {
  currentFilter: 'all',

  init() {
    this.bindFilters();
    this.render();
  },

  bindFilters() {
    const filterContainer = document.getElementById('my-complaints-filters');
    if (!filterContainer) return;

    filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.render();
      });
    });
  },

  render() {
    const grid = document.getElementById('my-complaints-grid');
    const emptyState = document.getElementById('my-complaints-empty');
    if (!grid) return;

    const allComplaints = DataStore.getComplaints();
    let filtered = allComplaints;

    if (this.currentFilter !== 'all') {
      filtered = allComplaints.filter(c => 
        c.status.toLowerCase().replace(' ', '-') === this.currentFilter.toLowerCase().replace(' ', '-')
      );
    }

    if (filtered.length === 0) {
      grid.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    grid.style.display = 'grid';
    if (emptyState) emptyState.style.display = 'none';

    grid.innerHTML = filtered.map(c => `
      <div class="complaint-card">
        <div class="card-image-wrap">
          <img src="${c.photo || SAMPLE_PHOTOS.household}" alt="${c.category}" loading="lazy">
          <span class="status-badge status-${c.status.toLowerCase().replace(' ', '-')} card-status-badge">
            ${c.status}
          </span>
        </div>
        <div class="complaint-card-body">
          <div class="complaint-card-header">
            <span class="complaint-card-id">${c.id}</span>
            <span class="complaint-card-date">${c.dateTime}</span>
          </div>
          <div style="margin-bottom: 8px;">
            <span class="category-badge">${c.category}</span>
          </div>
          <p class="complaint-card-desc">${c.description}</p>
          <div class="complaint-card-footer">
            <span class="complaint-card-location" title="${c.locationAddress || c.area}">
              <i class="fa-solid fa-location-dot" style="color: #15803d;"></i>
              ${c.area}
            </span>
            <button class="btn btn-secondary btn-sm" onclick="App.trackComplaintById('${c.id}')">
              <i class="fa-solid fa-timeline"></i> Track
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }
};
