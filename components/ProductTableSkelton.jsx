import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
} from "@mui/material";

export default function ProductTableSkeleton() {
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

  const rows = Array.from({ length: 5 });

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
      <Table stickyHeader>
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
                  fontWeight: "bold",
                  color: "#374151",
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

        <TableBody>
          {rows.map((_, i) => (
            <TableRow key={i}>
              {columns.map((_, j) => (
                <TableCell key={j}>
                  <Skeleton
                    variant="rectangular"
                    animation="wave"
                    sx={{
                      bgcolor: "#e0e0e0",
                      height: 24,
                      borderRadius: 1,
                    }}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
