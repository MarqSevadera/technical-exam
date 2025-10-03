import React from "react";
import { Box, Typography } from "@mui/material";

function NoTicketsPlaceholder() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight={200}
    >
      <Typography variant="h6" color="text.secondary">
        No tickets found
      </Typography>
      <Typography variant="body2" color="text.disabled">
        Try adjusting your filters or add a new ticket.
      </Typography>
    </Box>
  );
}

export default NoTicketsPlaceholder;
