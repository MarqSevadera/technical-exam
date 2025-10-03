import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import TicketForm from './TicketForm';

function TicketFormDialog({ open, onClose, control, errors, handleSubmit, editId, onComplete }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          {editId ? <EditOutlinedIcon color="primary" /> : <AddCircleOutlineIcon color="primary" />}
          <Typography variant="h6" component="span">
            {editId ? 'Edit Ticket' : 'Add Ticket'}
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ pt: 2, pb: 0 }}>
        <Box sx={{ mb: 2 }}>
          <TicketForm
            control={control}
            errors={errors}
            handleSubmit={handleSubmit}
            editId={editId}
            onCancel={onClose}
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ pb: 2, pr: 3 }}>
        {editId && (
          <Button onClick={onComplete} color="success" variant="contained">Complete</Button>
        )}
        <Button onClick={onClose} color="secondary" variant="outlined">Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default TicketFormDialog;
