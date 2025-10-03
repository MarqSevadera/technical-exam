import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Paper,
  Typography,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import ClearIcon from "@mui/icons-material/Clear";

function FilterBar({
  sortBy,
  setSortBy,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onClear,
}) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        mb: 3,
        borderRadius: 3,
        background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
        border: "1px solid",
        borderColor: "grey.200",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <FilterListIcon sx={{ mr: 1, color: "primary.main" }} />
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, color: "text.primary" }}
        >
          Filter & Sort Tasks
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
          alignItems: "end",
        }}
      >
        <TextField
          select
          label="Sort By"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          variant="outlined"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              "&:hover": {
                backgroundColor: "grey.50",
              },
            },
          }}
        >
          <MenuItem value="priority">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              📌 Priority
            </Box>
          </MenuItem>
          <MenuItem value="dueDate">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              📅 Due Date
            </Box>
          </MenuItem>
          <MenuItem value="category">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              🏷️ Category
            </Box>
          </MenuItem>
        </TextField>

        <TextField
          label="Start Date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          variant="outlined"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              "&:hover": {
                backgroundColor: "grey.50",
              },
            },
          }}
        />

        <TextField
          label="End Date"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          variant="outlined"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              "&:hover": {
                backgroundColor: "grey.50",
              },
            },
          }}
        />

        <Button
          variant="outlined"
          color="secondary"
          onClick={onClear}
          startIcon={<ClearIcon />}
          sx={{
            height: "fit-content",
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 500,
            "&:hover": {
              backgroundColor: "secondary.light",
              color: "white",
            },
          }}
        >
          Clear Filters
        </Button>
      </Box>
    </Paper>
  );
}

export default FilterBar;
