/**
 * SettingsPage Component
 * App settings and category management.
 */

import { useState } from 'react';
import { useScheduler } from '../../hooks';
import { CategoryManager } from '../settings';

export function SettingsPage() {
  const { categories, hourHeight, zoomIn, zoomOut, resetZoom } = useScheduler();
  const [showCategoryManager, setShowCategoryManager] = useState(false);

  // Show full-page category manager
  if (showCategoryManager) {
    return (
      <div className="flex-1 flex flex-col">
        {/* Back Button Header */}
        <div className="p-4 border-b" style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}>
          <button
            onClick={() => setShowCategoryManager(false)}
            className="flex items-center gap-2 text-sm font-medium btn-ghost px-3 py-1.5 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Settings
          </button>
        </div>
        <CategoryManager />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-medium mb-1" style={{ color: 'var(--color-ink)' }}>
          Settings
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Customize your scheduler
        </p>
      </div>

      {/* Categories Section */}
      <div
        className="rounded-2xl p-4 mb-4"
        style={{
          backgroundColor: 'white',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-base font-medium" style={{ color: 'var(--color-ink)' }}>
            Categories
          </h2>
          <button
            onClick={() => setShowCategoryManager(true)}
            className="text-sm px-3 py-1.5 rounded-lg btn-ghost"
          >
            Manage
          </button>
        </div>

        <div className="space-y-2">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ backgroundColor: 'var(--color-cream)' }}
            >
              <div
                className="w-4 h-4 rounded-md flex-shrink-0"
                style={{ backgroundColor: category.color }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>
                  {category.name}
                </p>
                {category.subCategories.length > 0 && (
                  <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                    {category.subCategories.length} subcategories
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          className="w-full mt-4 py-2 text-sm font-medium rounded-lg btn-secondary"
          onClick={() => setShowCategoryManager(true)}
        >
          + Add Category
        </button>
      </div>

      {/* Zoom Settings */}
      <div
        className="rounded-2xl p-4 mb-4"
        style={{
          backgroundColor: 'white',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <h2 className="font-display text-base font-medium mb-4" style={{ color: 'var(--color-ink)' }}>
          Calendar Zoom
        </h2>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm" style={{ color: 'var(--color-ink-light)' }}>
            Hour Height: {hourHeight}px
          </span>
          <button
            onClick={resetZoom}
            className="text-xs px-2 py-1 rounded btn-ghost"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={zoomOut}
            className="flex-1 py-3 rounded-xl btn-secondary flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
            Zoom Out
          </button>
          <button
            onClick={zoomIn}
            className="flex-1 py-3 rounded-xl btn-secondary flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Zoom In
          </button>
        </div>
      </div>

      {/* App Info */}
      <div
        className="rounded-2xl p-4"
        style={{
          backgroundColor: 'white',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <h2 className="font-display text-base font-medium mb-3" style={{ color: 'var(--color-ink)' }}>
          About
        </h2>
        <div className="space-y-2 text-sm" style={{ color: 'var(--color-ink-light)' }}>
          <p>Jared's Scheduler v0.2</p>
          <p>A warm, editorial-style time blocking app.</p>
          <p className="text-xs pt-2" style={{ color: 'var(--color-ink-muted)' }}>
            Data stored locally in your browser.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
