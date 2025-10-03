import React from "react";
import {
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
} from "@mui/material";
import { Controller } from "react-hook-form";

export const PRIORITY_OPTIONS = [
  { label: "1 (Highest)", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5 (Lowest)", value: 5 },
];

function TicketForm({ control, errors, editId }) {
  return (
    <Box mb={4}>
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
            name="issue"
            control={control}
            rules={{
              required: "Issue is required",
              maxLength: {
                value: 100,
                message: "Issue must be at most 100 characters",
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Issue"
                error={!!errors.issue}
                helperText={errors.issue?.message}
                required
                inputProps={{ maxLength: 100 }}
              />
            )}
          />
          <Controller
            name="customerId"
            control={control}
            rules={{
              required: "Customer ID is required",
              min: {
                value: 1,
                message: "Customer ID must be a positive number",
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Customer ID"
                type="number"
                error={!!errors.customerId}
                helperText={errors.customerId?.message}
                required
                inputProps={{ min: 1 }}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
          <Controller
            name="dueDate"
            control={control}
            rules={{
              required: "Due date is required",
              validate: (value) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const selectedDate = new Date(value);
                return (
                  selectedDate >= today ||
                  "Due date must be in the present or future"
                );
              },
            }}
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
            rules={{
              required: "Priority is required",
              min: {
                value: 1,
                message: "Priority must be at least 1",
              },
              max: {
                value: 5,
                message: "Priority must be at most 5",
              },
            }}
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
          {editId && (
            <Controller
              name="status"
              control={control}
              rules={{ required: "Status is required for updates" }}
              render={({ field }) => (
                <FormControl
                  sx={{ minWidth: 120 }}
                  error={!!errors.status}
                  required
                >
                  <InputLabel id="status-label">Status</InputLabel>
                  <Select {...field} labelId="status-label" label="Status">
                    <MenuItem value="OPEN">Open</MenuItem>
                    <MenuItem value="RESOLVED">Resolved</MenuItem>
                  </Select>
                </FormControl>
              )}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default TicketForm;
