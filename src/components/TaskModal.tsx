import React, { useState } from 'react'
import { Task } from '../types'

type Props = {
  date: Date
  onSave: (task: Task) => void
  onClose: () => void
}

function isoWithTime(d: Date, timeStr?: string){
  if(!timeStr) return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, 0).toISOString()
  const [hh,mm] = timeStr.split(':').map(Number)
  const nd = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh||9, mm||0)
  return nd.toISOString()
}

export default function TaskModal({ date, onSave, onClose }: Props){
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('10:00')
  const [category, setCategory] = useState<Task['category']>('To Do')
  const [color, setColor] = useState('#3b82f6')

  return (
    <div className='modal-backdrop' onClick={onClose}>
      <div className='modal' onClick={e=> e.stopPropagation()}>
        <h3>New Task — {date.toDateString()}</h3>
        <label>Title</label>
        <input value={title} onChange={e=> setTitle(e.target.value)} />
        <label>Category
        </label>
          <select value={category} onChange={e=> setCategory(e.target.value as any)}>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        <div style={{ display:'flex', gap:8, justifyContent:'flex-end', marginTop:16 }}>
          <button className='btn btn1' onClick={onClose}>Cancel</button>
          <button className='btn btn2' onClick={()=> {
            if(!title.trim()) return alert('Please enter a title')
            const task: Task = {
              id: Date.now().toString(36),
              title: title.trim(),
              notes: notes.trim(),
              start: isoWithTime(date, startTime),
              end: isoWithTime(date, endTime),
              category,
              color
            }
            onSave(task)
          }}>Save</button>
        </div>
      </div>
    </div>
  )
}
