import React from 'react';
import { Box, TextField, MenuItem, Button } from '@mui/material';

function FilterBar({ sortBy, setSortBy, startDate, setStartDate, endDate, setEndDate, onClear }) {
  return (
    <Box display="flex" gap={2} alignItems="center" mb={2} flexWrap="wrap">
      <TextField
        select
        label="Sort By"
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
        sx={{ minWidth: 120 }}
      >
        <MenuItem value="priority">Priority</MenuItem>
        <MenuItem value="dueDate">Due Date</MenuItem>
        <MenuItem value="category">Category</MenuItem>
      </TextField>
      <TextField
        label="Start Date"
        type="date"
        value={startDate}
        onChange={e => setStartDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        sx={{ minWidth: 140 }}
      />
      <TextField
        label="End Date"
        type="date"
        value={endDate}
        onChange={e => setEndDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        sx={{ minWidth: 140 }}
      />
      <Button variant="outlined" color="secondary" onClick={onClear} sx={{ minWidth: 100 }}>
        Clear
      </Button>
    </Box>
  );
}

export default FilterBar;
