import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";

export default function ProductTable({ products }) {
  const columns = [
    "ID",
    "Title",
    "Category",
    "Price",
    "Stock Status",
    "Quantity",
    "Tags",
    "On Sale",
    "Created At",
    "Updated At",
  ];

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? "—" : date.toLocaleString();
  };

  return (
    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 3,
        border: "1px solid #e0e0e0",
        overflowX: "auto",
        overflowY: "auto",
        maxHeight: "70vh",
        bgcolor: "#ffffff",
      }}
    >
      <Table stickyHeader aria-label="product table">
        {/* Header */}
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: "#f3f4f6",
              position: "sticky",
              top: 0,
              zIndex: 2,
            }}
          >
            {columns.map((col) => (
              <TableCell
                key={col}
                sx={{
                  color: "#374151",
                  fontWeight: "bold",
                  backgroundColor: "#f3f4f6",
                  borderBottom: "2px solid #e5e7eb",
                  whiteSpace: "nowrap",
                }}
              >
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        {/* Body */}
        <TableBody>
          {(products ?? []).map((p) => (
            <TableRow
              key={p.id}
              hover
              sx={{
                "&:nth-of-type(odd)": { backgroundColor: "#fafafa" },
                "&:hover": { backgroundColor: "#f9fafb" },
              }}
            >
              <TableCell sx={{ color: "#111827" }}>{p.id}</TableCell>
              <TableCell sx={{ color: "#111827" }}>{p.title}</TableCell>
              <TableCell sx={{ color: "#374151" }}>
                {p.category || "—"}
              </TableCell>
              <TableCell sx={{ color: "#374151" }}>
                {isNaN(parseFloat(String(p.price)))
                  ? "N/A"
                  : `$${parseFloat(String(p.price)).toFixed(2)}`}
              </TableCell>
              <TableCell>
                <Chip
                  label={p.stock_status}
                  size="small"
                  sx={{
                    backgroundColor:
                      p.stock_status === "instock" ? "#10b981" : "#ef4444",
                    color: "white",
                    textTransform: "capitalize",
                  }}
                />
              </TableCell>
              <TableCell sx={{ color: "#374151" }}>
                {p.stock_quantity ?? "—"}
              </TableCell>
              <TableCell sx={{ color: "#374151" }}>
                {p?.tags?.length > 0 ? p.tags.join(", ") : "—"}
              </TableCell>
              <TableCell>
                {p.on_sale ? (
                  <Chip
                    label="Yes"
                    size="small"
                    sx={{
                      backgroundColor: "#3b82f6",
                      color: "white",
                    }}
                  />
                ) : (
                  <Chip
                    label="No"
                    size="small"
                    sx={{
                      backgroundColor: "#9ca3af",
                      color: "white",
                    }}
                  />
                )}
              </TableCell>
              <TableCell sx={{ color: "#6b7280", whiteSpace: "nowrap" }}>
                <TableCell>{formatDate(p.created_at)}</TableCell>
              </TableCell>
              <TableCell sx={{ color: "#6b7280", whiteSpace: "nowrap" }}>
                <TableCell>{formatDate(p.updated_at)}</TableCell>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
