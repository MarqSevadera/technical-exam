import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { IconButton, Checkbox, Chip, Box, Paper } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { format } from "date-fns";
import {
  getPriorityChipColor,
  getStatusChipColor,
} from "../utils/priorityColors";

function TicketDataGrid({
  tickets,
  onEdit,
  onDelete,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalCount,
  sortBy,
  sortOrder,
  onSortChange,
}) {
  const columns = [
    {
      field: "issue",
      headerName: "Issue",
      flex: 1,
      minWidth: 150,
      renderCell: (params) => (
        <Box
          sx={{
            textDecoration:
              params.row?.status === "RESOLVED" ? "line-through" : "none",
            color:
              params.row?.status === "RESOLVED"
                ? "text.disabled"
                : "text.primary",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {params.value}
        </Box>
      ),
    },
    {
      field: "customerId",
      headerName: "Customer ID",
      flex: 1,
      minWidth: 120,
      type: "number",
    },
    {
      field: "agentId",
      headerName: "Assigned To",
      flex: 1,
      minWidth: 120,
      type: "number",
      renderCell: (params) => (
        <Box
          sx={{
            textDecoration:
              params.row?.status === "RESOLVED" ? "line-through" : "none",
            color:
              params.row?.status === "RESOLVED"
                ? "text.disabled"
                : "text.primary",
          }}
        >
          {params.value || "Unassigned"}
        </Box>
      ),
    },
    {
      field: "dueDate",
      headerName: "Due Date",
      flex: 1,
      minWidth: 130,
      renderCell: (params) => {
        const dueDate = params.row?.dueDate;
        if (!dueDate) return "No due date";

        try {
          const date = new Date(dueDate);
          return (
            <Box
              sx={{
                textDecoration:
                  params.row?.status === "RESOLVED" ? "line-through" : "none",
                color:
                  params.row?.status === "RESOLVED"
                    ? "text.disabled"
                    : "text.primary",
              }}
            >
              {format(date, "yyyy-MM-dd")}
            </Box>
          );
        } catch (error) {
          return "Invalid date";
        }
      },
    },
    {
      field: "priority",
      headerName: "Priority",
      flex: 1,
      minWidth: 100,
      type: "number",
      renderCell: (params) => (
        <Chip
          label={params.value || 1}
          size="small"
          color={getPriorityChipColor(params.value || 1)}
          sx={{
            opacity: params.row?.status === "RESOLVED" ? 0.6 : 1,
          }}
        />
      ),
    },
    {
      field: "statusBadge",
      headerName: "Status",
      flex: 1,
      minWidth: 100,
      renderCell: (params) => (
        <Chip
          label={params.row?.status || "OPEN"}
          size="small"
          color={getStatusChipColor(params.row?.status || "OPEN")}
          variant="outlined"
        />
      ),
      valueGetter: (params) => params?.row?.status || "OPEN",
      sortable: false,
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      minWidth: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Box sx={{ display: "flex", gap: 0.5 }}>
          <IconButton
            size="small"
            color="primary"
            onClick={(event) => {
              event.stopPropagation();
              params.row && onEdit(params.row);
            }}
            sx={{ p: 0.5 }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={(event) => {
              event.stopPropagation();
              params.row?.id && onDelete(params.row.id);
            }}
            sx={{ p: 0.5 }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  const rows = tickets.map((ticket) => ({
    ...ticket,
    id: ticket.id,
  }));

  return (
    <Paper
      sx={{
        height: 600,
        width: "100%",
        "& .MuiDataGrid-root": {
          border: "none",
        },
        "& .MuiDataGrid-cell": {
          borderBottom: "1px solid #f0f0f0",
        },
        "& .MuiDataGrid-columnHeaders": {
          backgroundColor: "#fafafa",
          borderBottom: "2px solid #e0e0e0",
        },
        "& .MuiDataGrid-virtualScroller": {
          backgroundColor: "#ffffff",
        },
        "& .MuiDataGrid-row": {
          cursor: "pointer",
        },
        "& .MuiDataGrid-row:hover": {
          backgroundColor: "#f9f9f9",
        },
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(model) => {
          if (model.page !== page) onPageChange(model.page);
          if (model.pageSize !== pageSize) onPageSizeChange(model.pageSize);
        }}
        rowCount={totalCount}
        paginationMode="server"
        sortingMode="server"
        filterMode="server"
        sortModel={[{ field: sortBy, sort: sortOrder }]}
        onSortModelChange={onSortChange}
        pageSizeOptions={[5, 10, 25, 50]}
        checkboxSelection={false}
        disableRowSelectionOnClick={false}
        autoHeight={false}
        density="comfortable"
        onRowClick={(params) => {
          if (params.row && onEdit) {
            onEdit(params.row);
          }
        }}
        getRowClassName={(params) =>
          params.row?.status === "RESOLVED" ? "resolved-row" : ""
        }
        sx={{
          "& .resolved-row": {
            backgroundColor: "#f9f9f9",
            opacity: 0.8,
          },
        }}
      />
    </Paper>
  );
}

export default TicketDataGrid;
