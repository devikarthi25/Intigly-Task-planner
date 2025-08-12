import React, { useState, useEffect } from 'react'
import CalendarView from './components/CalendarView'
import TaskModal from './components/TaskModal'
import { Task } from './types'

const STORAGE_KEY = 'calendar_vite_dnd_tasks_v1'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
})

  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilters, setCategoryFilters] = useState<string[]>([])
  const [timeFilter, setTimeFilter] = useState<'all' | '1w' | '2w' | '3w'>('all')

  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        console.log(raw)
        setTasks(JSON.parse(raw))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task: Task) => setTasks(prev => [task, ...prev])

  const moveOrResize = (id: string, start: string, end: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, start, end } : t)))
  }

  const toggleCategoryFilter = (cat: string) => {
    setCategoryFilters(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const filtered = tasks.filter(task => {
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (categoryFilters.length > 0 && !categoryFilters.includes(task.category)) {
      return false
    }
    if (timeFilter !== 'all') {
      const now = new Date()
      const taskDate = new Date(task.start)
      const diffDays = Math.ceil((taskDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      if (timeFilter === '1w' && diffDays > 7) return false
      if (timeFilter === '2w' && diffDays > 14) return false
      if (timeFilter === '3w' && diffDays > 21) return false
    }
    return true
  })

  return (
    <div className="app">
      <header style={{ textAlign: 'center' }}>
        <h1>Task Planner</h1>
      </header>

      <main>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'end' }}>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <i
            className="fa-solid fa-filter"
            style={{ cursor: 'pointer', fontSize: '1.2rem' }}
            onClick={() => setShowFilters(true)}
          ></i>
        </div>
        <CalendarView
          tasks={filtered}
          onEventChange={(id, start, end) => moveOrResize(id, start, end)}
          onSlotSelect={date => setSelectedDate(date)}
        />
      </main>

      {/* Off-Canvas Filters */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: showFilters ? 0 : '-320px',
          width: '300px',
          height: '100%',
          backgroundColor: '#000',
          boxShadow: '-2px 0px 10px rgba(0,0,0,0.2)',
          transition: 'right 0.3s ease-in-out',
          padding: '20px',
          zIndex: 999
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Filters</h3>
          <i
            className="fas fa-times"
            style={{ cursor: 'pointer' }}
            onClick={() => setShowFilters(false)}
          />
        </div>

        <hr />

        {/* Category Filters */}
        <div style={{ marginBottom: 20 }}>
          <h4>Category Filters</h4>
          {[
            { name: 'To Do', color: 'red' },
            { name: 'In Progress', color: 'orange' },
            { name: 'Review', color: 'blue' },
            { name: 'Completed', color: 'green' }
          ].map(cat => (
            <label key={cat.name} style={{ display: 'block', marginBottom: '6px' }}>
              <input
                type="checkbox"
                checked={categoryFilters.includes(cat.name)}
                onChange={() => toggleCategoryFilter(cat.name)}
              />
              <span style={{ color: cat.color, marginLeft: '4px' }}>●</span> {cat.name}
            </label>
          ))}
        </div>

        {/* Time-Based Filters */}
        <div>
          <h4>Time-Based Filters</h4>
          {[
            { value: 'all', label: 'All tasks' },
            { value: '1w', label: 'Tasks within 1 week' },
            { value: '2w', label: 'Tasks within 2 weeks' },
            { value: '3w', label: 'Tasks within 3 weeks' }
          ].map(opt => (
            <label key={opt.value} style={{ display: 'block', marginBottom: '4px' }}>
              <input
                type="radio"
                name="timeFilter"
                value={opt.value}
                checked={timeFilter === opt.value}
                onChange={() => setTimeFilter(opt.value as typeof timeFilter)}
              />{' '}
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {selectedDate && (
        <TaskModal
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
          onSave={task => {
            addTask(task)
            setSelectedDate(null)
          }}
        />
      )}
    </div>
  )
}
