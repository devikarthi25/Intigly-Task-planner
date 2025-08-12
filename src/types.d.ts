export type Task = {
  id: string
  title: string
  start: string // ISO datetime
  end: string   // ISO datetime
  category: 'To Do' | 'In Progress' | 'Pending' | 'Completed'
  color?: string
  notes?: string
}
