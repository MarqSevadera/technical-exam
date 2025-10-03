import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  IconButton,
  Checkbox,
  Box,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CategoryChips from "./ui/CategoryChips";
import Loading from "./ui/Loading";
import NoTasksPlaceholder from "./ui/NoTasksPlaceholder";

function TaskTable({
  tasks,
  isLoading,
  error,
  onEdit,
  onDelete,
  onToggleComplete,
  page,
  rowsPerPage,
  totalCount,
  totalPages,
  onPageChange,
  onRowsPerPageChange,
  onAddTask,
  isFiltered,
}) {
  return (
    <TableContainer
      component={Paper}
      sx={{
        mb: 3,
        overflow: "hidden",
        "& .MuiTable-root": {
          minWidth: 650,
        },
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: "10%" }}>Status</TableCell>
            <TableCell sx={{ width: "30%", fontWeight: 600 }}>Title</TableCell>
            <TableCell sx={{ width: "15%", fontWeight: 600 }}>
              Due Date
            </TableCell>
            <TableCell sx={{ width: "10%", fontWeight: 600 }}>
              Priority
            </TableCell>
            <TableCell sx={{ width: "20%", fontWeight: 600 }}>
              Category
            </TableCell>
            <TableCell align="right" sx={{ width: "15%", fontWeight: 600 }}>
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={6} sx={{ border: 0, p: 0 }}>
                <Loading message="Loading your tasks..." />
              </TableCell>
            </TableRow>
          ) : error ? (
            <TableRow>
              <TableCell colSpan={6} sx={{ border: 0, p: 0 }}>
                <Paper
                  elevation={2}
                  sx={{
                    p: 4,
                    m: 2,
                    textAlign: "center",
                    borderRadius: 3,
                    backgroundColor: "error.light",
                    color: "error.dark",
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    Failed to load tasks
                  </Typography>
                  <Typography variant="body2">
                    Please check your connection and try again
                  </Typography>
                </Paper>
              </TableCell>
            </TableRow>
          ) : tasks && tasks.length > 0 ? (
            tasks.map((task) => (
              <TableRow
                key={task.id}
                hover
                sx={{
                  cursor: "pointer",
                  opacity: task.completed ? 0.7 : 1,
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    backgroundColor: task.completed
                      ? "rgba(16, 185, 129, 0.05)"
                      : "rgba(37, 99, 235, 0.05)",
                    transform: "translateY(-1px)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  },
                }}
                onClick={(e) => {
                  if (
                    e.target.closest("button") ||
                    e.target.closest('input[type="checkbox"]')
                  )
                    return;
                  onEdit(task);
                }}
              >
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Checkbox
                      checked={!!task.completed}
                      onChange={() => onToggleComplete(task)}
                      color="success"
                      sx={{
                        "&.Mui-checked": {
                          color: "#10b981",
                        },
                      }}
                    />
                    {task.completed && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: "success.main",
                          fontWeight: 500,
                          textTransform: "uppercase",
                          fontSize: "0.65rem",
                        }}
                      >
                        Done
                      </Typography>
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography
                    variant="body1"
                    sx={{
                      textDecoration: task.completed ? "line-through" : "none",
                      color: task.completed ? "text.disabled" : "text.primary",
                      fontWeight: task.completed ? 400 : 500,
                      transition: "all 0.2s ease-in-out",
                    }}
                  >
                    {task.title}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    variant="body2"
                    sx={{
                      textDecoration: task.completed ? "line-through" : "none",
                      color: task.completed
                        ? "text.disabled"
                        : "text.secondary",
                      fontFamily: "monospace",
                    }}
                  >
                    {task.dueDate ? task.dueDate.slice(0, 10) : "No date"}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 2,
                      backgroundColor: task.completed
                        ? "grey.100"
                        : task.priority >= 8
                        ? "error.light"
                        : task.priority >= 5
                        ? "warning.light"
                        : "success.light",
                      color: task.completed
                        ? "grey.600"
                        : task.priority >= 8
                        ? "error.dark"
                        : task.priority >= 5
                        ? "warning.dark"
                        : "success.dark",
                      fontWeight: 600,
                      fontSize: "0.8rem",
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.priority || "Low"}
                  </Box>
                </TableCell>
                <TableCell>
                  {task.category ? (
                    <CategoryChips
                      categories={[task.category]}
                      completed={task.completed}
                    />
                  ) : (
                    <Typography variant="caption" color="text.disabled">
                      No category
                    </Typography>
                  )}
                </TableCell>
                <TableCell align="right">
                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.5,
                      justifyContent: "flex-end",
                    }}
                  >
                    <IconButton
                      onClick={() => onEdit(task)}
                      color="primary"
                      size="small"
                      sx={{
                        "&:hover": {
                          backgroundColor: "primary.light",
                          color: "white",
                        },
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      onClick={() => onDelete(task.id)}
                      color="error"
                      size="small"
                      sx={{
                        "&:hover": {
                          backgroundColor: "error.light",
                          color: "white",
                        },
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} sx={{ border: 0, p: 0 }}>
                <NoTasksPlaceholder
                  isFiltered={isFiltered}
                  onAddTask={onAddTask}
                />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={totalCount}
        page={page}
        onPageChange={onPageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={onRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25, 50]}
        nextIconButtonProps={{ disabled: page >= totalPages - 1 }}
      />
    </TableContainer>
  );
}

export default TaskTable;
