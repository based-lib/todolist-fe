import { API_BASE_URL } from '../config';
import { TodoService } from '../application/TodoService';
import { ApiTodoRepository } from '../infrastructure/ApiTodoRepository';
import { HttpClient } from '../infrastructure/HttpClient';

export function createTodoService(): TodoService {
  const client = new HttpClient(API_BASE_URL);
  const repository = new ApiTodoRepository(client);
  return new TodoService(repository);
}
