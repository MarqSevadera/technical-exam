import React, { useState, useMemo, useRef } from 'react';
import {
  CircularProgress, Container, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Typography, Fab, Checkbox, Box
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useForm } from 'react-hook-form';
import FilterBar from './ui/FilterBar';
import TicketFormDialog from './TicketFormDialog';
import { useGetTickets, useCreateTicket, useDeleteTicket, useUpdateTicket } from '../hooks/useTickets';
import TicketCalendar from './TicketCalendar';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../utils/theme';


function getTodayISO() {
  const today = new Date();
  return today.toISOString().slice(0, 10);
}
function getLastDayOfMonthISO() {
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return lastDay.toISOString().slice(0, 10);
}


function TicketManager() {
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState('priority');
  const [startDate, setStartDate] = useState(getTodayISO());
  const [endDate, setEndDate] = useState(getLastDayOfMonthISO());
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { data, isLoading, error } = useGetTickets({
    sortBy,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    page, // Backend is 0-based
    size: rowsPerPage,
  });
  const createTicket = useCreateTicket();
  const deleteTicket = useDeleteTicket();
  const updateTicket = useUpdateTicket();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      issue: '',
      dueDate: '',
      priority: '',
    },
  });

  const onSubmit = values => {
    const submitValues = {
      ...values,
      priority: values.priority === '' ? undefined : Number(values.priority),
    };
    if (editId) {
      updateTicket.mutate(
        {
          id: editId,
          ...submitValues,
        },
        {
          onSuccess: () => {
            setEditId(null);
            setShowForm(false);
            reset();
          },
        }
      );
    } else {
      createTicket.mutate(submitValues, {
        onSuccess: () => {
          setShowForm(false);
          reset();
        },
      });
    }
  };

  const handleEdit = ticket => {
    setEditId(ticket.id);
    setValue('issue', ticket.issue);
    setValue('dueDate', ticket.dueDate ? ticket.dueDate.slice(0, 10) : '');
    setValue('priority', ticket.priority);
    setShowForm(true);
  };

  const handleToggleComplete = ticket => {
    let priority = Number(ticket.priority);
    if (!priority || isNaN(priority) || priority < 1) priority = 1;
      updateTicket.mutate({
        id: ticket.id,
        issue: ticket.issue,
        dueDate: ticket.dueDate,
        priority,
      });
  };

  const handleDelete = id => {
    deleteTicket.mutate(id);
  };

  const filteredTickets = useMemo(() => (data && data.data ? data.data : []), [data]);

  // Use totalPages from API response to control pagination
  const totalPages = data && typeof data.totalPages === 'number' ? data.totalPages : 1;
  const totalCount = totalPages * rowsPerPage;

  // Workaround for react-big-calendar v1.19.4: prevent both add and edit dialogs from opening
  const eventClickedRef = useRef(false);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          Ticketing System
        </Typography>
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}
          onClick={() => {
            setShowForm(true);
            setEditId(null);
            reset({
              issue: '',
              dueDate: getTodayISO(),
              priority: '',
            });
          }}
        >
          <AddIcon />
        </Fab>
        <TicketFormDialog
          open={showForm || editId !== null}
          onClose={() => {
            setEditId(null);
            setShowForm(false);
            reset();
          }}
          control={control}
          errors={errors}
          handleSubmit={handleSubmit(onSubmit)}
          editId={editId}
          onComplete={() => {
            const values = control._formValues;
        updateTicket.mutate({
          id: editId,
          ...values,
          completed: true,
        }, {
          onSuccess: () => {
            setEditId(null);
            setShowForm(false);
            reset();
          },
        });
          }}
        />
        <Box sx={{ mt: 2 }}>
          <FilterBar
            sortBy={sortBy}
            setSortBy={setSortBy}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            onClear={() => {
              setSortBy('priority');
              setStartDate('');
              setEndDate('');
            }}
          />
          {/* Ticket Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Complete</TableCell>
                  <TableCell>Issue</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : error ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Typography color="error">Failed to load tickets</Typography>
                    </TableCell>
                  </TableRow>
                ) : filteredTickets && filteredTickets.length > 0 ? (
                  filteredTickets.map(ticket => (
                    <TableRow key={ticket.id} hover style={{ cursor: 'pointer' }} onClick={e => {
                      if (
                        (e.target.closest('button')) ||
                        (e.target.closest('input[type="checkbox"]'))
                      )
                        return;
                      handleEdit(ticket);
                    }}>
                      <TableCell>
                        <Checkbox checked={!!ticket.status} onChange={() => handleToggleComplete(ticket)} color="success" />
                      </TableCell>
                      <TableCell>
                        <span style={ticket.completed ? { textDecoration: 'line-through', color: '#888' } : {}}>{ticket.issue}</span>
                      </TableCell>
                      <TableCell>
                        <span style={ticket.completed ? { textDecoration: 'line-through', color: '#888' } : {}}>{ticket.dueDate ? ticket.dueDate.slice(0, 10) : ''}</span>
                      </TableCell>
                      <TableCell>
                        <span style={ticket.completed ? { textDecoration: 'line-through', color: '#888' } : {}}>{ticket.priority}</span>
                      </TableCell>
                      <TableCell align="right">
                        <IconButton onClick={() => handleEdit(ticket)} color="primary">
                          <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(ticket.id)} color="error">
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Typography>No tickets found.</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <TablePagination
              component="div"
              count={totalCount}
              page={page}
              onPageChange={(e, newPage) => {
                if (newPage < totalPages) setPage(newPage);
              }}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={e => {
                setRowsPerPage(parseInt(e.target.value, 10));
                setPage(0);
              }}
              rowsPerPageOptions={[5, 10, 25, 50]}
              nextIconButtonProps={{ disabled: page >= totalPages - 1 }}
            />
          </TableContainer>
          <Box sx={{ mt: 3 }}>
            <TicketCalendar
              tickets={filteredTickets}
              onEventClick={ticket => {
                eventClickedRef.current = true;
                handleEdit(ticket);
              }}
              onDateClick={date => {
                if (eventClickedRef.current) {
                  eventClickedRef.current = false;
                  return;
                }
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const clicked = new Date(date.getTime());
                clicked.setHours(0, 0, 0, 0);
                if (clicked.getTime() < today.getTime()) return;
                const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
                  .toISOString()
                  .slice(0, 10);
                setShowForm(true);
                setEditId(null);
                reset({
                  issue: '',
                  dueDate: localDate,
                  priority: '',
                });
              }}
            />
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default TicketManager;
