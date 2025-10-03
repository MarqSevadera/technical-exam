import React from "react";
import { Snackbar, Alert } from "@mui/material";

function SnackbarAlert({ open, onClose, severity = "success", message }) {
  // Map severity types to ensure compatibility
  const getSeverity = (sev) => {
    switch (sev) {
      case "warning":
        return "warning";
      case "error":
        return "error";
      case "info":
        return "info";
      case "success":
      default:
        return "success";
    }
  };

  // Auto-hide duration based on severity
  const getAutoHideDuration = (sev) => {
    switch (sev) {
      case "error":
        return 6000; // Longer for errors
      case "warning":
        return 4000; // Medium for warnings
      case "success":
      case "info":
      default:
        return 3000; // Default for success/info
    }
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={getAutoHideDuration(severity)}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={onClose}
        severity={getSeverity(severity)}
        sx={{
          width: "100%",
          borderRadius: 2,
          "& .MuiAlert-icon": {
            fontSize: "1.25rem",
          },
        }}
        variant="filled"
      >
        {message}
      </Alert>
    </Snackbar>
  );
}

export default SnackbarAlert;
