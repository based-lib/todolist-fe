import type { CreateTodoDTO, TodoDTO, UpdateTodoDTO } from '../domain/Todo';
import { Todo } from '../domain/Todo';
import type { TodoRepository } from '../domain/TodoRepository';
import { HttpClient } from './HttpClient';

export class ApiTodoRepository implements TodoRepository {
  constructor(private readonly client: HttpClient) {}

  async list(): Promise<Todo[]> {
    const data = await this.client.request<TodoDTO[]>('/api/todos');
    return data.map(Todo.fromDTO);
  }

  async get(id: number): Promise<Todo> {
    const data = await this.client.request<TodoDTO>(`/api/todos/${id}`);
    return Todo.fromDTO(data);
  }

  async create(input: CreateTodoDTO): Promise<Todo> {
    const data = await this.client.request<TodoDTO>('/api/todos', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    return Todo.fromDTO(data);
  }

  async update(id: number, input: UpdateTodoDTO): Promise<Todo> {
    const data = await this.client.request<TodoDTO>(`/api/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(input),
    });
    return Todo.fromDTO(data);
  }

  async remove(id: number): Promise<void> {
    await this.client.request<void>(`/api/todos/${id}`, {
      method: 'DELETE',
    });
  }
}
