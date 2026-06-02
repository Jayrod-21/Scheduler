/**
 * TasksPage Component
 * Task list view grouped by category with checkbox functionality.
 */

import { useScheduler } from '../../hooks';

export function TasksPage() {
  const { categories, timeBlocks } = useScheduler();

  // Group blocks by category
  const blocksByCategory = categories.map((category) => ({
    category,
    blocks: timeBlocks.filter((block) => block.categoryId === category.id),
  }));

  // Extract all todos from blocks
  const allTodos = timeBlocks.flatMap((block) =>
    block.todos.map((todo) => ({
      ...todo,
      blockTitle: block.title,
      blockId: block.id,
    }))
  );

  const pendingTodos = allTodos.filter((t) => !t.completed);
  const completedTodos = allTodos.filter((t) => t.completed);

  return (
    <div className="flex-1 overflow-auto p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-medium mb-1" style={{ color: 'var(--color-ink)' }}>
          Tasks
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          {pendingTodos.length} pending, {completedTodos.length} completed
        </p>
      </div>

      {/* Todo List */}
      {allTodos.length === 0 ? (
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            backgroundColor: 'var(--color-surface)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="mb-4">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
          </div>
          <h3 className="font-display text-lg font-medium mb-2" style={{ color: 'var(--color-ink)' }}>
            No Tasks Yet
          </h3>
          <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
            Add tasks to your time blocks using the /todo command in the notes field.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Pending Tasks */}
          {pendingTodos.length > 0 && (
            <div
              className="rounded-2xl p-4"
              style={{
                backgroundColor: 'var(--color-surface)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h2 className="font-display text-base font-medium mb-3" style={{ color: 'var(--color-ink)' }}>
                Pending
              </h2>
              <div className="space-y-2">
                {pendingTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ backgroundColor: 'var(--color-cream)' }}
                  >
                    <div
                      className="w-5 h-5 rounded border-2 flex-shrink-0 cursor-pointer"
                      style={{ borderColor: 'var(--color-ink-muted)' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>
                        {todo.text}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                        {todo.blockTitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completed Tasks */}
          {completedTodos.length > 0 && (
            <div
              className="rounded-2xl p-4"
              style={{
                backgroundColor: 'var(--color-surface)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h2 className="font-display text-base font-medium mb-3" style={{ color: 'var(--color-ink-muted)' }}>
                Completed
              </h2>
              <div className="space-y-2">
                {completedTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 p-3 rounded-xl opacity-60"
                    style={{ backgroundColor: 'var(--color-cream)' }}
                  >
                    <div
                      className="w-5 h-5 rounded flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: 'var(--color-success)' }}
                    >
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm line-through" style={{ color: 'var(--color-ink-muted)' }}>
                        {todo.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Blocks by Category Summary */}
      <div className="mt-6">
        <h3 className="font-display text-base font-medium mb-3" style={{ color: 'var(--color-ink)' }}>
          Blocks by Category
        </h3>
        <div className="space-y-2">
          {blocksByCategory.map(({ category, blocks }) => (
            <div
              key={category.id}
              className="flex items-center justify-between p-3 rounded-xl"
              style={{ backgroundColor: category.color }}
            >
              <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>
                {category.name}
              </span>
              <span
                className="text-xs px-2 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--color-border)',
                  color: 'var(--color-ink)',
                }}
              >
                {blocks.length} blocks
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TasksPage;
