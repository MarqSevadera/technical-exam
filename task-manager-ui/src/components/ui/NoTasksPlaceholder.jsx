import React from 'react';
import { Box, Typography } from '@mui/material';

function NoTasksPlaceholder() {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight={200}>
      <Typography variant="h6" color="text.secondary">No tasks found</Typography>
      <Typography variant="body2" color="text.disabled">Try adjusting your filters or add a new task.</Typography>
    </Box>
  );
}

export default NoTasksPlaceholder;
