import React from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import {
  getPriorityCalendarStyle,
  getPriorityLabel,
} from "../utils/priorityColors";

const locales = { "en-US": enUS };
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
      (tickets || []).map((ticket) => {
        const date = new Date(ticket.dueDate);
        const priorityText = `${getPriorityLabel(ticket.priority)} priority`;

        const statusText = ticket.status === "RESOLVED" ? "Resolved" : "Open";

        return {
          title: ticket.issue,
          start: date,
          end: date,
          allDay: true,
          resource: ticket,
          // ARIA accessibility attributes
          ariaLabel: `${
            ticket.issue
          }. ${priorityText}. Status: ${statusText}. Due date: ${date.toLocaleDateString()}. Customer ID: ${
            ticket.customerId
          }. Click to edit.`,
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
        titleAccessor="title"
        style={{ height: 500 }}
        popup
        selectable
        aria-label="Ticket calendar showing due dates for tickets"
        messages={{
          allDay: "All day event",
          previous: "Previous month",
          next: "Next month",
          today: "Go to today",
          month: "Month view",
          week: "Week view",
          day: "Day view",
          agenda: "Agenda view",
          event: "Ticket",
          noEventsInRange: "No tickets scheduled in this date range",
        }}
        onSelectEvent={(event) => {
          if (onEventClick) onEventClick(event.resource);
        }}
        onSelectSlot={(slotInfo) => {
          if (typeof onDateClick === "function" && slotInfo && slotInfo.start) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const clicked = new Date(slotInfo.start.getTime());
            clicked.setHours(0, 0, 0, 0);
            if (clicked.getTime() < today.getTime()) return;
            onDateClick(slotInfo.start);
          }
        }}
        eventPropGetter={(event) => {
          const ticket = event.resource;
          const isResolved = ticket.status === "RESOLVED";
          const priority = ticket.priority || 3;

          return {
            style: getPriorityCalendarStyle(priority, isResolved),
            "aria-label": event.ariaLabel,
            "aria-describedby": `ticket-${ticket.id}`,
            role: "button",
            tabIndex: 0,
          };
        }}
      />
    </Paper>
  );
}

export default TicketCalendar;
