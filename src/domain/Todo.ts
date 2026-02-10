export type TodoDTO = {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateTodoDTO = {
  title: string;
  description?: string;
};

export type UpdateTodoDTO = {
  title: string;
  description?: string | null;
  completed: boolean;
};

export class Todo {
  readonly id: number;
  readonly title: string;
  readonly description: string | null;
  readonly completed: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(params: {
    id: number;
    title: string;
    description: string | null;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = params.id;
    this.title = params.title;
    this.description = params.description;
    this.completed = params.completed;
    this.createdAt = params.createdAt;
    this.updatedAt = params.updatedAt;
  }

  static fromDTO(dto: TodoDTO): Todo {
    return new Todo({
      id: dto.id,
      title: dto.title,
      description: dto.description,
      completed: dto.completed,
      createdAt: new Date(dto.createdAt),
      updatedAt: new Date(dto.updatedAt),
    });
  }

  withUpdates(update: { title: string; description: string | null; completed: boolean }): Todo {
    return new Todo({
      id: this.id,
      title: update.title,
      description: update.description,
      completed: update.completed,
      createdAt: this.createdAt,
      updatedAt: new Date(),
    });
  }

  toggleCompleted(): Todo {
    return this.withUpdates({
      title: this.title,
      description: this.description,
      completed: !this.completed,
    });
  }

  toUpdateDTO(): UpdateTodoDTO {
    return {
      title: this.title,
      description: this.description,
      completed: this.completed,
    };
  }
}
