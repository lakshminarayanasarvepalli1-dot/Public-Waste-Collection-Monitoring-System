/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: tracking.js
 * Citizen complaint tracking and visual status timeline
 */

const TrackingManager = {
  init() {
    const searchBtn = document.getElementById('btn-search-tracking');
    const searchInput = document.getElementById('tracking-id-input');

    if (searchBtn && searchInput) {
      searchBtn.addEventListener('click', () => {
        this.searchComplaint(searchInput.value);
      });

      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.searchComplaint(searchInput.value);
        }
      });
    }
  },

  searchComplaint(id) {
    if (!id || !id.trim()) {
      App.showToast('Please enter a Complaint ID (e.g. PWC-2026-1001)', 'warning');
      return;
    }

    const complaint = DataStore.getComplaintById(id);
    const resultCard = document.getElementById('tracking-result-card');
    const notFoundCard = document.getElementById('tracking-not-found');

    if (!complaint) {
      if (resultCard) resultCard.style.display = 'none';
      if (notFoundCard) {
        notFoundCard.style.display = 'block';
        const queriedIdSpan = document.getElementById('queried-complaint-id');
        if (queriedIdSpan) queriedIdSpan.textContent = id.trim();
      }
      return;
    }

    if (notFoundCard) notFoundCard.style.display = 'none';
    this.renderComplaintDetails(complaint);
    if (resultCard) {
      resultCard.style.display = 'block';
      resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  renderComplaintDetails(complaint) {
    // Header Info
    const idEl = document.getElementById('track-display-id');
    const statusBadge = document.getElementById('track-display-status');
    const catEl = document.getElementById('track-display-cat');
    const citizenEl = document.getElementById('track-display-citizen');
    const dateEl = document.getElementById('track-display-date');
    const areaEl = document.getElementById('track-display-area');
    const addressEl = document.getElementById('track-display-address');
    const descEl = document.getElementById('track-display-desc');
    const coordsEl = document.getElementById('track-display-coords');
    const photoEl = document.getElementById('track-display-photo');
    const resolutionBox = document.getElementById('track-resolution-box');
    const resolutionNoteEl = document.getElementById('track-resolution-note');

    if (idEl) idEl.textContent = complaint.id;
    if (statusBadge) {
      statusBadge.className = `status-badge status-${complaint.status.toLowerCase().replace(' ', '-')}`;
      statusBadge.textContent = complaint.status;
    }
    if (catEl) catEl.textContent = complaint.category;
    if (citizenEl) citizenEl.textContent = complaint.citizenName;
    if (dateEl) dateEl.textContent = complaint.dateTime;
    if (areaEl) areaEl.textContent = complaint.area;
    if (addressEl) addressEl.textContent = complaint.locationAddress || complaint.area;
    if (descEl) descEl.textContent = complaint.description;

    if (coordsEl) {
      if (complaint.lat && complaint.lng) {
        coordsEl.textContent = `${complaint.lat.toFixed(4)}, ${complaint.lng.toFixed(4)}`;
      } else {
        coordsEl.textContent = 'Not Recorded';
      }
    }

    if (photoEl) {
      photoEl.src = complaint.photo || SAMPLE_PHOTOS.overflowing;
    }

    // Resolution note
    if (resolutionBox && resolutionNoteEl) {
      if (complaint.resolutionNote) {
        resolutionNoteEl.textContent = complaint.resolutionNote;
        resolutionBox.style.display = 'block';
      } else {
        resolutionBox.style.display = 'none';
      }
    }

    // Render Timeline
    this.renderTimeline(complaint);
  },

  renderTimeline(complaint) {
    const steps = ['Submitted', 'Pending', 'In Progress', 'Resolved'];
    const currentStatus = complaint.status;
    const currentIndex = steps.indexOf(currentStatus);

    steps.forEach((stepName, idx) => {
      const stepEl = document.getElementById(`step-${stepName.toLowerCase().replace(' ', '-')}`);
      const timeEl = document.getElementById(`step-time-${stepName.toLowerCase().replace(' ', '-')}`);

      if (stepEl) {
        stepEl.classList.remove('completed', 'active');

        if (idx < currentIndex) {
          stepEl.classList.add('completed');
        } else if (idx === currentIndex) {
          stepEl.classList.add('active');
        }

        // Find matching entry in timeline array
        if (timeEl && complaint.timeline) {
          const entry = complaint.timeline.find(t => t.status === stepName);
          if (entry) {
            timeEl.textContent = entry.time;
          } else if (idx <= currentIndex) {
            timeEl.textContent = 'Completed';
          } else {
            timeEl.textContent = 'Pending';
          }
        }
      }
    });
  }
};
