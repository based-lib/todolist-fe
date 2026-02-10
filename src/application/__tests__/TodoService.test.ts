import { describe, expect, it, vi } from 'vitest';
import { TodoService } from '../TodoService';
import type { TodoRepository } from '../../domain/TodoRepository';
import { Todo } from '../../domain/Todo';

const todo = Todo.fromDTO({
  id: 1,
  title: 'Service',
  description: null,
  completed: false,
  createdAt: '2026-02-10T15:00:00Z',
  updatedAt: '2026-02-10T15:00:00Z',
});

function createRepoMock(): TodoRepository {
  return {
    list: vi.fn().mockResolvedValue([todo]),
    get: vi.fn().mockResolvedValue(todo),
    create: vi.fn().mockResolvedValue(todo),
    update: vi.fn().mockResolvedValue(todo),
    remove: vi.fn().mockResolvedValue(undefined),
  };
}

describe('TodoService', () => {
  it('lists todos', async () => {
    const repo = createRepoMock();
    const service = new TodoService(repo);

    await expect(service.listTodos()).resolves.toEqual([todo]);
  });

  it('creates todo', async () => {
    const repo = createRepoMock();
    const service = new TodoService(repo);

    await expect(service.createTodo({ title: 'Hello' })).resolves.toEqual(todo);
  });
});
