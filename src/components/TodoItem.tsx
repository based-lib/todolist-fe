import { useState } from 'react';
import type { Todo } from '../domain/Todo';

export type TodoItemProps = {
  todo: Todo;
  onToggle: (todo: Todo) => Promise<void>;
  onUpdate: (id: number, input: { title: string; description: string | null; completed: boolean }) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onUpdate(todo.id, {
        title: title.trim(),
        description: description.trim() ? description.trim() : null,
        completed: todo.completed,
      });
      setIsEditing(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setTitle(todo.title);
    setDescription(todo.description ?? '');
    setError(null);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => void onToggle(todo)}
          aria-label={`Mark ${todo.title} completed`}
        />
        <div className="todo-content">
          {isEditing ? (
            <>
              <input value={title} onChange={(event) => setTitle(event.target.value)} />
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Optional description"
              />
            </>
          ) : (
            <>
              <h3>{todo.title}</h3>
              {todo.description ? <p>{todo.description}</p> : <p className="muted">No description</p>}
              <p className="meta">Updated {todo.updatedAt.toLocaleString()}</p>
            </>
          )}
        </div>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <div className="actions">
        {isEditing ? (
          <>
            <button type="button" onClick={() => void handleSave()} disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button type="button" className="ghost" onClick={handleCancel} disabled={saving}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button type="button" className="ghost" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button type="button" className="danger" onClick={() => void onDelete(todo.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
