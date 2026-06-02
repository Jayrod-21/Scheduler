/**
 * HomePage Component
 * Dashboard view with today's overview and quick actions.
 */

import { useScheduler } from '../../hooks';
import { formatHeaderDate, areSameDay } from '../../utils/dateUtils';

export function HomePage() {
  const { setSelectedDate, timeBlocks, setActiveTab, categories, getCategoryById } = useScheduler();

  const today = new Date();
  const todaysBlocks = timeBlocks.filter((block) => areSameDay(new Date(block.startTime), today));

  const handleGoToCalendar = () => {
    setSelectedDate(today);
    setActiveTab('calendar');
  };

  return (
    <div className="flex-1 overflow-auto p-4">
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-medium mb-1" style={{ color: 'var(--color-ink)' }}>
          Welcome Back
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          {formatHeaderDate(today)}
        </p>
      </div>

      {/* Today's Overview Card */}
      <div
        className="rounded-2xl p-5 mb-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-medium" style={{ color: 'var(--color-ink)' }}>
            Today's Schedule
          </h2>
          <span
            className="text-sm px-3 py-1 rounded-full"
            style={{
              backgroundColor: 'var(--color-amber-light)',
              color: 'var(--color-amber-dark)',
            }}
          >
            {todaysBlocks.length} {todaysBlocks.length === 1 ? 'block' : 'blocks'}
          </span>
        </div>

        {todaysBlocks.length === 0 ? (
          <p className="text-sm py-4 text-center" style={{ color: 'var(--color-ink-muted)' }}>
            No blocks scheduled for today
          </p>
        ) : (
          <div className="space-y-2">
            {todaysBlocks.slice(0, 5).map((block) => {
              const category = getCategoryById(block.categoryId);
              const startTime = new Date(block.startTime);
              const timeStr = startTime.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
              });

              return (
                <div
                  key={block.id}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ backgroundColor: 'var(--color-cream)' }}
                >
                  <div
                    className="w-3 h-3 rounded-md flex-shrink-0"
                    style={{ backgroundColor: category?.color || '#ccc' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--color-ink)' }}>
                      {block.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                      {timeStr}
                    </p>
                  </div>
                </div>
              );
            })}
            {todaysBlocks.length > 5 && (
              <p className="text-xs text-center pt-2" style={{ color: 'var(--color-ink-muted)' }}>
                +{todaysBlocks.length - 5} more
              </p>
            )}
          </div>
        )}
      </div>

      {/* Quick Action Button */}
      <button
        onClick={handleGoToCalendar}
        className="w-full py-3 px-4 rounded-xl btn-primary text-center font-medium"
      >
        View Full Calendar
      </button>

      {/* Categories Summary */}
      <div className="mt-6">
        <h3 className="font-display text-base font-medium mb-3" style={{ color: 'var(--color-ink)' }}>
          Your Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: cat.color,
                color: 'var(--color-ink)',
              }}
            >
              <span className="text-sm font-medium">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
