/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: dashboard.js
 * Municipal Authority Management Dashboard
 */

const DashboardManager = {
  activeStatusFilter: 'all',
  activeCategoryFilter: 'all',
  activeSearchQuery: '',
  selectedComplaintId: null,

  init() {
    this.populateCategoryFilter();
    this.bindControls();
    this.render();
  },

  populateCategoryFilter() {
    const select = document.getElementById('admin-filter-category');
    if (!select) return;

    select.innerHTML = '<option value="all">All Categories</option>';
    GARBAGE_CATEGORIES.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      select.appendChild(opt);
    });
  },

  bindControls() {
    // Search input
    const searchInput = document.getElementById('admin-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.activeSearchQuery = e.target.value.toLowerCase().trim();
        this.renderTable();
      });
    }

    // Status filter
    const statusSelect = document.getElementById('admin-filter-status');
    if (statusSelect) {
      statusSelect.addEventListener('change', (e) => {
        this.activeStatusFilter = e.target.value;
        this.renderTable();
      });
    }

    // Category filter
    const categorySelect = document.getElementById('admin-filter-category');
    if (categorySelect) {
      categorySelect.addEventListener('change', (e) => {
        this.activeCategoryFilter = e.target.value;
        this.renderTable();
      });
    }

    // Status update form submit
    const updateForm = document.getElementById('status-update-form');
    if (updateForm) {
      updateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleStatusUpdateSubmit();
      });
    }
  },

  render() {
    this.renderStats();
    this.renderTable();
  },

  renderStats() {
    const stats = DataStore.getStats();

    const totalEl = document.getElementById('admin-stat-total');
    const pendingEl = document.getElementById('admin-stat-pending');
    const progressEl = document.getElementById('admin-stat-progress');
    const resolvedEl = document.getElementById('admin-stat-resolved');

    if (totalEl) totalEl.textContent = stats.total;
    if (pendingEl) pendingEl.textContent = stats.pending + stats.submitted;
    if (progressEl) progressEl.textContent = stats.progress;
    if (resolvedEl) resolvedEl.textContent = stats.resolved;
  },

  renderTable() {
    const tbody = document.getElementById('admin-complaints-tbody');
    const countDisplay = document.getElementById('admin-table-count');
    if (!tbody) return;

    const all = DataStore.getComplaints();
    let filtered = all.filter(item => {
      // Status filter
      if (this.activeStatusFilter !== 'all' && item.status.toLowerCase() !== this.activeStatusFilter.toLowerCase()) {
        return false;
      }
      // Category filter
      if (this.activeCategoryFilter !== 'all' && item.category !== this.activeCategoryFilter) {
        return false;
      }
      // Search query
      if (this.activeSearchQuery) {
        const q = this.activeSearchQuery;
        const matchId = item.id.toLowerCase().includes(q);
        const matchCitizen = item.citizenName.toLowerCase().includes(q);
        const matchArea = item.area.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        if (!matchId && !matchCitizen && !matchArea && !matchDesc) {
          return false;
        }
      }
      return true;
    });

    if (countDisplay) {
      countDisplay.textContent = `Showing ${filtered.length} of ${all.length} complaints`;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 40px; color: #64748b;">
            <i class="fa-solid fa-folder-open" style="font-size: 2rem; margin-bottom: 10px; display: block; color: #94a3b8;"></i>
            No complaints found matching the criteria.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(c => `
      <tr>
        <td>
          <img src="${c.photo || SAMPLE_PHOTOS.household}" alt="Photo" class="table-thumb" onclick="DashboardManager.viewComplaintDetails('${c.id}')" title="Click to enlarge" style="cursor: pointer;">
        </td>
        <td>
          <strong style="color: #15803d; cursor: pointer;" onclick="DashboardManager.viewComplaintDetails('${c.id}')">${c.id}</strong>
          <span style="display: block; font-size: 0.76rem; color: #64748b;">${c.dateTime}</span>
        </td>
        <td>
          <div style="font-weight: 600; color: #0f172a;">${c.citizenName}</div>
          <span style="font-size: 0.78rem; color: #64748b;">📞 ${c.mobile || 'N/A'}</span>
        </td>
        <td>
          <span class="category-badge">${c.category}</span>
        </td>
        <td>
          <div style="font-size: 0.88rem; font-weight: 500; color: #1e293b;">${c.area}</div>
          <span style="font-size: 0.76rem; color: #64748b; display: block; max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${c.locationAddress || ''}">
            ${c.locationAddress || ''}
          </span>
        </td>
        <td>
          <span class="status-badge status-${c.status.toLowerCase().replace(' ', '-')}">
            ${c.status}
          </span>
        </td>
        <td>
          <div class="table-action-btns">
            <button class="btn btn-primary btn-sm" onclick="DashboardManager.openStatusModal('${c.id}')" title="Update status & resolution note">
              <i class="fa-solid fa-pen-to-square"></i> Action
            </button>
            <button class="btn btn-secondary btn-sm" onclick="DashboardManager.viewComplaintDetails('${c.id}')" title="View complete details">
              <i class="fa-solid fa-eye"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  openStatusModal(id) {
    const complaint = DataStore.getComplaintById(id);
    if (!complaint) return;

    this.selectedComplaintId = id;

    const modal = document.getElementById('status-update-modal');
    const idEl = document.getElementById('modal-update-id');
    const citizenEl = document.getElementById('modal-update-citizen');
    const currentStatusEl = document.getElementById('modal-update-current-status');
    const selectStatus = document.getElementById('modal-select-status');
    const noteInput = document.getElementById('modal-resolution-note');

    if (idEl) idEl.textContent = complaint.id;
    if (citizenEl) citizenEl.textContent = `${complaint.citizenName} (${complaint.area})`;
    if (currentStatusEl) {
      currentStatusEl.className = `status-badge status-${complaint.status.toLowerCase().replace(' ', '-')}`;
      currentStatusEl.textContent = complaint.status;
    }
    if (selectStatus) selectStatus.value = complaint.status;
    if (noteInput) noteInput.value = complaint.resolutionNote || '';

    if (modal) modal.classList.add('active');
  },

  handleStatusUpdateSubmit() {
    if (!this.selectedComplaintId) return;

    const selectStatus = document.getElementById('modal-select-status');
    const noteInput = document.getElementById('modal-resolution-note');
    const newStatus = selectStatus?.value;
    const note = noteInput?.value.trim();

    if (!newStatus) {
      App.showToast('Please select a valid status', 'warning');
      return;
    }

    const updated = DataStore.updateStatus(this.selectedComplaintId, newStatus, note);

    if (updated) {
      const modal = document.getElementById('status-update-modal');
      if (modal) modal.classList.remove('active');

      App.showToast(`Complaint ${this.selectedComplaintId} updated to ${newStatus}!`, 'success');
      App.refreshAllData();
    } else {
      App.showToast('Failed to update status', 'error');
    }
  },

  viewComplaintDetails(id) {
    const complaint = DataStore.getComplaintById(id);
    if (!complaint) return;

    const modal = document.getElementById('complaint-detail-modal');
    const idEl = document.getElementById('modal-detail-id');
    const photoEl = document.getElementById('modal-detail-photo');
    const catEl = document.getElementById('modal-detail-cat');
    const statusBadge = document.getElementById('modal-detail-status');
    const citizenEl = document.getElementById('modal-detail-citizen');
    const mobileEl = document.getElementById('modal-detail-mobile');
    const areaEl = document.getElementById('modal-detail-area');
    const addressEl = document.getElementById('modal-detail-address');
    const descEl = document.getElementById('modal-detail-desc');
    const coordsEl = document.getElementById('modal-detail-coords');
    const dateEl = document.getElementById('modal-detail-date');
    const historyList = document.getElementById('modal-detail-history');

    if (idEl) idEl.textContent = complaint.id;
    if (photoEl) photoEl.src = complaint.photo || SAMPLE_PHOTOS.household;
    if (catEl) catEl.textContent = complaint.category;
    if (statusBadge) {
      statusBadge.className = `status-badge status-${complaint.status.toLowerCase().replace(' ', '-')}`;
      statusBadge.textContent = complaint.status;
    }
    if (citizenEl) citizenEl.textContent = complaint.citizenName;
    if (mobileEl) mobileEl.textContent = complaint.mobile || 'N/A';
    if (areaEl) areaEl.textContent = complaint.area;
    if (addressEl) addressEl.textContent = complaint.locationAddress || 'N/A';
    if (descEl) descEl.textContent = complaint.description;
    if (dateEl) dateEl.textContent = complaint.dateTime;

    if (coordsEl) {
      coordsEl.textContent = (complaint.lat && complaint.lng) 
        ? `${complaint.lat.toFixed(5)}, ${complaint.lng.toFixed(5)}`
        : 'Not recorded';
    }

    // Render timeline logs
    if (historyList) {
      if (complaint.timeline && complaint.timeline.length > 0) {
        historyList.innerHTML = complaint.timeline.map(t => `
          <li style="margin-bottom: 10px; font-size: 0.85rem; border-left: 2px solid #cbd5e1; padding-left: 10px;">
            <div style="font-weight: 700; color: #0f172a;">${t.status} <span style="font-weight: 400; color: #64748b; font-size: 0.75rem;">(${t.time})</span></div>
            <div style="color: #475569;">${t.note}</div>
          </li>
        `).join('');
      } else {
        historyList.innerHTML = '<li style="font-size: 0.85rem; color: #64748b;">No history recorded.</li>';
      }
    }

    if (modal) modal.classList.add('active');
  }
};
