import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import './App.css' // We might not need this if we use index.css primarily, but standard Vite has it. I'll overwrite it or ignore it.
// Actually standard vite App.css usually has some styles. I'll rely on index.css.

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) console.error('Error fetching todos:', error)
    else setTodos(data)
    setLoading(false)
  }

  const handleAdd = (newTodo) => {
    setTodos([newTodo, ...todos])
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const handleToggle = (updatedTodo) => {
    setTodos(todos.map(t => t.id === updatedTodo.id ? updatedTodo : t))
  }

  return (
    <div className="App">
      <h1 style={{
        fontSize: '3rem',
        fontWeight: 'bold',
        background: 'linear-gradient(to right, #fff, #a5b4fc)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '0.5rem'
      }}>
        Premium Todo
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Stay organized with style.
      </p>

      <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <AddTodo onTodoAdded={handleAdd} />
      </div>

      <div style={{ marginTop: '2rem' }}>
        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <TodoList todos={todos} onDelete={handleDelete} onToggle={handleToggle} />
        )}
      </div>
    </div>
  )
}

export default App
