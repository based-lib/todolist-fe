import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { useTodoService } from './composition/TodoServiceProvider';
import { useTodos } from './hooks/useTodos';

export function App() {
  const service = useTodoService();
  const { items, loading, error, create, update, remove, toggle, reload } = useTodos(service);

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>TodoList</h1>
          <p className="muted">Track tasks with the v1.0.0 backend.</p>
        </div>
        <button type="button" className="ghost" onClick={() => void reload()} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </header>

      <TodoForm onSubmit={create} />

      <section className="card">
        <h2>Todos</h2>
        {error ? <p className="error">Failed to load: {error}</p> : null}
        {loading ? <p className="muted">Loading todos...</p> : null}
        {!loading ? <TodoList todos={items} onToggle={toggle} onUpdate={update} onDelete={remove} /> : null}
      </section>
    </main>
  );
}
