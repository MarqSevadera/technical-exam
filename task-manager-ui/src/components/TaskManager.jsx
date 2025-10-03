import React, { useState, useMemo, useRef, useEffect } from "react";
import { Container, Typography, Fab, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useForm } from "react-hook-form";
import FilterBar from "./ui/FilterBar";
import TaskTable from "./TaskTable";
import TaskFormDialog from "./TaskFormDialog";
import SnackbarAlert from "./ui/SnackbarAlert";
import {
  useGetTasks,
  useCreateTask,
  useDeleteTask,
  useUpdateTask,
} from "../hooks/useTasks";
import TaskCalendar from "./TaskCalendar";
import api from "../utils/api";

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
  const [sortBy, setSortBy] = useState("priority");
  const [startDate, setStartDate] = useState(getTodayISO());
  const [endDate, setEndDate] = useState(getLastDayOfMonthISO());
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Snackbar state for API feedback
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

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

  // Listen for API feedback messages
  useEffect(() => {
    const handleApiFeedback = (feedback) => {
      if (typeof feedback === "string") {
        // Handle legacy string messages
        setSnackbar({
          open: true,
          message: feedback,
          severity: "info",
        });
      } else if (feedback && feedback.type && feedback.message) {
        // Handle structured feedback
        setSnackbar({
          open: true,
          message: feedback.message,
          severity: feedback.type,
        });
      }
    };

    const unsubscribe = api.onApiFeedback(handleApiFeedback);

    // Cleanup listener on component unmount
    return unsubscribe;
  }, []);

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      dueDate: "",
      priority: "",
      category: "",
    },
  });

  const onSubmit = (values) => {
    const submitValues = {
      ...values,
      priority: values.priority === "" ? undefined : Number(values.priority),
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

  const handleEdit = (task) => {
    setEditId(task.id);
    setValue("title", task.title);
    setValue("description", task.description);
    setValue("dueDate", task.dueDate ? task.dueDate.slice(0, 10) : "");
    setValue("priority", task.priority);
    setValue("category", task.category);
    setValue("completed", task.completed);
    setShowForm(true);
  };

  const handleToggleComplete = (task) => {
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

  const handleDelete = (id) => {
    deleteTask.mutate(id);
  };

  const filteredTasks = useMemo(
    () => (data && data.data ? data.data : []),
    [data]
  );

  // Use totalPages from API response to control pagination
  const totalPages =
    data && typeof data.totalPages === "number" ? data.totalPages : 1;
  const totalCount = totalPages * rowsPerPage;

  // Workaround for react-big-calendar v1.19.4: prevent both add and edit dialogs from opening
  const eventClickedRef = useRef(false);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box
        sx={{
          textAlign: "center",
          mb: 4,
          background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
          borderRadius: 3,
          p: 4,
          color: "white",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            pointerEvents: "none",
          },
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 1,
            textShadow: "0 2px 4px rgba(0,0,0,0.3)",
            position: "relative",
            zIndex: 1,
          }}
        >
          Personal Task Manager
        </Typography>
        <Typography
          variant="h6"
          sx={{
            opacity: 0.9,
            position: "relative",
            zIndex: 1,
          }}
        >
          Stay organized and boost your productivity
        </Typography>
      </Box>
      <Fab
        color="primary"
        aria-label="add task"
        sx={{
          position: "fixed",
          bottom: { xs: 16, sm: 32 },
          right: { xs: 16, sm: 32 },
          zIndex: 1000,
          width: 64,
          height: 64,
          "& .MuiSvgIcon-root": {
            fontSize: "2rem",
          },
        }}
        onClick={() => {
          setShowForm(true);
          setEditId(null);
          reset({
            title: "",
            description: "",
            dueDate: getTodayISO(),
            priority: "",
            category: "",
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
          updateTask.mutate(
            {
              id: editId,
              ...values,
              completed: true,
            },
            {
              onSuccess: () => {
                setEditId(null);
                setShowForm(false);
                reset();
              },
            }
          );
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
            setSortBy("priority");
            setStartDate("");
            setEndDate("");
          }}
        />

        <TaskTable
          tasks={filteredTasks}
          isLoading={isLoading}
          error={error}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
          page={page}
          rowsPerPage={rowsPerPage}
          totalCount={totalCount}
          totalPages={totalPages}
          onPageChange={(e, newPage) => {
            // Prevent going past last page
            if (newPage < totalPages) setPage(newPage);
          }}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          isFiltered={!!(startDate || endDate || sortBy !== "priority")}
          onAddTask={() => {
            setEditId(null);
            setShowForm(true);
            reset({
              title: "",
              description: "",
              dueDate: getTodayISO(),
              priority: "",
              category: "",
            });
          }}
        />
        <Box sx={{ mt: 3 }}>
          <TaskCalendar
            tasks={filteredTasks}
            onEventClick={(task) => {
              eventClickedRef.current = true;
              handleEdit(task);
            }}
            onDateClick={(date) => {
              if (eventClickedRef.current) {
                eventClickedRef.current = false;
                return;
              }
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const clicked = new Date(date.getTime());
              clicked.setHours(0, 0, 0, 0);
              if (clicked.getTime() < today.getTime()) return;
              const localDate = new Date(
                date.getTime() - date.getTimezoneOffset() * 60000
              )
                .toISOString()
                .slice(0, 10);
              setShowForm(true);
              setEditId(null);
              reset({
                title: "",
                description: "",
                dueDate: localDate,
                priority: "",
                category: "",
              });
            }}
          />
        </Box>
      </Box>

      <SnackbarAlert
        open={snackbar.open}
        onClose={handleCloseSnackbar}
        severity={snackbar.severity}
        message={snackbar.message}
      />
    </Container>
  );
}

export default TaskManager;
