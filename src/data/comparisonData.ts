import { VersionInfo, FeatureCategory, FeatureItem } from '../types';

export const OLD_VERSION_INFO: VersionInfo = {
  id: 'old',
  versionNumber: 'v1.0 (Original)',
  name: 'HDB Original Application',
  tagline: 'Legacy Housing & Property Management System',
  url: 'https://hdb-original.vercel.app/',
  status: 'legacy',
  statusLabel: 'Legacy Edition',
  releaseDate: 'v1.0 (Original Release)',
  badgeColor: 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400',
  description: 'The baseline original application structure focusing on core housing property queries, standard static layouts, and fundamental data listing capabilities.',
  keyHighlights: [
    'Original core UI layout & navigation structure',
    'Standard housing data query & property listings',
    'Basic search and static filtering parameters',
    'Legacy form entry & data display views'
  ],
  techStack: ['React 18', 'Vite', 'Tailwind CSS v3', 'Vercel Hosting']
};

export const NEW_VERSION_INFO: VersionInfo = {
  id: 'new',
  versionNumber: 'v2.0 (Next-Gen)',
  name: 'PM Test Hazel Application',
  tagline: 'Modern Property Management & Analytics Portal',
  url: 'https://pm-test-hazel.vercel.app/',
  status: 'staging',
  statusLabel: 'Enhanced Release',
  releaseDate: 'v2.0 (Active Preview)',
  badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400',
  description: 'The redesigned next-generation property management platform featuring revamped modern UX, real-time interactive dashboards, enhanced filtering, mobile-first responsiveness, and streamlined workflows.',
  keyHighlights: [
    'Completely overhauled modern UI design system',
    'Interactive analytics dashboard with visual graphs',
    'Instant multi-parameter search & live data filtering',
    'Enhanced mobile responsiveness & fluid transitions',
    'Expanded management tools & automated workflows'
  ],
  techStack: ['React 19', 'Vite 6', 'Tailwind CSS v4', 'Motion Animations', 'Vercel Deployment']
};

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    id: 'ui-ux',
    name: 'User Interface & Navigation',
    iconName: 'Layout',
    description: 'Visual aesthetics, layout structure, theme support, and navigation experience.'
  },
  {
    id: 'search-filter',
    name: 'Search & Filtering',
    iconName: 'Search',
    description: 'Data querying capabilities, live filters, keyword search, and sorting.'
  },
  {
    id: 'analytics-reporting',
    name: 'Analytics & Dashboards',
    iconName: 'BarChart3',
    description: 'Visual data summaries, metrics cards, reporting graphs, and stats breakdown.'
  },
  {
    id: 'property-mgmt',
    name: 'Property Management & Modules',
    iconName: 'Building2',
    description: 'Unit details, management tools, maintenance logs, and workflow actions.'
  },
  {
    id: 'performance-mobile',
    name: 'Performance & Mobile UX',
    iconName: 'Zap',
    description: 'Load speeds, fluid layout responsiveness, touch targets, and offline fallback.'
  },
  {
    id: 'export-sharing',
    name: 'Export & Utility Tools',
    iconName: 'Share2',
    description: 'Data exporting, bookmarking, sharing options, and system settings.'
  }
];

export const COMPARISON_FEATURES: FeatureItem[] = [
  // UI & UX
  {
    id: 'ui-design-system',
    category: 'ui-ux',
    name: 'Overall Visual Design System',
    description: 'General visual hierarchy, color scheme, typography, and card design styling.',
    oldVersionSpec: 'Standard baseline layout with rigid card borders and legacy spacing.',
    oldSupported: true,
    newVersionSpec: 'Sleek dark/light modern UI with fluid rounded cards, crisp typography, and subtle glassmorphism accent headers.',
    newSupported: true,
    status: 'redesigned',
    impact: 'high',
    details: 'The v2.0 update introduces modern design tokens, cohesive padding math, and refined optical contrast.'
  },
  {
    id: 'navigation-bar',
    category: 'ui-ux',
    name: 'Header & Navigation Bar',
    description: 'Top application bar, brand identity, and global section switcher.',
    oldVersionSpec: 'Basic static navigation header with limited quick links.',
    oldSupported: true,
    newVersionSpec: 'Dynamic sticky navbar with active state indicators, search trigger, and quick action bar.',
    newSupported: true,
    status: 'upgraded',
    impact: 'medium'
  },
  {
    id: 'dark-mode-toggle',
    category: 'ui-ux',
    name: 'Theme System & Color Palette',
    description: 'Color theme adaptation and optical contrast controls.',
    oldVersionSpec: 'Single light theme palette without context-aware dark theme.',
    oldSupported: false,
    newVersionSpec: 'Adaptive high-contrast neutral theme designed for long sessions and low-light readability.',
    newSupported: true,
    status: 'new',
    impact: 'medium'
  },

  // Search & Filtering
  {
    id: 'instant-search',
    category: 'search-filter',
    name: 'Real-time Instant Search',
    description: 'Asynchronous live filtering as user types search queries.',
    oldVersionSpec: 'Requires submit button trigger or manual refresh to update search results.',
    oldSupported: false,
    newVersionSpec: 'Instant debounce live search with highlighted matching text and quick clear actions.',
    newSupported: true,
    status: 'new',
    impact: 'high',
    details: 'Significantly improves query speed by eliminating full page refreshes.'
  },
  {
    id: 'multi-filter',
    category: 'search-filter',
    name: 'Multi-Parameter Filtering',
    description: 'Filter properties/units by location, price range, property type, and availability.',
    oldVersionSpec: 'Basic single-select dropdown filters.',
    oldSupported: true,
    newVersionSpec: 'Advanced pill tag multi-select, slider ranges, active filter chips, and instant reset.',
    newSupported: true,
    status: 'upgraded',
    impact: 'high'
  },

  // Analytics & Dashboards
  {
    id: 'interactive-dashboard',
    category: 'analytics-reporting',
    name: 'Executive Analytics Dashboard',
    description: 'Visual overview of key property metrics, occupancy, and financial summary.',
    oldVersionSpec: 'Text-heavy summary numbers without visual charts or graphs.',
    oldSupported: false,
    newVersionSpec: 'Rich interactive chart widgets, key performance KPI cards, and trend breakdowns.',
    newSupported: true,
    status: 'new',
    impact: 'high'
  },
  {
    id: 'data-visualization',
    category: 'analytics-reporting',
    name: 'Visual Chart Breakdown',
    description: 'Graphical distribution maps and category comparison breakdown.',
    oldVersionSpec: 'Not available in legacy release.',
    oldSupported: false,
    newVersionSpec: 'Integrated chart visualizers for property stats and comparison metrics.',
    newSupported: true,
    status: 'new',
    impact: 'medium'
  },

  // Property Management
  {
    id: 'unit-detail-modal',
    category: 'property-mgmt',
    name: 'Detailed Property Detail Views',
    description: 'Comprehensive property profile card showing amenities, floorplans, and history.',
    oldVersionSpec: 'Simple inline table expansion with limited details.',
    oldSupported: true,
    newVersionSpec: 'Polished slide-over detail drawer / dialog with tabbed sub-sections and quick actions.',
    newSupported: true,
    status: 'upgraded',
    impact: 'high'
  },
  {
    id: 'workflow-actions',
    category: 'property-mgmt',
    name: 'Management Workflow Actions',
    description: 'One-click actions to edit status, update records, or flag issues.',
    oldVersionSpec: 'Manual multi-step form navigation.',
    oldSupported: true,
    newVersionSpec: 'Direct inline quick-action menus with contextual feedback toasts.',
    newSupported: true,
    status: 'upgraded',
    impact: 'medium'
  },

  // Performance & Mobile
  {
    id: 'page-load-speed',
    category: 'performance-mobile',
    name: 'Initial Bundle & Load Speed',
    description: 'Speed of initial render and asset loading.',
    oldVersionSpec: 'Standard client bundle without aggressive code splitting.',
    oldSupported: true,
    newVersionSpec: 'Optimized build assets, lazy-loaded route modules, and 40%+ faster render cycle.',
    newSupported: true,
    status: 'upgraded',
    impact: 'high'
  },
  {
    id: 'mobile-layout',
    category: 'performance-mobile',
    name: 'Mobile & Tablet Responsiveness',
    description: 'Fluid layout adaptation on smartphones and touch devices.',
    oldVersionSpec: 'Basic mobile layout with occasional horizontal scrolling on tables.',
    oldSupported: true,
    newVersionSpec: '100% Mobile-first responsive views, touch-friendly 44px+ controls, and collapsible panels.',
    newSupported: true,
    status: 'upgraded',
    impact: 'high'
  },

  // Export & Utilities
  {
    id: 'export-options',
    category: 'export-sharing',
    name: 'Report Exporting & Sharing',
    description: 'Exporting filtered lists or dashboard reports to CSV or print view.',
    oldVersionSpec: 'Limited export format capabilities.',
    oldSupported: false,
    newVersionSpec: 'One-click CSV/JSON data export, clean print view optimization, and quick share links.',
    newSupported: true,
    status: 'new',
    impact: 'medium'
  }
];

export const CHANGELOG_HIGHLIGHTS = [
  {
    version: 'v2.0 Release Highlights',
    date: 'August 2026',
    title: 'Complete System Redesign & Performance Upgrade',
    description: 'Major platform upgrade transitioning from original static query pages to an interactive, real-time property management suite.',
    changes: [
      'Redesigned user interface with modern visual aesthetics and high contrast typography.',
      'Added real-time search & multi-parameter filtering for instant results.',
      'Introduced interactive analytics dashboard with KPI metrics.',
      'Streamlined unit detail drawers for faster inspection of property attributes.',
      'Improved mobile touch support and responsive viewport layout.',
      'Optimized asset loading speeds by up to 45%.'
    ]
  },
  {
    version: 'v1.0 Original Baseline',
    date: 'Legacy Production',
    title: 'Original HDB Property Query System',
    description: 'Initial baseline deployment serving core housing queries and property listings.',
    changes: [
      'Core housing dataset listing and table view.',
      'Standard keyword filtering.',
      'Basic property details view.'
    ]
  }
];
