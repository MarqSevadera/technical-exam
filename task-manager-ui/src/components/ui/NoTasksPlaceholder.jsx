import React from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import SearchOffIcon from "@mui/icons-material/SearchOff";

function NoTasksPlaceholder({ onAddTask, isFiltered = false }) {
  return (
    <Paper
      elevation={1}
      sx={{
        p: 6,
        borderRadius: 3,
        textAlign: "center",
        background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
        border: "2px dashed",
        borderColor: "grey.300",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          borderColor: "primary.light",
          transform: "translateY(-2px)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Box sx={{ mb: 3 }}>
        {isFiltered ? (
          <SearchOffIcon
            sx={{
              fontSize: 64,
              color: "grey.400",
              mb: 2,
            }}
          />
        ) : (
          <AddCircleOutlineIcon
            sx={{
              fontSize: 64,
              color: "primary.light",
              mb: 2,
            }}
          />
        )}
      </Box>

      <Typography
        variant="h5"
        sx={{
          fontWeight: 600,
          color: "text.primary",
          mb: 2,
        }}
      >
        {isFiltered ? "No tasks match your filters" : "No tasks yet"}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "text.secondary",
          mb: 4,
          maxWidth: 400,
          mx: "auto",
          lineHeight: 1.6,
        }}
      >
        {isFiltered
          ? "Try adjusting your date range or sorting options to see more tasks."
          : "Get started by adding your first task. Stay organized and boost your productivity!"}
      </Typography>

      {onAddTask && !isFiltered && (
        <Button
          variant="contained"
          startIcon={<AddCircleOutlineIcon />}
          onClick={onAddTask}
          size="large"
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "1rem",
          }}
        >
          Create Your First Task
        </Button>
      )}
    </Paper>
  );
}

export default NoTasksPlaceholder;
