import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function AddTodo({ onTodoAdded }) {
    const [task, setTask] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!task.trim()) return

        setLoading(true)
        const { data, error } = await supabase
            .from('todos')
            .insert([{ title: task }])
            .select()

        if (error) {
            console.error('Error adding todo:', error)
        } else {
            if (onTodoAdded) onTodoAdded(data[0])
            setTask('')
        }
        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit} style={{ margin: '2rem 0', display: 'flex', gap: '1rem' }}>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                disabled={loading}
            />
            <button type="submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add'}
            </button>
        </form>
    )
}
