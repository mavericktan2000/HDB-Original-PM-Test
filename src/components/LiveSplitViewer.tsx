import React, { useState } from 'react';
import { OLD_VERSION_INFO, NEW_VERSION_INFO } from '../data/comparisonData';
import { 
  Columns2, 
  Monitor, 
  Tablet, 
  Smartphone, 
  RotateCcw, 
  ExternalLink, 
  Sparkles, 
  Clock, 
  Maximize2, 
  Minimize2,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export type DisplayMode = 'split' | 'old-only' | 'new-only';
export type DevicePreset = 'desktop' | 'tablet' | 'mobile';

export const LiveSplitViewer: React.FC = () => {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('split');
  const [devicePreset, setDevicePreset] = useState<DevicePreset>('desktop');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [keyOld, setKeyOld] = useState<number>(0);
  const [keyNew, setKeyNew] = useState<number>(0);

  const reloadOldFrame = () => setKeyOld(prev => prev + 1);
  const reloadNewFrame = () => setKeyNew(prev => prev + 1);

  // Width constraints based on device preset
  const getDeviceWidthClass = () => {
    switch (devicePreset) {
      case 'tablet':
        return 'max-w-[768px] mx-auto';
      case 'mobile':
        return 'max-w-[375px] mx-auto';
      default:
        return 'w-full';
    }
  };

  return (
    <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-4 overflow-y-auto' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'}`}>
      
      {/* Control Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between gap-4">
        
        {/* View Mode Toggle Switch */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <button
            id="btn-mode-split"
            onClick={() => setDisplayMode('split')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              displayMode === 'split'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Dual Split View</span>
          </button>

          <button
            id="btn-mode-old"
            onClick={() => setDisplayMode('old-only')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              displayMode === 'old-only'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>v1.0 Old Only</span>
          </button>

          <button
            id="btn-mode-new"
            onClick={() => setDisplayMode('new-only')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              displayMode === 'new-only'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>v2.0 New Only</span>
          </button>
        </div>

        {/* Device Viewport Selector */}
        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            <button
              id="device-desktop"
              onClick={() => setDevicePreset('desktop')}
              title="Desktop Viewport"
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                devicePreset === 'desktop'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              id="device-tablet"
              onClick={() => setDevicePreset('tablet')}
              title="Tablet Viewport (768px)"
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                devicePreset === 'tablet'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              id="device-mobile"
              onClick={() => setDevicePreset('mobile')}
              title="Mobile Viewport (375px)"
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                devicePreset === 'mobile'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <button
            id="btn-toggle-fullscreen"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Preview"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Frame Container Grid */}
      <div className={`transition-all duration-300 ${getDeviceWidthClass()}`}>
        <div className={`grid gap-4 ${displayMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
          
          {/* OLD FRAME CONTAINER */}
          {(displayMode === 'split' || displayMode === 'old-only') && (
            <div id="frame-box-old" className="flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg h-[650px] sm:h-[720px]">
              
              {/* Frame Header */}
              <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="text-xs font-bold text-slate-200">
                    {OLD_VERSION_INFO.versionNumber}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                    Original Build
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    id="btn-refresh-old-frame"
                    onClick={reloadOldFrame}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                    title="Reload Old Version Frame"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <a
                    id="link-open-old-external"
                    href={OLD_VERSION_INFO.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                    title="Open in new window"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Sub-URL address bar */}
              <div className="px-4 py-1.5 bg-slate-900/90 border-b border-slate-800/80 flex items-center gap-2 text-[11px] font-mono text-slate-400 shrink-0">
                <span className="text-slate-600">URL:</span>
                <span className="truncate text-amber-300/90">{OLD_VERSION_INFO.url}</span>
              </div>

              {/* Interactive iframe with loading & fallbacks */}
              <div className="relative flex-1 w-full bg-slate-950">
                <iframe
                  key={keyOld}
                  src={OLD_VERSION_INFO.url}
                  title="HDB Original Application v1.0"
                  className="w-full h-full border-none"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />

                {/* Direct Launch Floating Bar at Bottom of Frame */}
                <div className="absolute bottom-3 right-3 left-3 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 flex items-center justify-between text-xs text-slate-300 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>hdb-original.vercel.app</span>
                  </div>
                  <a
                    id="link-direct-launch-old-bottom"
                    href={OLD_VERSION_INFO.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs transition-colors"
                  >
                    <span>Open External</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          )}

          {/* NEW FRAME CONTAINER */}
          {(displayMode === 'split' || displayMode === 'new-only') && (
            <div id="frame-box-new" className="flex flex-col bg-slate-900 border-2 border-indigo-500/40 rounded-2xl overflow-hidden shadow-xl h-[650px] sm:h-[720px]">
              
              {/* Frame Header */}
              <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-bold text-slate-200">
                    {NEW_VERSION_INFO.versionNumber}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                    Next-Gen Enhanced
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    id="btn-refresh-new-frame"
                    onClick={reloadNewFrame}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                    title="Reload New Version Frame"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <a
                    id="link-open-new-external"
                    href={NEW_VERSION_INFO.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                    title="Open in new window"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Sub-URL address bar */}
              <div className="px-4 py-1.5 bg-slate-900/90 border-b border-slate-800/80 flex items-center gap-2 text-[11px] font-mono text-slate-400 shrink-0">
                <span className="text-slate-600">URL:</span>
                <span className="truncate text-indigo-300">{NEW_VERSION_INFO.url}</span>
              </div>

              {/* Interactive iframe */}
              <div className="relative flex-1 w-full bg-slate-950">
                <iframe
                  key={keyNew}
                  src={NEW_VERSION_INFO.url}
                  title="PM Test Hazel Application v2.0"
                  className="w-full h-full border-none"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />

                {/* Direct Launch Floating Bar at Bottom of Frame */}
                <div className="absolute bottom-3 right-3 left-3 bg-slate-900/90 backdrop-blur-md border border-indigo-500/50 rounded-xl p-2.5 flex items-center justify-between text-xs text-slate-300 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span>pm-test-hazel.vercel.app</span>
                  </div>
                  <a
                    id="link-direct-launch-new-bottom"
                    href={NEW_VERSION_INFO.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
                  >
                    <span>Open External</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* Frame Helper Banner */}
      <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-indigo-500 shrink-0" />
          <span>
            Notice: If an embedded app frame prevents interactive clicking due to browser security or X-Frame-Options policies, click <strong>"Open External"</strong> to view in a dedicated browser tab.
          </span>
        </div>
      </div>

    </div>
  );
};
