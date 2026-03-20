import { useState } from 'react'

interface Task {
  id: number
  title: string
  done: boolean
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Buy groceries', done: false },
    { id: 2, title: 'Walk the dog', done: true },
    { id: 3, title: 'Fix the bug', done: false },
  ])
  const [input, setInput] = useState('')

  function addTask() {
    if (!input.trim()) return
    setTasks([...tasks, { id: Date.now(), title: input, done: false }])
    setInput('')
  }

  function toggleTask(id: number) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  // BUG 1: Delete doesn't work — filter condition is inverted
  function deleteTask(id: number) {
    setTasks(tasks.filter(t => t.id === id))
  }

  const total = tasks.length
  // BUG 2: Completed count is wrong — counts NOT done instead of done
  const completed = tasks.filter(t => !t.done).length

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1 style={{ fontSize: 24, marginBottom: 8 }}>Task Manager</h1>
      <p style={{ color: '#666', marginBottom: 24 }}>
        {completed} of {total} tasks completed
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Add a task..."
          style={{
            flex: 1, padding: '8px 12px', border: '1px solid #ddd',
            borderRadius: 6, fontSize: 14,
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: '8px 16px', background: '#3b82f6', color: '#fff',
            border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 14,
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tasks.map(task => (
          <li
            key={task.id}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 0', borderBottom: '1px solid #eee',
            }}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              style={{ width: 18, height: 18, cursor: 'pointer' }}
            />
            <span style={{
              flex: 1, textDecoration: task.done ? 'line-through' : 'none',
              color: task.done ? '#999' : '#111',
            }}>
              {task.title}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              style={{
                background: 'none', border: 'none', color: '#ef4444',
                cursor: 'pointer', fontSize: 14,
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999', padding: 24 }}>
          No tasks yet. Add one above!
        </p>
      )}
    </div>
  )
}
