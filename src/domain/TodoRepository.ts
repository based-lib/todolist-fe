import type { CreateTodoDTO, Todo, UpdateTodoDTO } from './Todo';

export interface TodoRepository {
  list(): Promise<Todo[]>;
  get(id: number): Promise<Todo>;
  create(input: CreateTodoDTO): Promise<Todo>;
  update(id: number, input: UpdateTodoDTO): Promise<Todo>;
  remove(id: number): Promise<void>;
}
