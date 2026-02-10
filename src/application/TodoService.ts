import type { CreateTodoDTO, UpdateTodoDTO } from '../domain/Todo';
import type { TodoRepository } from '../domain/TodoRepository';
import { Todo } from '../domain/Todo';

export class TodoService {
  constructor(private readonly repository: TodoRepository) {}

  listTodos(): Promise<Todo[]> {
    return this.repository.list();
  }

  getTodo(id: number): Promise<Todo> {
    return this.repository.get(id);
  }

  createTodo(input: CreateTodoDTO): Promise<Todo> {
    return this.repository.create(input);
  }

  updateTodo(id: number, input: UpdateTodoDTO): Promise<Todo> {
    return this.repository.update(id, input);
  }

  deleteTodo(id: number): Promise<void> {
    return this.repository.remove(id);
  }
}
