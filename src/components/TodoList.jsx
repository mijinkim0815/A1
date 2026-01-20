import TodoItem from './TodoItem'

export default function TodoList({ todos, onDelete, onToggle }) {
    if (todos.length === 0) {
        return <div style={{ color: 'var(--text-secondary)', marginTop: '2rem' }}>No tasks yet. Add one above!</div>
    }

    return (
        <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))}
        </div>
    )
}
