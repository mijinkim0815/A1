import { supabase } from '../lib/supabaseClient'

export default function TodoItem({ todo, onDelete, onToggle }) {
    const toggleCompletion = async () => {
        const { data, error } = await supabase
            .from('todos')
            .update({ is_complete: !todo.is_complete })
            .eq('id', todo.id)
            .select()

        if (error) {
            console.error('Error updating todo:', error)
        } else {
            onToggle(data[0])
        }
    }

    const deleteTodo = async () => {
        const { error } = await supabase
            .from('todos')
            .delete()
            .eq('id', todo.id)

        if (error) {
            console.error('Error deleting todo:', error)
        } else {
            onDelete(todo.id)
        }
    }

    return (
        <div className="glass-panel fade-in" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            padding: '1rem',
            transition: 'all 0.3s ease'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input
                    type="checkbox"
                    checked={todo.is_complete}
                    onChange={toggleCompletion}
                    style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer', accentColor: 'var(--primary-color)' }}
                />
                <span style={{
                    textDecoration: todo.is_complete ? 'line-through' : 'none',
                    color: todo.is_complete ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textAlign: 'left'
                }}>
                    {todo.title}
                </span>
            </div>
            <button onClick={deleteTodo} style={{
                background: 'rgba(255, 50, 50, 0.2)',
                color: '#ff6b6b',
                border: '1px solid rgba(255, 50, 50, 0.3)',
                padding: '0.4rem 0.8rem',
                fontSize: '0.9rem'
            }}>
                Delete
            </button>
        </div>
    )
}
