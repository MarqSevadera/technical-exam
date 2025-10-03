import React from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { Controller } from "react-hook-form";

export const CATEGORY_OPTIONS = [
  { label: "Work", value: "Work", color: "primary" },
  { label: "Personal", value: "Personal", color: "secondary" },
  { label: "Health", value: "Health", color: "success" },
  { label: "Finance", value: "Finance", color: "warning" },
  { label: "Other", value: "Other", color: "default" },
];

export const PRIORITY_OPTIONS = [
  { label: "1 (Highest)", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5 (Lowest)", value: 5 },
];

function TaskForm({ control, errors, handleSubmit, editId, onCancel }) {
  return (
    <Box component="form" onSubmit={handleSubmit} mb={4}>
      <Box
        sx={{
          p: { xs: 1, sm: 2 },
          background: "none",
          boxShadow: "none",
          border: "none",
        }}
      >
        <Box display="flex" flexDirection="column" gap={4}>
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Title"
                error={!!errors.title}
                helperText={errors.title?.message}
                required
              />
            )}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                error={!!errors.description}
                helperText={errors.description?.message}
                multiline
                minRows={3}
                maxRows={8}
              />
            )}
          />
          <Controller
            name="dueDate"
            control={control}
            rules={{ required: "Due date is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Due Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                error={!!errors.dueDate}
                helperText={errors.dueDate?.message}
                required
              />
            )}
          />
          <Controller
            name="priority"
            control={control}
            rules={{ required: "Priority is required" }}
            render={({ field }) => (
              <FormControl
                sx={{ minWidth: 120 }}
                error={!!errors.priority}
                required
              >
                <InputLabel id="priority-label">Priority</InputLabel>
                <Select
                  {...field}
                  labelId="priority-label"
                  label="Priority"
                  value={field.value === "" ? "" : Number(field.value)}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                >
                  {PRIORITY_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
          <Controller
            name="category"
            control={control}
            rules={{ required: "Category is required" }}
            render={({ field }) => (
              <FormControl
                sx={{ minWidth: 120 }}
                error={!!errors.category}
                required
              >
                <InputLabel id="category-label">Category</InputLabel>
                <Select {...field} labelId="category-label" label="Category">
                  {CATEGORY_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ alignSelf: "center", minWidth: 120 }}
          >
            {editId ? "Update" : "Add"} Task
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default TaskForm;
