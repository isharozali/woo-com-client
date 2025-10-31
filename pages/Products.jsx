import React, { useState } from "react";
import {
  Typography,
  Button,
  Stack,
  Container,
  Paper,
  Box,
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ProductTableSkeleton from "../components/ProductTableSkelton";
import { useProductsList } from "../hooks/useProductsList";
import ProductTable from "../components/productTable";
import EvaluationModal from "../components/EvaluationModal";

export default function ProductsView() {
  const [evaluation, setEvaluation] = useState(false);
  const [filters, setFilters] = useState(null);
  const [resetCount, setResetCount] = useState(0);

  const {
    data: products,
    isLoading,
    isError,
    error,
    applyFilters,
    resetFilters,
    isFetching,
  } = useProductsList(filters);

  const handleApplyConditions = async (parsed) => {
    const newFilters = { conditions: parsed.join(" ") };
    setFilters(newFilters);
    await applyFilters(parsed);
  };

  const handleReset = async () => {
    setFilters(null);
    setResetCount((c) => c + 1);
    await resetFilters();
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fa",
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "center", sm: "flex-end" }}
          spacing={3}
          mb={6}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            color="primary"
            sx={{ textAlign: { xs: "center", sm: "left" } }}
          >
            Products List
          </Typography>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              startIcon={<SettingsIcon />}
              onClick={() => setEvaluation(true)}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                borderRadius: 2,
                px: 3,
                py: 1,
              }}
            >
              Evaluate
            </Button>

            {filters && (
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<RestartAltIcon />}
                onClick={handleReset}
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                }}
              >
                Reset
              </Button>
            )}
          </Stack>
        </Stack>

        {/* Table Section */}
        <Paper
          elevation={3}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            bgcolor: "#ffffff",
          }}
        >
          {(isLoading || isFetching) && <ProductTableSkeleton />}

          {isError && (
            <Typography
              color="error"
              textAlign="center"
              sx={{ py: 5, fontWeight: 500 }}
            >
              Failed to load products 😞 {error?.message}
            </Typography>
          )}

          {!isLoading && !isError && products?.length > 0 && (
            <ProductTable products={products} />
          )}

          {!isLoading && !isError && products?.length === 0 && (
            <Typography
              variant="body1"
              color="text.secondary"
              textAlign="center"
              sx={{ py: 5 }}
            >
              No products found 💤
            </Typography>
          )}
        </Paper>

        {/* Filter Dialog */}
        <EvaluationModal
          open={evaluation}
          onClose={() => setEvaluation(false)}
          onApply={handleApplyConditions}
          resetSignal={resetCount}
        />
      </Container>
    </Box>
  );
}
