import { createContext, useContext } from 'react';
import type { TodoService } from '../application/TodoService';

const TodoServiceContext = createContext<TodoService | null>(null);

export function useTodoService(): TodoService {
  const service = useContext(TodoServiceContext);
  if (!service) {
    throw new Error('TodoService is not available.');
  }
  return service;
}

export function TodoServiceProvider({
  service,
  children,
}: {
  service: TodoService;
  children: React.ReactNode;
}) {
  return (
    <TodoServiceContext.Provider value={service}>
      {children}
    </TodoServiceContext.Provider>
  );
}
