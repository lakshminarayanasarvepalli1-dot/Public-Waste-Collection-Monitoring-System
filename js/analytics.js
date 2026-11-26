/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: analytics.js
 * Chart.js Integration for Civic Waste Analytics
 */

let categoryChartInstance = null;
let areaChartInstance = null;
let trendChartInstance = null;

const AnalyticsManager = {
  init() {
    this.render();
  },

  render() {
    const stats = DataStore.getStats();
    this.renderKeyMetrics(stats);
    this.renderCategoryChart(stats);
    this.renderAreaChart(stats);
    this.renderTrendChart(stats);
  },

  renderKeyMetrics(stats) {
    const totalReportsEl = document.getElementById('analytics-total-reports');
    const resolutionRateEl = document.getElementById('analytics-resolution-rate');
    const activeComplaintsEl = document.getElementById('analytics-active-complaints');
    const resolvedCountEl = document.getElementById('analytics-resolved-count');

    const total = stats.total || 0;
    const resolved = stats.resolved || 0;
    const active = total - resolved;
    const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    if (totalReportsEl) totalReportsEl.textContent = total;
    if (resolutionRateEl) resolutionRateEl.textContent = `${rate}%`;
    if (activeComplaintsEl) activeComplaintsEl.textContent = active;
    if (resolvedCountEl) resolvedCountEl.textContent = resolved;
  },

  renderCategoryChart(stats) {
    const ctx = document.getElementById('chart-category');
    if (!ctx || typeof Chart === 'undefined') return;

    const labels = Object.keys(stats.categoryCounts);
    const data = Object.values(stats.categoryCounts);

    const colors = [
      '#15803d', // Forest green
      '#22c55e', // Vibrant green
      '#f59e0b', // Amber
      '#0ea5e9', // Sky blue
      '#dc2626', // Red
      '#8b5cf6'  // Purple
    ];

    if (categoryChartInstance) {
      categoryChartInstance.destroy();
    }

    categoryChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              font: { size: 11, family: 'inherit' }
            }
          }
        },
        cutout: '65%'
      }
    });
  },

  renderAreaChart(stats) {
    const ctx = document.getElementById('chart-area');
    if (!ctx || typeof Chart === 'undefined') return;

    const labels = Object.keys(stats.areaCounts);
    const data = Object.values(stats.areaCounts);

    if (areaChartInstance) {
      areaChartInstance.destroy();
    }

    areaChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels.map(l => l.length > 16 ? l.substring(0, 16) + '...' : l),
        datasets: [{
          label: 'Complaints',
          data: data,
          backgroundColor: '#15803d',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 }
          },
          x: {
            ticks: {
              font: { size: 10 }
            }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  },

  renderTrendChart(stats) {
    const ctx = document.getElementById('chart-trend');
    if (!ctx || typeof Chart === 'undefined') return;

    if (trendChartInstance) {
      trendChartInstance.destroy();
    }

    // Realistic monthly distribution for demonstration
    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov (Current)'];
    const reportedData = [8, 12, 15, 14, stats.total];
    const resolvedData = [7, 10, 13, 12, stats.resolved];

    trendChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Reported',
            data: reportedData,
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.3,
            fill: true
          },
          {
            label: 'Resolved',
            data: resolvedData,
            borderColor: '#15803d',
            backgroundColor: 'rgba(21, 128, 61, 0.1)',
            tension: 0.3,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 2 }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: { boxWidth: 12 }
          }
        }
      }
    });
  }
};
