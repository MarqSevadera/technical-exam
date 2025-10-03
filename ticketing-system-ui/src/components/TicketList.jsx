import React from 'react';
import TicketTable from './TicketTable';
import NoTicketsPlaceholder from './ui/NoTicketsPlaceholder';

function TicketList({ tickets, onEdit, onToggleComplete }) {
  if (!tickets?.length) return <NoTicketsPlaceholder />;
  return <TicketTable tickets={tickets} onEdit={onEdit} onToggleComplete={onToggleComplete} />;
}

export default TicketList;
