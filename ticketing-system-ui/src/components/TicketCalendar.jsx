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


function TicketCalendar({ tickets, onEventClick, onDateClick }) {
  const events = React.useMemo(
    () =>
      (tickets || []).map(ticket => {
        const date = new Date(ticket.dueDate);
        return {
          issue: ticket.issue,
          start: date,
          end: date,
          allDay: true,
          resource: ticket,
        };
      }),
    [tickets]
  );

  return (
    <Paper sx={{ p: 2, height: 600 }}>
      <Typography variant="h6" gutterBottom>
        Ticket Calendar
      </Typography>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        popup
        selectable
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

export default TicketCalendar;
