import React, { useState, useMemo } from 'react';
import { 
  COMPARISON_FEATURES, 
  FEATURE_CATEGORIES, 
  OLD_VERSION_INFO, 
  NEW_VERSION_INFO 
} from '../data/comparisonData';
import { FeatureItem, FeatureStatus } from '../types';
import { 
  Search, 
  Filter, 
  Check, 
  X, 
  Sparkles, 
  Clock, 
  Info, 
  Layout, 
  BarChart3, 
  Building2, 
  Zap, 
  Share2, 
  ArrowUpDown,
  ChevronRight,
  Plus
} from 'lucide-react';

export const FeatureMatrix: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalFeature, setActiveModalFeature] = useState<FeatureItem | null>(null);

  // Category Icon Resolver
  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-4 h-4" />;
      case 'Search': return <Search className="w-4 h-4" />;
      case 'BarChart3': return <BarChart3 className="w-4 h-4" />;
      case 'Building2': return <Building2 className="w-4 h-4" />;
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'Share2': return <Share2 className="w-4 h-4" />;
      default: return <Filter className="w-4 h-4" />;
    }
  };

  // Filter features based on search, category, and status
  const filteredFeatures = useMemo(() => {
    return COMPARISON_FEATURES.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      const matchesSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.oldVersionSpec.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.newVersionSpec.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [selectedCategory, selectedStatus, searchQuery]);

  // Status Badge Component
  const renderStatusBadge = (status: FeatureStatus) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            <Sparkles className="w-3 h-3" />
            NEW IN V2
          </span>
        );
      case 'upgraded':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800">
            <Zap className="w-3 h-3" />
            UPGRADED
          </span>
        );
      case 'redesigned':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border border-purple-300 dark:border-purple-800">
            <Layout className="w-3 h-3" />
            REDESIGNED
          </span>
        );
      case 'deprecated':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
            REPLACED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            RETAINED
          </span>
        );
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Title & Introduction */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Side-by-Side Feature Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Compare Old vs New Capabilities
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Detailed breakdown comparing <span className="font-semibold text-amber-600 dark:text-amber-400">hdb-original</span> (Legacy v1.0) against <span className="font-semibold text-indigo-600 dark:text-indigo-400">pm-test-hazel</span> (Next-Gen v2.0).
          </p>
        </div>

        {/* Total Count */}
        <div className="text-right">
          <span className="text-xs text-slate-500 dark:text-slate-400">Showing</span>
          <span className="ml-1 text-sm font-bold text-slate-900 dark:text-white px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
            {filteredFeatures.length} of {COMPARISON_FEATURES.length} Features
          </span>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Keyword Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="input-feature-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search features (e.g., search, filter, dashboard, mobile)..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white placeholder-slate-400"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')} 
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Status Select */}
          <div className="sm:w-48">
            <select
              id="select-status-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full py-2 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white font-medium"
            >
              <option value="all">All Upgrade Statuses</option>
              <option value="new">New Features in V2</option>
              <option value="upgraded">Upgraded Specs</option>
              <option value="redesigned">Redesigned UX</option>
              <option value="retained">Retained Baseline</option>
            </select>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar border-t border-slate-100 dark:border-slate-800/80">
          <button
            id="cat-filter-all"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All Categories
          </button>

          {FEATURE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              id={`cat-filter-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {renderCategoryIcon(cat.iconName)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

      </div>

      {/* Feature Comparison Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">
                <th className="p-4 min-w-[220px]">Feature & Category</th>
                <th className="p-4 min-w-[260px] bg-amber-50/50 dark:bg-amber-950/20 border-x border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
                    <Clock className="w-3.5 h-3.5" />
                    <span>hdb-original (v1.0)</span>
                  </div>
                </th>
                <th className="p-4 min-w-[280px] bg-indigo-50/50 dark:bg-indigo-950/20">
                  <div className="flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>pm-test-hazel (v2.0)</span>
                  </div>
                </th>
                <th className="p-4 text-center min-w-[130px]">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
              {filteredFeatures.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-slate-500">
                    No matching features found for search "{searchQuery}". Try clearing your filter.
                  </td>
                </tr>
              ) : (
                filteredFeatures.map((feature) => (
                  <tr 
                    key={feature.id} 
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group"
                    onClick={() => setActiveModalFeature(feature)}
                  >
                    {/* Name & Category */}
                    <td className="p-4 align-top space-y-1">
                      <div className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center justify-between gap-1">
                        <span>{feature.name}</span>
                        <Info className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {feature.description}
                      </p>
                    </td>

                    {/* Old Version Spec */}
                    <td className="p-4 align-top bg-amber-50/20 dark:bg-amber-950/10 border-x border-slate-200 dark:border-slate-800">
                      <div className="flex items-start gap-2">
                        {feature.oldSupported ? (
                          <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-xs ${feature.oldSupported ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400 italic'}`}>
                          {feature.oldVersionSpec}
                        </span>
                      </div>
                    </td>

                    {/* New Version Spec */}
                    <td className="p-4 align-top bg-indigo-50/20 dark:bg-indigo-950/10">
                      <div className="flex items-start gap-2">
                        {feature.newSupported ? (
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 font-bold" />
                        ) : (
                          <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs text-slate-900 dark:text-slate-100 font-medium">
                          {feature.newVersionSpec}
                        </span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4 align-top text-center">
                      {renderStatusBadge(feature.status)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Detail Modal */}
      {activeModalFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Feature Upgrade Deep-Dive
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {activeModalFeature.name}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalFeature(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300">
              {activeModalFeature.description}
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80">
                <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block mb-1">
                  hdb-original (v1.0):
                </span>
                <span className="text-xs text-slate-800 dark:text-slate-200">
                  {activeModalFeature.oldVersionSpec}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/80">
                <span className="text-xs font-bold text-indigo-800 dark:text-indigo-300 block mb-1">
                  pm-test-hazel (v2.0):
                </span>
                <span className="text-xs text-slate-800 dark:text-slate-200">
                  {activeModalFeature.newVersionSpec}
                </span>
              </div>
            </div>

            {activeModalFeature.details && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <strong>Why this matters:</strong> {activeModalFeature.details}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveModalFeature(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-200"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
