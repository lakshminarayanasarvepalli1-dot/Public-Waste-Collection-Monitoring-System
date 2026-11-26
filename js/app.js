/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: app.js
 * Master Application Controller & Navigation Router
 */

const App = {
  currentView: 'home',

  init() {
    this.bindNavigation();
    this.bindModals();
    this.updateHomeCounters();

    // Initialize sub-modules
    ReportManager.init();
    TrackingManager.init();
    MyComplaintsManager.init();
    DashboardManager.init();
    AnalyticsManager.init();

    // Map init
    MapManager.initHomeMap();

    // Check URL hash for direct links (e.g. #dashboard)
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(`view-${hash}`)) {
      this.navigateTo(hash);
    } else {
      this.navigateTo('home');
    }
  },

  /**
   * View switcher
   */
  navigateTo(viewId) {
    const views = document.querySelectorAll('.page-view');
    views.forEach(v => v.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
      targetView.classList.add('active');
      this.currentView = viewId;
      window.location.hash = viewId;
    }

    // Update nav links active styling
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.view === viewId) {
        link.classList.add('active');
      }
    });

    // Close mobile drawer if open
    const drawer = document.getElementById('mobile-drawer');
    if (drawer) drawer.classList.remove('open');

    // Trigger map invalidation / module updates
    if (viewId === 'home') {
      this.updateHomeCounters();
      setTimeout(() => {
        MapManager.initHomeMap();
      }, 100);
    } else if (viewId === 'report') {
      setTimeout(() => {
        MapManager.initReportMap();
      }, 100);
    } else if (viewId === 'my-complaints') {
      MyComplaintsManager.render();
    } else if (viewId === 'dashboard') {
      DashboardManager.render();
    } else if (viewId === 'analytics') {
      AnalyticsManager.render();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  /**
   * Quick track trigger from complaint cards or table
   */
  trackComplaintById(id) {
    this.navigateTo('track');
    const input = document.getElementById('tracking-id-input');
    if (input) {
      input.value = id;
    }
    TrackingManager.searchComplaint(id);
  },

  /**
   * Home view statistics counters
   */
  updateHomeCounters() {
    const stats = DataStore.getStats();

    const homeTotal = document.getElementById('home-stat-total');
    const homePending = document.getElementById('home-stat-pending');
    const homeProgress = document.getElementById('home-stat-progress');
    const homeResolved = document.getElementById('home-stat-resolved');

    if (homeTotal) homeTotal.textContent = stats.total;
    if (homePending) homePending.textContent = stats.pending + stats.submitted;
    if (homeProgress) homeProgress.textContent = stats.progress;
    if (homeResolved) homeResolved.textContent = stats.resolved;
  },

  /**
   * Global refresh for all views when data changes
   */
  refreshAllData() {
    this.updateHomeCounters();
    MyComplaintsManager.render();
    DashboardManager.render();
    AnalyticsManager.render();
    MapManager.refreshHomeMarkers();
  },

  /**
   * Navigation click bindings
   */
  bindNavigation() {
    // Desktop and mobile navigation links
    document.querySelectorAll('[data-view]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.dataset.view;
        this.navigateTo(view);
      });
    });

    // Mobile Hamburger button
    const mobileToggle = document.getElementById('btn-mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (mobileToggle && drawer) {
      mobileToggle.addEventListener('click', () => {
        drawer.classList.toggle('open');
      });
    }

    // Reset Demo Data button in demo banner
    const resetBtn = document.getElementById('btn-reset-demo-banner');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.openResetConfirmModal();
      });
    }
  },

  /**
   * Modal bindings (close on X, backdrop click, cancel buttons)
   */
  bindModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        if (modal) modal.classList.remove('active');
      });
    });

    // Reset demo modal confirm action
    const confirmResetBtn = document.getElementById('btn-confirm-reset');
    if (confirmResetBtn) {
      confirmResetBtn.addEventListener('click', () => {
        DataStore.resetToDefaults();
        this.refreshAllData();
        const modal = document.getElementById('reset-demo-modal');
        if (modal) modal.classList.remove('active');
        this.showToast('Demo data restored to initial sample complaints!', 'success');
      });
    }
  },

  openResetConfirmModal() {
    const modal = document.getElementById('reset-demo-modal');
    if (modal) modal.classList.add('active');
  },

  /**
   * Toast Notification Helper
   */
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = '<i class="fa-solid fa-circle-check" style="color: #22c55e;"></i>';
    if (type === 'error') icon = '<i class="fa-solid fa-circle-xmark" style="color: #ef4444;"></i>';
    if (type === 'warning') icon = '<i class="fa-solid fa-triangle-exclamation" style="color: #f59e0b;"></i>';

    toast.innerHTML = `
      ${icon}
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease-out';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3500);
  }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
