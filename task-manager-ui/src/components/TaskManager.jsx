import React, { useState, useMemo, useRef } from 'react';
import {
  CircularProgress, Container, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Typography, Fab, Checkbox, Box
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useForm } from 'react-hook-form';
import CategoryChips from './ui/CategoryChips';
import FilterBar from './ui/FilterBar';
import TaskFormDialog from './TaskFormDialog';
import { useGetTasks, useCreateTask, useDeleteTask, useUpdateTask } from '../hooks/useTasks';
import TaskCalendar from './TaskCalendar';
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


function TaskManager() {
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState('priority');
  const [startDate, setStartDate] = useState(getTodayISO());
  const [endDate, setEndDate] = useState(getLastDayOfMonthISO());
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { data, isLoading, error } = useGetTasks({
    sortBy,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    page, // Backend is 0-based
    size: rowsPerPage,
  });
  const createTask = useCreateTask();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      dueDate: '',
      priority: '',
      category: '',
    },
  });

  const onSubmit = values => {
    const submitValues = {
      ...values,
      priority: values.priority === '' ? undefined : Number(values.priority),
    };
    if (editId) {
      updateTask.mutate(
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
      createTask.mutate(submitValues, {
        onSuccess: () => {
          setShowForm(false);
          reset();
        },
      });
    }
  };

  const handleEdit = task => {
    setEditId(task.id);
    setValue('title', task.title);
    setValue('description', task.description);
    setValue('dueDate', task.dueDate ? task.dueDate.slice(0, 10) : '');
    setValue('priority', task.priority);
    setValue('category', task.category);
    setValue('completed', task.completed);
    setShowForm(true);
  };

  const handleToggleComplete = task => {
    // Ensure all required fields are present, including category and valid priority
    let priority = Number(task.priority);
    if (!priority || isNaN(priority) || priority < 1) priority = 1;
      updateTask.mutate({
        id: task.id,
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        priority,
        category: task.category,
        completed: !task.completed,
      });
  };

  const handleDelete = id => {
    deleteTask.mutate(id);
  };

  const filteredTasks = useMemo(() => (data && data.data ? data.data : []), [data]);

  // Use totalPages from API response to control pagination
  const totalPages = data && typeof data.totalPages === 'number' ? data.totalPages : 1;
  const totalCount = totalPages * rowsPerPage;

  // Workaround for react-big-calendar v1.19.4: prevent both add and edit dialogs from opening
  const eventClickedRef = useRef(false);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          Personal Task Manager
        </Typography>
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}
          onClick={() => {
            setShowForm(true);
            setEditId(null);
            reset({
              title: '',
              description: '',
              dueDate: getToday(),
              priority: '',
              category: '',
            });
          }}
        >
          <AddIcon />
        </Fab>
        <TaskFormDialog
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
            // Mark as complete and update, using current form values as-is
            const values = control._formValues;
        updateTask.mutate({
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
          {/* Task Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Complete</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Category</TableCell>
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
                      <Typography color="error">Failed to load tasks</Typography>
                    </TableCell>
                  </TableRow>
                ) : filteredTasks && filteredTasks.length > 0 ? (
                  filteredTasks.map(task => (
                    <TableRow key={task.id} hover style={{ cursor: 'pointer' }} onClick={e => {
                      if (
                        (e.target.closest('button')) ||
                        (e.target.closest('input[type="checkbox"]'))
                      )
                        return;
                      handleEdit(task);
                    }}>
                      <TableCell>
                        <Checkbox checked={!!task.completed} onChange={() => handleToggleComplete(task)} color="success" />
                      </TableCell>
                      <TableCell>
                        <span style={task.completed ? { textDecoration: 'line-through', color: '#888' } : {}}>{task.title}</span>
                      </TableCell>
                      <TableCell>
                        <span style={task.completed ? { textDecoration: 'line-through', color: '#888' } : {}}>{task.dueDate ? task.dueDate.slice(0, 10) : ''}</span>
                      </TableCell>
                      <TableCell>
                        <span style={task.completed ? { textDecoration: 'line-through', color: '#888' } : {}}>{task.priority}</span>
                      </TableCell>
                      <TableCell>
                        {task.category ? (
                          <CategoryChips categories={[task.category]} completed={task.completed} />
                        ) : null}
                      </TableCell>
                      <TableCell align="right">
                        <IconButton onClick={() => handleEdit(task)} color="primary">
                          <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(task.id)} color="error">
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Typography>No tasks found.</Typography>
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
                // Prevent going past last page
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
            <TaskCalendar
              tasks={filteredTasks}
              onEventClick={task => {
                eventClickedRef.current = true;
                handleEdit(task);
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
                  title: '',
                  description: '',
                  dueDate: localDate,
                  priority: '',
                  category: '',
                });
              }}
            />
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default TaskManager;
