import React, { useEffect, useState } from 'react';
import apiClient from '../services/api';

const TodoList = ({ onLogout }) => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch Data
  const fetchTodos = async () => {
    try {
      setLoading(true);
      // GET /todos -> Automatically sends 'Accept-Profile: tenant_x'
      const { data } = await apiClient.get('/todos?order=id.asc');
      setTodos(data);
    } catch (error) {
      console.error("Error fetching todos", error);
      alert('Error fetching todos: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  // Create Data
  const addTodo = async () => {
    if (!newTask.trim()) {
      alert('Please enter a task');
      return;
    }

    try {
      // POST /todos -> Automatically sends 'Content-Profile: tenant_x'
      await apiClient.post('/todos', { task: newTask });
      setNewTask('');
      fetchTodos(); // Refresh list
    } catch (error) {
      console.error("Error adding todo", error);
      alert('Error adding todo: ' + (error.response?.data?.message || error.message));
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await apiClient.delete(`/todos?id=eq.${id}`);
      fetchTodos(); // Refresh list
    } catch (error) {
      console.error("Error deleting todo", error);
      alert('Error deleting todo: ' + (error.response?.data?.message || error.message));
    }
  };

  // Toggle Todo completion
  const toggleTodo = async (id, completed) => {
    try {
      await apiClient.patch(`/todos?id=eq.${id}`, { is_done: !completed });
      fetchTodos(); // Refresh list
    } catch (error) {
      console.error("Error updating todo", error);
      alert('Error updating todo: ' + (error.response?.data?.message || error.message));
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('tenant_id');
    onLogout();
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>My Tasks</h2>
        <button 
          onClick={handleLogout}
          style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          value={newTask} 
          onChange={e => setNewTask(e.target.value)} 
          onKeyPress={e => e.key === 'Enter' && addTodo()}
          placeholder="Add a new task..." 
          style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button 
          onClick={addTodo}
          style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add Task
        </button>
      </div>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {todos.length === 0 ? (
            <li style={{ padding: '10px', textAlign: 'center', color: '#666' }}>
              No tasks yet. Add one above!
            </li>
          ) : (
            todos.map(todo => (
              <li 
                key={todo.id} 
                style={{ 
                  padding: '12px', 
                  margin: '5px 0', 
                  backgroundColor: '#f8f9fa', 
                  border: '1px solid #dee2e6', 
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <input 
                  type="checkbox"
                  checked={todo.is_done || false}
                  onChange={() => toggleTodo(todo.id, todo.is_done)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ 
                  flex: 1, 
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#6c757d' : '#000'
                }}>
                  {todo.task}
                </span>
                <button 
                  onClick={() => deleteTodo(todo.id)}
                  style={{ 
                    padding: '4px 8px', 
                    backgroundColor: '#dc3545', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
