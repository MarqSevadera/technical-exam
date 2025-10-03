import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Checkbox, Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import CategoryChips from './CategoryChips';
import { format } from 'date-fns';

function TaskTable({ tasks, onEdit, onToggleComplete }) {
  return (
    <TableContainer component={Paper} sx={{ mb: 2 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Done</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Category</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map(task => (
            <TableRow key={task.id} hover>
              <TableCell>
                <Checkbox
                  checked={task.completed}
                  onChange={() => onToggleComplete(task)}
                  color="primary"
                />
              </TableCell>
              <TableCell sx={task.completed ? { textDecoration: 'line-through', color: 'text.disabled' } : {}}>
                {task.title}
              </TableCell>
              <TableCell sx={task.completed ? { textDecoration: 'line-through', color: 'text.disabled' } : {}}>
                {task.description}
              </TableCell>
              <TableCell>
                {task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : ''}
              </TableCell>
              <TableCell>
                <Chip label={task.priority} size="small" color={task.priority === 'High' ? 'error' : task.priority === 'Medium' ? 'warning' : 'default'} />
              </TableCell>
              <TableCell>
                <CategoryChips categories={task.categories} />
              </TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEdit(task)} size="small" color="primary">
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

export default TaskTable;
