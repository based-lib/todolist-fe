import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CreateTodoDTO, UpdateTodoDTO } from '../domain/Todo';
import { Todo } from '../domain/Todo';
import { TodoService } from '../application/TodoService';

export type TodosState = {
  items: Todo[];
  loading: boolean;
  error: string | null;
};

export function useTodos(service: TodoService) {
  const [state, setState] = useState<TodosState>({
    items: [],
    loading: true,
    error: null,
  });

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const items = await service.listTodos();
      setState({ items, loading: false, error: null });
    } catch (error) {
      setState({ items: [], loading: false, error: (error as Error).message });
    }
  }, [service]);

  useEffect(() => {
    void load();
  }, [load]);

  const create = useCallback(
    async (input: CreateTodoDTO) => {
      const created = await service.createTodo(input);
      setState((prev) => ({ ...prev, items: [created, ...prev.items] }));
    },
    [service]
  );

  const update = useCallback(
    async (id: number, input: UpdateTodoDTO) => {
      const updated = await service.updateTodo(id, input);
      setState((prev) => ({
        ...prev,
        items: prev.items.map((item) => (item.id === id ? updated : item)),
      }));
    },
    [service]
  );

  const remove = useCallback(
    async (id: number) => {
      await service.deleteTodo(id);
      setState((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      }));
    },
    [service]
  );

  const toggle = useCallback(
    async (todo: Todo) => {
      const next = todo.toggleCompleted();
      await update(todo.id, next.toUpdateDTO());
    },
    [update]
  );

  return useMemo(
    () => ({
      ...state,
      reload: load,
      create,
      update,
      remove,
      toggle,
    }),
    [state, load, create, update, remove, toggle]
  );
}
