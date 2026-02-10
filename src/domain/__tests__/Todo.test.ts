import { describe, expect, it } from 'vitest';
import { Todo } from '../Todo';

const baseDto = {
  id: 1,
  title: 'Write tests',
  description: 'Add coverage',
  completed: false,
  createdAt: '2026-02-10T15:00:00Z',
  updatedAt: '2026-02-10T15:00:00Z',
};

describe('Todo', () => {
  it('maps from DTO', () => {
    const todo = Todo.fromDTO(baseDto);

    expect(todo.id).toBe(1);
    expect(todo.title).toBe('Write tests');
    expect(todo.description).toBe('Add coverage');
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBeInstanceOf(Date);
  });

  it('toggles completed state', () => {
    const todo = Todo.fromDTO(baseDto);
    const toggled = todo.toggleCompleted();

    expect(toggled.completed).toBe(true);
    expect(toggled.title).toBe(todo.title);
  });
});
