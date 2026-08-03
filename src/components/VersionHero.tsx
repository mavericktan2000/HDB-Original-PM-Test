import React from 'react';
import { OLD_VERSION_INFO, NEW_VERSION_INFO } from '../data/comparisonData';
import { 
  ExternalLink, 
  Columns2, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Layout, 
  ListCheck,
  Eye
} from 'lucide-react';
import { ActiveTab } from './Navbar';

interface VersionHeroProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenFeedback: () => void;
}

export const VersionHero: React.FC<VersionHeroProps> = ({ setActiveTab }) => {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      
      {/* Banner / Headline Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Application Migration & Preview Portal</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          Property Management App <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-emerald-500">
            Version Portal & Comparison
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Access the legacy baseline build (<code className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs">v1.0 Original</code>) or explore the newly revamped platform (<code className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs">v2.0 Next-Gen</code>). Use the interactive toggle to compare features side-by-side in real-time.
        </p>

        {/* Quick Action Toggle Banner */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            id="btn-hero-split-view"
            onClick={() => setActiveTab('split-view')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Columns2 className="w-4 h-4" />
            <span>Launch Side-by-Side Comparison</span>
            <ArrowRight className="w-4 h-4 opacity-80" />
          </button>

          <button
            id="btn-hero-matrix"
            onClick={() => setActiveTab('matrix')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-700 shadow-xs transition-all"
          >
            <ListCheck className="w-4 h-4 text-indigo-500" />
            <span>View Detailed Feature Matrix</span>
          </button>
        </div>
      </div>

      {/* Dual Version Access Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* OLD VERSION CARD */}
        <div id="card-old-version" className="relative flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${OLD_VERSION_INFO.badgeColor}`}>
                <Clock className="w-3.5 h-3.5" />
                {OLD_VERSION_INFO.statusLabel}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-3">
                {OLD_VERSION_INFO.name}
              </h2>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                {OLD_VERSION_INFO.versionNumber}
              </p>
            </div>
            
            <a
              id="link-launch-old-app-card"
              href={OLD_VERSION_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800 transition-colors"
              title="Open Original Application in new tab"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {OLD_VERSION_INFO.description}
          </p>

          {/* Key Capabilities Bullet Points */}
          <div className="space-y-2.5 mb-8 flex-1">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Core Capabilities
            </h3>
            <ul className="space-y-2">
              {OLD_VERSION_INFO.keyHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Target URL Display & Launch Actions */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-700/60 font-mono overflow-x-auto">
              <span className="truncate">{OLD_VERSION_INFO.url}</span>
              <span className="shrink-0 px-2 py-0.5 text-[10px] rounded bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 font-semibold">
                V1 Baseline
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                id="btn-launch-old-direct"
                href={OLD_VERSION_INFO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all"
              >
                <span>Launch Original App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                id="btn-preview-old-split"
                onClick={() => setActiveTab('split-view')}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-all"
              >
                <Eye className="w-3.5 h-3.5 text-slate-500" />
                <span>Side-by-Side Preview</span>
              </button>
            </div>
          </div>
        </div>

        {/* NEW VERSION CARD */}
        <div id="card-new-version" className="relative flex flex-col rounded-2xl bg-gradient-to-b from-indigo-50/50 via-white to-white dark:from-indigo-950/20 dark:via-slate-900 dark:to-slate-900 border-2 border-indigo-500/40 dark:border-indigo-500/50 p-6 sm:p-8 shadow-md hover:shadow-lg transition-all">
          
          {/* Top Featured Ribbon */}
          <div className="absolute -top-3.5 left-6 px-3 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-[11px] font-bold tracking-wide shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>RECOMMENDED NEW RELEASE</span>
          </div>

          <div className="flex items-start justify-between gap-4 mb-4 mt-2">
            <div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${NEW_VERSION_INFO.badgeColor}`}>
                <Zap className="w-3.5 h-3.5 text-emerald-500" />
                {NEW_VERSION_INFO.statusLabel}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-3">
                {NEW_VERSION_INFO.name}
              </h2>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                {NEW_VERSION_INFO.versionNumber}
              </p>
            </div>

            <a
              id="link-launch-new-app-card"
              href={NEW_VERSION_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 hover:bg-indigo-200 dark:hover:bg-indigo-800/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700 transition-colors"
              title="Open Next-Gen Application in new tab"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {NEW_VERSION_INFO.description}
          </p>

          {/* Key Capabilities Bullet Points */}
          <div className="space-y-2.5 mb-8 flex-1">
            <h3 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Major Upgrades & New Features
            </h3>
            <ul className="space-y-2">
              {NEW_VERSION_INFO.keyHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Target URL Display & Launch Actions */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 bg-indigo-50/80 dark:bg-indigo-950/40 p-2.5 rounded-lg border border-indigo-200/70 dark:border-indigo-800/70 font-mono overflow-x-auto">
              <span className="truncate">{NEW_VERSION_INFO.url}</span>
              <span className="shrink-0 px-2 py-0.5 text-[10px] rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 font-bold">
                V2 Enhanced
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                id="btn-launch-new-direct"
                href={NEW_VERSION_INFO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all"
              >
                <span>Launch New App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                id="btn-compare-new-split"
                onClick={() => setActiveTab('split-view')}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 font-semibold text-xs sm:text-sm border border-indigo-200 dark:border-indigo-800 transition-all"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Compare Side-by-Side</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Feature Comparison Snapshot Bar */}
      <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl border border-slate-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Upgrade Metrics Summary
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">
              What makes the new version better?
            </h3>
            <p className="text-sm text-slate-400 max-w-xl">
              From real-time instant data querying to modern responsive UX, compare side-by-side capabilities or review the complete feature matrix.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full md:w-auto shrink-0">
            <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 text-center">
              <div className="text-xl font-bold text-emerald-400">40%+</div>
              <div className="text-xs text-slate-400 mt-0.5">Faster Load Times</div>
            </div>

            <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 text-center">
              <div className="text-xl font-bold text-indigo-400">100%</div>
              <div className="text-xs text-slate-400 mt-0.5">Mobile Responsive</div>
            </div>

            <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 text-center col-span-2 sm:col-span-1">
              <div className="text-xl font-bold text-amber-400">+8 New</div>
              <div className="text-xs text-slate-400 mt-0.5">Management Tools</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
