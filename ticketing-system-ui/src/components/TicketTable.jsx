import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Checkbox, Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { format } from 'date-fns';

function TicketTable({ tickets, onEdit, onToggleComplete }) {
  return (
    <TableContainer component={Paper} sx={{ mb: 2 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Done</TableCell>
            <TableCell>Issue</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tickets.map(ticket => (
            <TableRow key={ticket.id} hover>
              <TableCell>
                <Checkbox
                  checked={ticket.completed}
                  onChange={() => onToggleComplete(ticket)}
                  color="primary"
                />
              </TableCell>
              <TableCell sx={ticket.completed ? { textDecoration: 'line-through', color: 'text.disabled' } : {}}>
                {ticket.issue}
              </TableCell>
              <TableCell>
                {ticket.dueDate ? format(new Date(ticket.dueDate), 'yyyy-MM-dd') : ''}
              </TableCell>
              <TableCell>
                <Chip label={ticket.priority} size="small" color={ticket.priority === 'High' ? 'error' : ticket.priority === 'Medium' ? 'warning' : 'default'} />
              </TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEdit(ticket)} size="small" color="primary">
                  <EditIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TicketTable;
