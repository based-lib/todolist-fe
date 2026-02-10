import type { Todo } from '../domain/Todo';
import { TodoItem } from './TodoItem';

export type TodoListProps = {
  todos: Todo[];
  onToggle: (todo: Todo) => Promise<void>;
  onUpdate: (id: number, input: { title: string; description: string | null; completed: boolean }) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export function TodoList({ todos, onToggle, onUpdate, onDelete }: TodoListProps) {
  if (!todos.length) {
    return <p className="muted">No todos yet. Create one above.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}
