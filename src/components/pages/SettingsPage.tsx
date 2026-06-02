/**
 * SettingsPage Component
 * App settings including theme/appearance controls.
 */

import { useTheme } from '../../hooks';

export function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-6">
      {/* Page Title */}
      <h1 className="font-display text-2xl font-medium" style={{ color: 'var(--color-ink)' }}>
        Settings
      </h1>

      {/* Appearance Section */}
      <section
        className="rounded-xl p-4 space-y-3"
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1.5px solid var(--color-border)',
        }}
      >
        <h2
          className="text-sm font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-ink-light)' }}
        >
          Appearance
        </h2>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Sun/Moon Icon */}
            {isDark ? (
              <svg className="w-5 h-5" style={{ color: 'var(--color-amber)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" style={{ color: 'var(--color-amber)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            )}
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>
                Dark Mode
              </p>
              <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                {isDark ? 'Dark theme active' : 'Light theme active'}
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <button
            onClick={toggleTheme}
            className="theme-toggle-track"
            data-active={isDark}
            role="switch"
            aria-checked={isDark}
            aria-label="Toggle dark mode"
          >
            <div className="theme-toggle-thumb" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section
        className="rounded-xl p-4 space-y-2"
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1.5px solid var(--color-border)',
        }}
      >
        <h2
          className="text-sm font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-ink-light)' }}
        >
          About
        </h2>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Jared Scheduler v0.1
        </p>
      </section>
    </div>
  );
}

export default SettingsPage;
