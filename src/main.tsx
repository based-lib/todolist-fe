import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { createTodoService } from './composition/createTodoService';
import { TodoServiceProvider } from './composition/TodoServiceProvider';
import './styles.css';

const service = createTodoService();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TodoServiceProvider service={service}>
      <App />
    </TodoServiceProvider>
  </React.StrictMode>
);
