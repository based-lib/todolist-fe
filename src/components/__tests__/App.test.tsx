import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import { App } from '../../App';
import { TodoServiceProvider } from '../../composition/TodoServiceProvider';
import { Todo } from '../../domain/Todo';

class FakeTodoService {
  private items: Todo[];

  constructor(seed: Todo[]) {
    this.items = seed;
  }

  async listTodos(): Promise<Todo[]> {
    return this.items;
  }

  async createTodo(input: { title: string; description?: string }): Promise<Todo> {
    const next = Todo.fromDTO({
      id: this.items.length + 1,
      title: input.title,
      description: input.description ?? null,
      completed: false,
      createdAt: '2026-02-10T15:00:00Z',
      updatedAt: '2026-02-10T15:00:00Z',
    });
    this.items = [next, ...this.items];
    return next;
  }

  async updateTodo(id: number, input: { title: string; description: string | null; completed: boolean }): Promise<Todo> {
    const updated = Todo.fromDTO({
      id,
      title: input.title,
      description: input.description,
      completed: input.completed,
      createdAt: '2026-02-10T15:00:00Z',
      updatedAt: '2026-02-10T15:00:00Z',
    });
    this.items = this.items.map((item) => (item.id === id ? updated : item));
    return updated;
  }

  async deleteTodo(id: number): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id);
  }
}

describe('App', () => {
  it('renders todos and allows creating one', async () => {
    const seed = [
      Todo.fromDTO({
        id: 1,
        title: 'Seed todo',
        description: null,
        completed: false,
        createdAt: '2026-02-10T15:00:00Z',
        updatedAt: '2026-02-10T15:00:00Z',
      }),
    ];
    const service = new FakeTodoService(seed);

    await act(async () => {
      render(
        <TodoServiceProvider service={service as any}>
          <App />
        </TodoServiceProvider>
      );
    });

    expect(await screen.findByText('Seed todo')).toBeInTheDocument();

    const user = userEvent.setup();
    await act(async () => {
      await user.type(screen.getByPlaceholderText('What needs to be done?'), 'New todo');
      await user.click(screen.getByRole('button', { name: 'Add Todo' }));
    });

    expect(await screen.findByText('New todo')).toBeInTheDocument();
  });
});
