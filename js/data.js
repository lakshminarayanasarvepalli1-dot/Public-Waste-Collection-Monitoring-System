/**
 * PUBLIC WASTE COLLECTION MONITORING SYSTEM (PWCMS)
 * Module: data.js
 * Handles LocalStorage data persistence, demo mock complaints, and statistics calculation.
 * Designed for college students to easily inspect and understand data flow.
 */

// Key used in browser LocalStorage
const STORAGE_KEY = 'PWCMS_COMPLAINTS_DATA_V1';

// Default Categories as per project requirements
const GARBAGE_CATEGORIES = [
  'Household waste',
  'Plastic waste',
  'Construction waste',
  'Overflowing dustbin',
  'Illegal dumping',
  'Other'
];

// Common areas in a city for realistic demo experience
const CITY_AREAS = [
  'MG Road & Central Market',
  'Gandhi Nagar Sector 4',
  'Nehru Park West',
  'Railway Station Road',
  'Shivaji Colony',
  'Green Valley Extension',
  'University Campus Area',
  'Industrial Zone Phase 2'
];

// SVG Data URIs for realistic garbage scenario photos (works offline without external dependencies)
const SAMPLE_PHOTOS = {
  overflowing: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23cbd5e1"/><rect x="220" y="160" width="160" height="180" rx="10" fill="%23475569"/><rect x="200" y="140" width="200" height="24" rx="6" fill="%23334155"/><circle cx="250" cy="120" r="26" fill="%2316a34a"/><rect x="290" y="110" width="40" height="35" rx="5" fill="%23e11d48"/><circle cx="350" cy="130" r="20" fill="%232563eb"/><path d="M 180,340 Q 300,380 420,340 Z" fill="%2394a3b8"/><text x="300" y="270" font-family="sans-serif" font-size="20" font-weight="bold" fill="%23ffffff" text-anchor="middle">OVERFLOWING BIN</text><text x="300" y="375" font-family="sans-serif" font-size="14" fill="%23334155" text-anchor="middle">Public Garbage Monitoring Demo Image</text></svg>`,
  plastic: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23e2e8f0"/><rect x="50" y="220" width="500" height="150" rx="12" fill="%2394a3b8"/><circle cx="180" cy="220" r="35" fill="%2338bdf8"/><rect x="240" y="180" width="90" height="60" rx="8" fill="%23fbbf24"/><circle cx="370" cy="210" r="45" fill="%23f43f5e"/><circle cx="450" cy="230" r="30" fill="%23a855f7"/><text x="300" y="120" font-family="sans-serif" font-size="22" font-weight="bold" fill="%230f172a" text-anchor="middle">PLASTIC BOTTLES &amp; POLYTHENE HEAP</text><text x="300" y="150" font-family="sans-serif" font-size="14" fill="%2364748b" text-anchor="middle">Reported roadside unsegregated waste</text></svg>`,
  construction: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23d6d3d1"/><polygon points="120,350 300,160 480,350" fill="%2378716c"/><polygon points="200,350 340,210 420,350" fill="%23a8a29e"/><rect x="260" y="280" width="70" height="40" fill="%23dc2626"/><text x="300" y="110" font-family="sans-serif" font-size="22" font-weight="bold" fill="%23292524" text-anchor="middle">CONSTRUCTION DEBRIS &amp; RUBBLE</text><text x="300" y="375" font-family="sans-serif" font-size="14" fill="%2344403c" text-anchor="middle">Sidewalk blockage near construction site</text></svg>`,
  household: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23e2e8f0"/><circle cx="220" cy="250" r="70" fill="%2315803d"/><circle cx="320" cy="240" r="85" fill="%23475569"/><circle cx="410" cy="260" r="60" fill="%23ca8a04"/><text x="300" y="110" font-family="sans-serif" font-size="22" font-weight="bold" fill="%230f172a" text-anchor="middle">UNCOLLECTED HOUSEHOLD TRASH</text><text x="300" y="140" font-family="sans-serif" font-size="14" fill="%2364748b" text-anchor="middle">Residential corner dump awaiting pickup</text></svg>`,
  illegal: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23fee2e2"/><rect x="100" y="220" width="400" height="130" fill="%23b91c1c" rx="8"/><circle cx="200" cy="200" r="40" fill="%237f1d1d"/><text x="300" y="110" font-family="sans-serif" font-size="22" font-weight="bold" fill="%23991b1b" text-anchor="middle">ILLEGAL OPEN DUMPING SITE</text><text x="300" y="290" font-family="sans-serif" font-size="18" font-weight="bold" fill="%23ffffff" text-anchor="middle">NO DUMPING ZONE VIOLATION</text></svg>`
};

// Initial realistic demo complaints
const DEFAULT_COMPLAINTS = [
  {
    id: 'PWC-2026-1001',
    citizenName: 'Rahul Sharma',
    mobile: '9876543210',
    category: 'Overflowing dustbin',
    description: 'The large community bin near Nehru Park entrance has been overflowing for the past 3 days. Foul smell spreading across the walking path.',
    photo: SAMPLE_PHOTOS.overflowing,
    area: 'Nehru Park West',
    locationAddress: 'Gate No. 2, Near Children Park, Nehru Park West',
    lat: 28.6139,
    lng: 77.2090,
    dateTime: '2026-11-23 09:30 AM',
    status: 'In Progress', // Submitted | Pending | In Progress | Resolved
    timeline: [
      { status: 'Submitted', time: '2026-11-23 09:30 AM', note: 'Complaint logged by citizen Rahul Sharma' },
      { status: 'Pending', time: '2026-11-23 11:15 AM', note: 'Assigned to Ward No. 12 Sanitary Inspector' },
      { status: 'In Progress', time: '2026-11-24 08:45 AM', note: 'Collection truck MH-04-A-1289 dispatched to site' }
    ],
    resolutionNote: 'Vehicle dispatched. Clean-up underway by morning squad.'
  },
  {
    id: 'PWC-2026-1002',
    citizenName: 'Ananya Verma',
    mobile: '9845123654',
    category: 'Plastic waste',
    description: 'Huge quantity of single-use plastic cups, plates, and wrappers dumped alongside the central market road after weekly bazaar.',
    photo: SAMPLE_PHOTOS.plastic,
    area: 'MG Road & Central Market',
    locationAddress: 'Lane 4, Opposite Super Bazaar, MG Road',
    lat: 28.6219,
    lng: 77.2180,
    dateTime: '2026-11-24 03:15 PM',
    status: 'Pending',
    timeline: [
      { status: 'Submitted', time: '2026-11-24 03:15 PM', note: 'Complaint logged by citizen Ananya Verma' },
      { status: 'Pending', time: '2026-11-24 04:00 PM', note: 'Queued for commercial zone night-sweep schedule' }
    ],
    resolutionNote: ''
  },
  {
    id: 'PWC-2026-1003',
    citizenName: 'Karthik Raja',
    mobile: '9789012345',
    category: 'Construction waste',
    description: 'Broken concrete blocks and cement plaster dumped on the pedestrian walkway. Blocks path for senior citizens.',
    photo: SAMPLE_PHOTOS.construction,
    area: 'Gandhi Nagar Sector 4',
    locationAddress: 'Street 9, Near Community Hall, Gandhi Nagar Sector 4',
    lat: 28.6289,
    lng: 77.2020,
    dateTime: '2026-11-22 10:00 AM',
    status: 'Resolved',
    timeline: [
      { status: 'Submitted', time: '2026-11-22 10:00 AM', note: 'Complaint logged by citizen Karthik Raja' },
      { status: 'Pending', time: '2026-11-22 11:30 AM', note: 'Notified Ward Building Debris Officer' },
      { status: 'In Progress', time: '2026-11-22 02:00 PM', note: 'Loader JCB and dumper truck on site' },
      { status: 'Resolved', time: '2026-11-23 04:30 PM', note: 'All debris cleared, sidewalk washed and sanitized' }
    ],
    resolutionNote: 'Debris completely hauled away to designated recycling yard. Site cleared.'
  },
  {
    id: 'PWC-2026-1004',
    citizenName: 'Priya Sundaram',
    mobile: '9123456780',
    category: 'Household waste',
    description: 'Garbage collection van missed our colony for two consecutive mornings. Black trash bags are piling up near electricity transformer.',
    photo: SAMPLE_PHOTOS.household,
    area: 'Shivaji Colony',
    locationAddress: 'Crossroad 3, Transformer Junction, Shivaji Colony',
    lat: 28.6050,
    lng: 77.2150,
    dateTime: '2026-11-25 08:15 AM',
    status: 'Submitted',
    timeline: [
      { status: 'Submitted', time: '2026-11-25 08:15 AM', note: 'Complaint logged by citizen Priya Sundaram' }
    ],
    resolutionNote: ''
  },
  {
    id: 'PWC-2026-1005',
    citizenName: 'Amit Patel',
    mobile: '9654321987',
    category: 'Illegal dumping',
    description: 'Commercial vegetable vendors unloading rotten vegetables into the open storm-water drain behind the railway station.',
    photo: SAMPLE_PHOTOS.illegal,
    area: 'Railway Station Road',
    locationAddress: 'Backside Cargo Gate, Railway Station Road',
    lat: 28.6350,
    lng: 77.2250,
    dateTime: '2026-11-21 04:45 PM',
    status: 'Resolved',
    timeline: [
      { status: 'Submitted', time: '2026-11-21 04:45 PM', note: 'Complaint logged by citizen Amit Patel' },
      { status: 'Pending', time: '2026-11-21 05:30 PM', note: 'Forwarded to Municipal Health & Sanitation Enforcement' },
      { status: 'In Progress', time: '2026-11-22 09:00 AM', note: 'Drain cleaning crew deployed and penalty notice issued' },
      { status: 'Resolved', time: '2026-11-22 06:00 PM', note: 'Drain cleared and warning sign installed' }
    ],
    resolutionNote: 'Drain fully cleared. Warning signboards installed to prevent recurrence.'
  },
  {
    id: 'PWC-2026-1006',
    citizenName: 'Deepa Nair',
    mobile: '9447123987',
    category: 'Overflowing dustbin',
    description: 'Bus stop dustbin is overflowing with food wrappers and drink cartons. Stray dogs scavenging around the bench.',
    photo: SAMPLE_PHOTOS.overflowing,
    area: 'University Campus Area',
    locationAddress: 'South Gate Bus Stop, University Campus Area',
    lat: 28.5980,
    lng: 77.2010,
    dateTime: '2026-11-24 11:20 AM',
    status: 'In Progress',
    timeline: [
      { status: 'Submitted', time: '2026-11-24 11:20 AM', note: 'Complaint logged by citizen Deepa Nair' },
      { status: 'Pending', time: '2026-11-24 01:10 PM', note: 'Assigned to University Zone Sanitation team' },
      { status: 'In Progress', time: '2026-11-25 09:00 AM', note: 'Bin replacement and sanitation squad on site' }
    ],
    resolutionNote: 'New heavy-duty bin being installed alongside trash clearance.'
  }
];

// Data Access API
const DataStore = {
  /**
   * Retrieves all complaints from localStorage or initializes with defaults
   */
  getComplaints() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        this.saveComplaints(DEFAULT_COMPLAINTS);
        return [...DEFAULT_COMPLAINTS];
      }
      return JSON.parse(raw);
    } catch (e) {
      console.warn('LocalStorage read error, falling back to defaults:', e);
      return [...DEFAULT_COMPLAINTS];
    }
  },

  /**
   * Saves an array of complaints directly to localStorage
   */
  saveComplaints(complaints) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
      return true;
    } catch (e) {
      console.error('Failed to write to localStorage:', e);
      return false;
    }
  },

  /**
   * Adds a newly submitted citizen complaint to the top of the collection
   */
  addComplaint(complaint) {
    const all = this.getComplaints();
    const newComplaint = {
      ...complaint,
      status: 'Submitted',
      timeline: [
        {
          status: 'Submitted',
          time: complaint.dateTime || new Date().toLocaleString(),
          note: `Complaint filed by citizen ${complaint.citizenName}`
        }
      ],
      resolutionNote: ''
    };
    all.unshift(newComplaint);
    this.saveComplaints(all);
    return newComplaint;
  },

  /**
   * Find complaint by ID (case-insensitive)
   */
  getComplaintById(id) {
    if (!id) return null;
    const cleanId = id.trim().toUpperCase();
    const all = this.getComplaints();
    return all.find(c => c.id.toUpperCase() === cleanId) || null;
  },

  /**
   * Update complaint status and append a timeline entry
   */
  updateStatus(id, newStatus, note = '') {
    const all = this.getComplaints();
    const index = all.findIndex(c => c.id.toUpperCase() === id.toUpperCase());
    if (index === -1) return null;

    const complaint = all[index];
    complaint.status = newStatus;
    
    if (note) {
      complaint.resolutionNote = note;
    }

    // Add entry to timeline if not duplicate
    complaint.timeline.push({
      status: newStatus,
      time: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      note: note || `Status updated to ${newStatus} by Municipal Authority`
    });

    all[index] = complaint;
    this.saveComplaints(all);
    return complaint;
  },

  /**
   * Reset data back to default sample state
   */
  resetToDefaults() {
    this.saveComplaints(DEFAULT_COMPLAINTS);
    return [...DEFAULT_COMPLAINTS];
  },

  /**
   * Computes key metrics for home counters & municipal dashboard
   */
  getStats() {
    const all = this.getComplaints();
    const total = all.length;
    const pending = all.filter(c => c.status === 'Pending').length;
    const progress = all.filter(c => c.status === 'In Progress').length;
    const resolved = all.filter(c => c.status === 'Resolved').length;
    const submitted = all.filter(c => c.status === 'Submitted').length;

    // Category distribution
    const categoryCounts = {};
    GARBAGE_CATEGORIES.forEach(cat => { categoryCounts[cat] = 0; });
    all.forEach(c => {
      const cat = c.category || 'Other';
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    // Area distribution
    const areaCounts = {};
    all.forEach(c => {
      const area = c.area || 'Other Area';
      areaCounts[area] = (areaCounts[area] || 0) + 1;
    });

    return {
      total,
      pending,
      progress,
      resolved,
      submitted,
      categoryCounts,
      areaCounts
    };
  },

  /**
   * Generate an orderly complaint ID: PWC-2026-XXXX
   */
  generateComplaintId() {
    const all = this.getComplaints();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const candidateId = `PWC-2026-${randomSuffix}`;
    // Ensure uniqueness
    if (all.some(c => c.id === candidateId)) {
      return `PWC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    }
    return candidateId;
  }
};
