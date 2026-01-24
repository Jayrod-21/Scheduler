/**
 * NotesEditor Component
 * Rich text editor with /todo command support and markdown-style formatting.
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import type { TodoItem } from '../../types';
import { generateId } from '../../utils/idUtils';

interface NotesEditorProps {
  notes: string;
  todos: TodoItem[];
  onNotesChange: (notes: string) => void;
  onTodosChange: (todos: TodoItem[]) => void;
}

export function NotesEditor({
  notes,
  todos,
  onNotesChange,
  onTodosChange,
}: NotesEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(notes);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sync edit value when notes change externally
  useEffect(() => {
    if (!isEditing) {
      setEditValue(notes);
    }
  }, [notes, isEditing]);

  // Focus textarea when editing starts
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(editValue.length, editValue.length);
    }
  }, [isEditing]);

  // Process /todo commands
  const processContent = useCallback((content: string) => {
    const lines = content.split('\n');
    const processedLines: string[] = [];
    const newTodos: TodoItem[] = [...todos];

    for (const line of lines) {
      const todoMatch = line.match(/^\/todo\s+(.+)$/i);
      if (todoMatch) {
        // Create a new todo item
        const todoText = todoMatch[1].trim();
        if (todoText) {
          const newTodo: TodoItem = {
            id: generateId(),
            text: todoText,
            completed: false,
          };
          newTodos.push(newTodo);
        }
        // Don't add the /todo line to processed notes
      } else {
        processedLines.push(line);
      }
    }

    return {
      processedNotes: processedLines.join('\n'),
      newTodos,
    };
  }, [todos]);

  // Handle blur - process content and save
  const handleBlur = () => {
    const { processedNotes, newTodos } = processContent(editValue);

    if (newTodos.length !== todos.length) {
      onTodosChange(newTodos);
    }

    onNotesChange(processedNotes);
    setEditValue(processedNotes);
    setIsEditing(false);
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Tab for indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue = editValue.substring(0, start) + '\t' + editValue.substring(end);

      setEditValue(newValue);
      // Set cursor position after inserted tab
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 1;
      }, 0);
    }

    // Cmd/Ctrl + B for bold
    if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
      e.preventDefault();
      wrapSelection('**');
    }

    // Cmd/Ctrl + I for italic
    if ((e.metaKey || e.ctrlKey) && e.key === 'i') {
      e.preventDefault();
      wrapSelection('*');
    }
  };

  // Wrap selected text with markers
  const wrapSelection = (marker: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = editValue.substring(start, end);

    const newValue =
      editValue.substring(0, start) +
      marker +
      selectedText +
      marker +
      editValue.substring(end);

    setEditValue(newValue);
    setTimeout(() => {
      textarea.selectionStart = start + marker.length;
      textarea.selectionEnd = end + marker.length;
      textarea.focus();
    }, 0);
  };

  // Toggle todo completion
  const handleTodoToggle = (id: string) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    onTodosChange(newTodos);
  };

  // Delete todo
  const handleTodoDelete = (id: string) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    onTodosChange(newTodos);
  };

  // Render markdown-style formatted text
  const renderFormattedText = (text: string) => {
    if (!text) return null;

    return text.split('\n').map((line, lineIndex) => {
      // Check for bullet point (- at start)
      const isBullet = line.trim().startsWith('- ');
      const lineContent = isBullet ? line.replace(/^\s*-\s*/, '') : line;

      // Process inline formatting
      const formattedContent = formatInlineText(lineContent);

      if (isBullet) {
        return (
          <div key={lineIndex} className="flex items-start gap-2 my-0.5">
            <span style={{ color: 'var(--color-amber)' }}>&bull;</span>
            <span>{formattedContent}</span>
          </div>
        );
      }

      return (
        <div key={lineIndex} className={line.startsWith('\t') ? 'pl-4' : ''}>
          {formattedContent || '\u00A0'}
        </div>
      );
    });
  };

  // Format inline text (bold, italic)
  const formatInlineText = (text: string): React.ReactNode => {
    if (!text) return text;

    // Split by **text** for bold and *text* for italic
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      // Check for bold (**text**)
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
      // Check for italic (*text*)
      const italicMatch = remaining.match(/(?<!\*)\*([^*]+)\*(?!\*)/);

      if (boldMatch && (!italicMatch || boldMatch.index! <= italicMatch.index!)) {
        // Add text before bold
        if (boldMatch.index! > 0) {
          parts.push(remaining.substring(0, boldMatch.index));
        }
        // Add bold text
        parts.push(
          <strong key={key++} className="font-semibold">
            {boldMatch[1]}
          </strong>
        );
        remaining = remaining.substring(boldMatch.index! + boldMatch[0].length);
      } else if (italicMatch) {
        // Add text before italic
        if (italicMatch.index! > 0) {
          parts.push(remaining.substring(0, italicMatch.index));
        }
        // Add italic text
        parts.push(
          <em key={key++} className="italic">
            {italicMatch[1]}
          </em>
        );
        remaining = remaining.substring(italicMatch.index! + italicMatch[0].length);
      } else {
        // No more matches, add remaining text
        parts.push(remaining);
        break;
      }
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <div className="space-y-3">
      {/* Todos List */}
      {todos.length > 0 && (
        <div className="space-y-2">
          <label className="label">Tasks</label>
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ backgroundColor: 'var(--color-cream)' }}
            >
              <button
                onClick={() => handleTodoToggle(todo.id)}
                className={`
                  w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center
                  transition-all
                `}
                style={{
                  borderColor: todo.completed ? 'var(--color-success)' : 'var(--color-ink-muted)',
                  backgroundColor: todo.completed ? 'var(--color-success)' : 'transparent',
                }}
              >
                {todo.completed && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <span
                className={`flex-1 text-sm ${todo.completed ? 'line-through' : ''}`}
                style={{ color: todo.completed ? 'var(--color-ink-muted)' : 'var(--color-ink)' }}
              >
                {todo.text}
              </span>
              <button
                onClick={() => handleTodoDelete(todo.id)}
                className="p-1 rounded btn-ghost text-[var(--color-ink-muted)] hover:text-[var(--color-danger)]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Notes Section */}
      <div>
        <label className="label">Notes</label>
        {isEditing ? (
          <div className="space-y-2">
            <textarea
              ref={textareaRef}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              rows={5}
              className="input resize-none font-mono text-sm"
              placeholder="Type /todo to add a task... Use **bold** or *italic*"
            />
            <div className="flex gap-2 text-xs" style={{ color: 'var(--color-ink-muted)' }}>
              <span>Tab: indent</span>
              <span>&bull;</span>
              <span>Cmd+B: bold</span>
              <span>&bull;</span>
              <span>Cmd+I: italic</span>
              <span>&bull;</span>
              <span>- text: bullet</span>
            </div>
          </div>
        ) : (
          <div
            onClick={() => setIsEditing(true)}
            className="min-h-[80px] p-3 rounded-xl cursor-text text-sm"
            style={{
              backgroundColor: 'var(--color-cream)',
              color: notes ? 'var(--color-ink)' : 'var(--color-ink-muted)',
            }}
          >
            {notes ? (
              renderFormattedText(notes)
            ) : (
              <span>Click to add notes... (Type /todo to add a task)</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default NotesEditor;
