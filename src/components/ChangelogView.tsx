import React from 'react';
import { CHANGELOG_HIGHLIGHTS, OLD_VERSION_INFO, NEW_VERSION_INFO } from '../data/comparisonData';
import { History, CheckCircle2, ArrowRight, ExternalLink, Sparkles, Code2, Cpu, Rocket } from 'lucide-react';

export const ChangelogView: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Evolution Timeline
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Release History & Changelog
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Documenting the transition from the legacy housing query baseline to the next-gen property management application suite.
        </p>
      </div>

      {/* Timeline Items */}
      <div className="space-y-6">
        {CHANGELOG_HIGHLIGHTS.map((item, index) => (
          <div 
            key={index}
            className={`p-6 sm:p-8 rounded-2xl border ${
              index === 0 
                ? 'bg-gradient-to-br from-indigo-50/50 via-white to-white dark:from-indigo-950/20 dark:via-slate-900 dark:to-slate-900 border-indigo-500/40 shadow-md' 
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                {index === 0 ? (
                  <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <History className="w-5 h-5 text-amber-500" />
                )}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {item.version}
                </h3>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 w-fit">
                {item.date}
              </span>
            </div>

            <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 mb-2">
              {item.title}
            </h4>
            
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {item.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Key Changes in this release
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {item.changes.map((change, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${index === 0 ? 'text-emerald-500' : 'text-amber-500'}`} />
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>

            {index === 0 && (
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <a
                  id="link-changelog-launch-new"
                  href={NEW_VERSION_INFO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm"
                >
                  <span>Explore New Application</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
};
