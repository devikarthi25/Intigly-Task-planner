import React from 'react'
import { Calendar, dateFnsLocalizer, ToolbarProps } from 'react-big-calendar'
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import enUS from 'date-fns/locale/en-US'
import { Task } from '../types'

const locales = { 'en-US': enUS }
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales
})

type Props = {
  tasks: Task[]
  onEventChange: (id: string, startISO: string, endISO: string) => void
  onSlotSelect: (date: Date) => void
}

const DnDCalendar = withDragAndDrop(Calendar)

function CustomToolbar(toolbar: ToolbarProps) {
  const goToBack = () => toolbar.onNavigate('PREV')
  const goToNext = () => toolbar.onNavigate('NEXT')
  const goToToday = () => toolbar.onNavigate('TODAY')

  return (
    <div
      className="rbc-toolbar"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button onClick={goToBack} className="nav-btn" title="Previous Month">
          <i className="fas fa-chevron-left"></i>
        </button>
        <button onClick={goToToday} className="nav-btn" title="Today">
          <i className="fas fa-calendar-day"></i>
        </button>
        <button onClick={goToNext} className="nav-btn" title="Next Month">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
      <span
        className="rbc-toolbar-label"
        style={{
          fontSize: '1.1rem',
          fontWeight: '500',
          display: 'block',
          textAlign: 'end',
        }}
      >
        {toolbar.label}
      </span>
    </div>
  )
}

export default function CalendarView({ tasks, onEventChange, onSlotSelect }: Props) {
  const events = tasks.map(t => ({
    id: t.id,
    title: t.title,
    start: new Date(t.start),
    end: new Date(t.end),
    allDay: false,
    resource: t
  }))

  const onEventDrop = ({ event, start, end }: any) => {
    onEventChange(event.id, start.toISOString(), end.toISOString())
  }

  const onEventResize = ({ event, start, end }: any) => {
    onEventChange(event.id, start.toISOString(), end.toISOString())
  }

  const eventPropGetter = (event: any) => {
    const task: Task = event.resource
    return {
      style: {
        backgroundColor: task.color || '#3b82f6',
        borderRadius: 6,
        padding: '4px',
        color: '#fff'
      }
    }
  }

  return (
    <div style={{ height: '75vh', padding: 12 }}>
      <DnDCalendar
        localizer={localizer}
        events={events}
        defaultView="month"
        views={['month']}
        onEventDrop={onEventDrop}
        onEventResize={onEventResize}
        resizable
        selectable
        onSelectSlot={(slotInfo: any) => onSlotSelect(slotInfo.start)}
        eventPropGetter={eventPropGetter}
        components={{
          toolbar: CustomToolbar
        }}
      />
    </div>
  )
}
