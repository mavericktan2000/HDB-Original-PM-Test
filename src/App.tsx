import React, { useState } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { VersionHero } from './components/VersionHero';
import { LiveSplitViewer } from './components/LiveSplitViewer';
import { FeatureMatrix } from './components/FeatureMatrix';
import { ChangelogView } from './components/ChangelogView';
import { FeedbackModal } from './components/FeedbackModal';
import { OLD_VERSION_INFO, NEW_VERSION_INFO } from './data/comparisonData';
import { Building2, ExternalLink, Sparkles, Clock, Heart, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <VersionHero 
            setActiveTab={setActiveTab} 
            onOpenFeedback={() => setIsFeedbackOpen(true)} 
          />
        )}

        {activeTab === 'split-view' && (
          <LiveSplitViewer />
        )}

        {activeTab === 'matrix' && (
          <FeatureMatrix />
        )}

        {activeTab === 'changelog' && (
          <ChangelogView />
        )}
      </main>

      {/* Global Footer */}
      <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-900 dark:text-white text-sm">
                Property Version Comparison Hub
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Holding Page & Comparison Suite for HDB Property Management Application
              </p>
            </div>
          </div>

          {/* Quick Direct Link Badges */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <a
              id="footer-link-old"
              href={OLD_VERSION_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>v1.0: hdb-original.vercel.app</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <a
              id="footer-link-new"
              href={NEW_VERSION_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>v2.0: pm-test-hazel.vercel.app</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <span>
            © 2026 Property Management Version Portal. All rights reserved.
          </span>
          <div className="flex items-center gap-1">
            <span>Side-by-side comparison & holding page</span>
          </div>
        </div>
      </footer>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />

    </div>
  );
}
