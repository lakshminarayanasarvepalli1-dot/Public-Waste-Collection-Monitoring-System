/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: report.js
 * Handles citizen report submission, photo uploads, validation, and ID generation
 */

const ReportManager = {
  selectedPhotoData: null,

  init() {
    this.bindEvents();
    this.populateAreaDropdown();
  },

  populateAreaDropdown() {
    const areaSelect = document.getElementById('report-area');
    if (!areaSelect) return;

    areaSelect.innerHTML = '<option value="">-- Select Area / Ward --</option>';
    CITY_AREAS.forEach(area => {
      const opt = document.createElement('option');
      opt.value = area;
      opt.textContent = area;
      areaSelect.appendChild(opt);
    });

    // Populate category dropdown
    const catSelect = document.getElementById('report-category');
    if (!catSelect) return;

    catSelect.innerHTML = '<option value="">-- Select Garbage Category --</option>';
    GARBAGE_CATEGORIES.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      catSelect.appendChild(opt);
    });
  },

  bindEvents() {
    // Form submission
    const form = document.getElementById('garbage-report-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSubmit();
      });
    }

    // Photo file input
    const photoInput = document.getElementById('report-photo-input');
    const photoZone = document.getElementById('photo-upload-zone');
    const removeBtn = document.getElementById('btn-remove-photo');

    if (photoZone && photoInput) {
      photoZone.addEventListener('click', (e) => {
        if (e.target !== removeBtn && !removeBtn?.contains(e.target)) {
          photoInput.click();
        }
      });

      photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          this.handleFileSelected(file);
        }
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.clearPhoto();
      });
    }

    // GPS Button
    const gpsBtn = document.getElementById('btn-get-gps');
    if (gpsBtn) {
      gpsBtn.addEventListener('click', () => {
        MapManager.getGPSLocation();
      });
    }
  },

  handleFileSelected(file) {
    // Basic file type check
    if (!file.type.startsWith('image/')) {
      App.showToast('Please select a valid image file (JPG, PNG, WebP).', 'warning');
      return;
    }

    // Size check (< 5MB for localStorage performance)
    if (file.size > 5 * 1024 * 1024) {
      App.showToast('Image size is too large. Please choose an image under 5MB.', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.selectedPhotoData = e.target.result;
      this.displayPreview(this.selectedPhotoData);
    };
    reader.readAsDataURL(file);
  },

  displayPreview(dataUrl) {
    const previewWrap = document.getElementById('photo-preview-wrap');
    const previewImg = document.getElementById('photo-preview-img');
    const promptText = document.getElementById('photo-prompt-text');

    if (previewWrap && previewImg) {
      previewImg.src = dataUrl;
      previewWrap.style.display = 'block';
      if (promptText) promptText.style.display = 'none';
    }
  },

  clearPhoto() {
    this.selectedPhotoData = null;
    const photoInput = document.getElementById('report-photo-input');
    const previewWrap = document.getElementById('photo-preview-wrap');
    const previewImg = document.getElementById('photo-preview-img');
    const promptText = document.getElementById('photo-prompt-text');

    if (photoInput) photoInput.value = '';
    if (previewImg) previewImg.src = '';
    if (previewWrap) previewWrap.style.display = 'none';
    if (promptText) promptText.style.display = 'block';
  },

  handleSubmit() {
    const name = document.getElementById('report-citizen-name')?.value.trim();
    const mobile = document.getElementById('report-mobile')?.value.trim();
    const category = document.getElementById('report-category')?.value;
    const description = document.getElementById('report-desc')?.value.trim();
    const area = document.getElementById('report-area')?.value;
    const street = document.getElementById('report-street')?.value.trim();
    const lat = parseFloat(document.getElementById('report-lat')?.value) || 28.6139;
    const lng = parseFloat(document.getElementById('report-lng')?.value) || 77.2090;

    // Validation
    if (!name) {
      App.showToast('Please enter your name.', 'warning');
      return;
    }
    if (!category) {
      App.showToast('Please choose a garbage category.', 'warning');
      return;
    }
    if (!description || description.length < 10) {
      App.showToast('Please provide a brief description (at least 10 characters).', 'warning');
      return;
    }
    if (!area && !street) {
      App.showToast('Please provide an Area/Ward or Street name.', 'warning');
      return;
    }

    // Default sample photo if none uploaded
    let photo = this.selectedPhotoData;
    if (!photo) {
      if (category === 'Overflowing dustbin') photo = SAMPLE_PHOTOS.overflowing;
      else if (category === 'Plastic waste') photo = SAMPLE_PHOTOS.plastic;
      else if (category === 'Construction waste') photo = SAMPLE_PHOTOS.construction;
      else if (category === 'Illegal dumping') photo = SAMPLE_PHOTOS.illegal;
      else photo = SAMPLE_PHOTOS.household;
    }

    const newId = DataStore.generateComplaintId();
    const now = new Date();
    const formattedDate = now.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const complaintData = {
      id: newId,
      citizenName: name,
      mobile: mobile || 'Not Provided',
      category: category,
      description: description,
      photo: photo,
      area: area || 'Central City Zone',
      locationAddress: street ? `${street}, ${area || ''}` : area,
      lat: lat,
      lng: lng,
      dateTime: formattedDate
    };

    // Save
    const saved = DataStore.addComplaint(complaintData);

    if (saved) {
      // Show success modal
      this.showSuccessModal(newId);
      // Reset form
      document.getElementById('garbage-report-form').reset();
      this.clearPhoto();
      // Refresh components
      App.refreshAllData();
      MapManager.refreshHomeMarkers();
    } else {
      App.showToast('Failed to save complaint. Please try again.', 'error');
    }
  },

  showSuccessModal(complaintId) {
    const modal = document.getElementById('report-success-modal');
    const idEl = document.getElementById('modal-complaint-id');
    if (idEl) idEl.textContent = complaintId;
    if (modal) modal.classList.add('active');

    // Wire buttons
    const trackBtn = document.getElementById('modal-btn-track');
    if (trackBtn) {
      trackBtn.onclick = () => {
        modal.classList.remove('active');
        App.trackComplaintById(complaintId);
      };
    }

    const viewAllBtn = document.getElementById('modal-btn-view-all');
    if (viewAllBtn) {
      viewAllBtn.onclick = () => {
        modal.classList.remove('active');
        App.navigateTo('my-complaints');
      };
    }
  }
};
