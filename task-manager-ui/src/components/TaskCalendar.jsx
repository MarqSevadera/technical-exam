
import React from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './calendarOverrides.css';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

const CATEGORY_COLORS = {
  Work: '#1976d2',
  Personal: '#9c27b0',
  Health: '#43a047',
  Finance: '#ffa000',
  Other: '#757575',
};

function TaskCalendar({ tasks, onEventClick, onDateClick }) {
  const events = React.useMemo(
    () =>
      tasks.map(task => {
        const date = new Date(task.dueDate);
        return {
          title: task.title,
          start: date,
          end: date,
          allDay: true,
          resource: task,
          completed: !!task.completed,
          category: task.category,
        };
      }),
    [tasks]
  );

  return (
    <Paper sx={{ p: 2, height: 600 }}>
      <Typography variant="h6" gutterBottom>
        Task Calendar
      </Typography>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        popup
        selectable
        components={{
          event: ({ event }) => {
            const bgColor = CATEGORY_COLORS[event.category] || '#bdbdbd';
            return (
              <span
                style={{
                  background: bgColor,
                  color: '#fff',
                  borderRadius: 6,
                  padding: '2px 8px',
                  display: 'inline-block',
                  textDecoration: event.completed ? 'line-through' : undefined,
                  opacity: event.completed ? 0.6 : 1,
                }}
              >
                {event.title}
              </span>
            );
          },
        }}
        onSelectEvent={event => {
          if (onEventClick) onEventClick(event.resource);
        }}
        onSelectSlot={slotInfo => {
          if (typeof onDateClick === 'function' && slotInfo && slotInfo.start) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const clicked = new Date(slotInfo.start.getTime());
            clicked.setHours(0, 0, 0, 0);
            if (clicked.getTime() < today.getTime()) return;
            onDateClick(slotInfo.start);
          }
        }}
      />
    </Paper>
  );
}

export default TaskCalendar;
