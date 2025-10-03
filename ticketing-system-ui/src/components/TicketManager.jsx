import React, { useState, useMemo, useRef, useEffect } from "react";
import { Container, Typography, Fab, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useForm } from "react-hook-form";
import FilterBar from "./ui/FilterBar";
import Loading from "./ui/Loading";
import ConfirmDialog from "./ui/ConfirmDialog";
import SnackbarAlert from "./ui/SnackbarAlert";
import TicketFormDialog from "./TicketFormDialog";
import TicketDataGrid from "./TicketDataGrid";
import {
  useGetTickets,
  useCreateTicket,
  useDeleteTicket,
  useUpdateTicket,
} from "../hooks/useTickets";
import TicketCalendar from "./TicketCalendar";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../utils/theme";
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

function TicketManager() {
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState("priority");
  const [sortOrder, setSortOrder] = useState("asc");
  const [startDate, setStartDate] = useState(getTodayISO());
  const [endDate, setEndDate] = useState(getLastDayOfMonthISO());
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  const { data, isLoading, error } = useGetTickets({
    sortBy,
    order: sortOrder,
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
      issue: "",
      customerId: "",
      dueDate: "",
      priority: "",
      status: "OPEN",
    },
  });

  // Set up API feedback listener
  useEffect(() => {
    const handleApiFeedback = (message) => {
      setSnackbar({ open: true, message, severity: "info" });
    };

    api.onApiFeedback(handleApiFeedback);
  }, []);

  // Snackbar helper functions
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleSortChange = (sortModel) => {
    if (sortModel.length > 0) {
      const { field, sort } = sortModel[0];
      setSortBy(field);
      setSortOrder(sort);
      setPage(0); // Reset to first page when sorting changes
    } else {
      // No sorting applied, use default
      setSortBy("priority");
      setSortOrder("asc");
      setPage(0);
    }
  };

  const onSubmit = (values) => {
    const submitValues = {
      issue: values.issue,
      customerId: Number(values.customerId),
      status: editId ? values.status : "OPEN", // Use form status for updates, OPEN for new tickets
      dueDate: values.dueDate,
      priority: Number(values.priority),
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
            showSnackbar("Ticket updated successfully!", "success");
          },
          onError: (error) => {
            console.error("Update failed:", error);
            showSnackbar("Failed to update ticket. Please try again.", "error");
          },
        }
      );
    } else {
      createTicket.mutate(submitValues, {
        onSuccess: () => {
          setShowForm(false);
          reset();
          showSnackbar("Ticket created successfully!", "success");
        },
        onError: (error) => {
          console.error("Create failed:", error);
          showSnackbar("Failed to create ticket. Please try again.", "error");
        },
      });
    }
  };

  const handleEdit = (ticket) => {
    setEditId(ticket.id);
    setValue("issue", ticket.issue);
    setValue("customerId", ticket.customerId);
    setValue("status", ticket.status);
    setValue("dueDate", ticket.dueDate ? ticket.dueDate.slice(0, 10) : "");
    setValue("priority", ticket.priority);
    setShowForm(true);
  };

  const handleToggleComplete = (ticket) => {
    const isResolved = ticket.status === "RESOLVED";
    const newStatus = isResolved ? "OPEN" : "RESOLVED";

    updateTicket.mutate(
      {
        id: ticket.id,
        issue: ticket.issue,
        customerId: ticket.customerId,
        status: newStatus,
        dueDate: ticket.dueDate,
        priority: Number(ticket.priority),
      },
      {
        onSuccess: () => {
          const action =
            newStatus === "RESOLVED" ? "marked as resolved" : "reopened";
          showSnackbar(`Ticket ${action} successfully!`, "success");
        },
        onError: (error) => {
          console.error("Status update failed:", error);
          showSnackbar(
            "Failed to update ticket status. Please try again.",
            "error"
          );
        },
      }
    );
  };

  const handleDelete = (id) => {
    const ticket = filteredTickets.find((t) => t.id === id);
    setTicketToDelete(ticket);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (ticketToDelete) {
      deleteTicket.mutate(ticketToDelete.id, {
        onSuccess: () => {
          setDeleteConfirmOpen(false);
          setTicketToDelete(null);
          showSnackbar("Ticket deleted successfully!", "success");
        },
        onError: (error) => {
          console.error("Delete failed:", error);
          setDeleteConfirmOpen(false);
          setTicketToDelete(null);
          showSnackbar("Failed to delete ticket. Please try again.", "error");
        },
      });
    }
  };

  const cancelDelete = () => {
    setDeleteConfirmOpen(false);
    setTicketToDelete(null);
  };

  const filteredTickets = useMemo(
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
    <ThemeProvider theme={theme}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          Ticketing System
        </Typography>
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: "fixed", bottom: 32, right: 32, zIndex: 1000 }}
          onClick={() => {
            setShowForm(true);
            setEditId(null);
            reset({
              issue: "",
              customerId: "",
              dueDate: getTodayISO(),
              priority: "",
              status: "OPEN",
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
            updateTicket.mutate(
              {
                id: editId,
                ...values,
                status: "RESOLVED",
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
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            onClear={() => {
              setStartDate("");
              setEndDate("");
            }}
          />
          {/* Ticket DataGrid */}
          {isLoading ? (
            <Loading />
          ) : error ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <Typography color="error">Failed to load tickets</Typography>
            </Box>
          ) : (
            <TicketDataGrid
              tickets={filteredTickets || []}
              onEdit={handleEdit}
              onDelete={handleDelete}
              page={page}
              pageSize={rowsPerPage}
              onPageChange={setPage}
              onPageSizeChange={(newPageSize) => {
                setRowsPerPage(newPageSize);
                setPage(0);
              }}
              totalCount={totalCount}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
            />
          )}
          <Box sx={{ mt: 3 }}>
            <TicketCalendar
              tickets={filteredTickets}
              onEventClick={(ticket) => {
                eventClickedRef.current = true;
                handleEdit(ticket);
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
                  issue: "",
                  customerId: "",
                  dueDate: localDate,
                  priority: "",
                  status: "OPEN",
                });
              }}
            />
          </Box>
        </Box>

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          open={deleteConfirmOpen}
          onClose={cancelDelete}
          onConfirm={confirmDelete}
          title="Confirm Delete"
          message="Are you sure you want to delete this ticket? This action cannot be undone."
        >
          {ticketToDelete && (
            <Box sx={{ p: 1, bgcolor: "grey.100", borderRadius: 1 }}>
              <strong>Issue:</strong> {ticketToDelete.issue}
              <br />
              <strong>Customer ID:</strong> {ticketToDelete.customerId}
              <br />
              <strong>Priority:</strong> {ticketToDelete.priority}
            </Box>
          )}
        </ConfirmDialog>

        {/* Snackbar for feedback messages */}
        <SnackbarAlert
          open={snackbar.open}
          onClose={closeSnackbar}
          severity={snackbar.severity}
          message={snackbar.message}
        />
      </Container>
    </ThemeProvider>
  );
}

export default TicketManager;
