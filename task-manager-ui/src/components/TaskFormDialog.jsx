import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import TaskForm from "./TaskForm";

function TaskFormDialog({
  open,
  onClose,
  control,
  errors,
  handleSubmit,
  editId,
  onComplete,
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: "1px solid",
          borderColor: "grey.200",
        },
      }}
    >
      <DialogTitle
        sx={{
          pb: 2,
          background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
          borderBottom: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Box display="flex" alignItems="center" gap={1.5}>
          {editId ? (
            <EditOutlinedIcon sx={{ color: "primary.main", fontSize: 28 }} />
          ) : (
            <AddCircleOutlineIcon
              sx={{ color: "primary.main", fontSize: 28 }}
            />
          )}
          <Typography
            variant="h5"
            component="span"
            sx={{ fontWeight: 600, color: "text.primary" }}
          >
            {editId ? "Edit Task" : "Add New Task"}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2, px: 3 }}>
        <TaskForm
          control={control}
          errors={errors}
          handleSubmit={handleSubmit}
          editId={editId}
          onCancel={onClose}
        />
      </DialogContent>

      <DialogActions
        sx={{
          p: 3,
          pt: 2,
          gap: 1,
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          borderTop: "1px solid",
          borderColor: "grey.200",
        }}
      >
        {editId && (
          <Button onClick={onComplete} color="success" variant="outlined">
            Mark Complete
          </Button>
        )}
        <Button
          onClick={onClose}
          color="error"
          variant="outlined"
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 500,
          }}
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TaskFormDialog;
