import React from 'react';
import { Box, Button, TextField, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import { Controller } from 'react-hook-form';


export const PRIORITY_OPTIONS = [
  { label: '1 (Highest)', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5 (Lowest)', value: 5 },
];

function TicketForm({ control, errors, handleSubmit, editId, onCancel }) {
  return (
    <Box component="form" onSubmit={handleSubmit} mb={4}>
      <Box sx={{ p: { xs: 1, sm: 2 }, background: 'none', boxShadow: 'none', border: 'none' }}>
        <Box display="flex" flexDirection="column" gap={4}>
          <Controller
            name="issue"
            control={control}
            rules={{ required: 'Issue is required' }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Issue"
                error={!!errors.issue}
                helperText={errors.issue?.message}
                required
              />
            )}
          />
          <Controller
            name="dueDate"
            control={control}
            rules={{ required: 'Due date is required' }}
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
            rules={{ required: 'Priority is required' }}
            render={({ field }) => (
              <FormControl sx={{ minWidth: 120 }} error={!!errors.priority} required>
                <InputLabel id="priority-label">Priority</InputLabel>
                <Select
                  {...field}
                  labelId="priority-label"
                  label="Priority"
                  value={field.value === '' ? '' : Number(field.value)}
                  onChange={e => field.onChange(Number(e.target.value))}
                >
                  {PRIORITY_OPTIONS.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
          <Button type="submit" variant="contained" color="primary" sx={{ alignSelf: 'center', minWidth: 120 }}>
            {editId ? 'Update' : 'Add'} Ticket
          </Button>
          {editId && (
            <Button
              variant="outlined"
              color="secondary"
              sx={{ alignSelf: 'center' }}
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default TicketForm;
