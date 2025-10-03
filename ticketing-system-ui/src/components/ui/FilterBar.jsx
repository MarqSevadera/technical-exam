import React from "react";
import { Box, TextField, Button } from "@mui/material";

function FilterBar({ startDate, setStartDate, endDate, setEndDate, onClear }) {
  return (
    <Box display="flex" gap={2} alignItems="center" mb={2} flexWrap="wrap">
      <TextField
        label="Start Date"
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        sx={{ minWidth: 140 }}
      />
      <TextField
        label="End Date"
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        sx={{ minWidth: 140 }}
      />
      <Button
        variant="outlined"
        color="secondary"
        onClick={onClear}
        sx={{ minWidth: 100 }}
      >
        Clear Filters
      </Button>
    </Box>
  );
}

export default FilterBar;
