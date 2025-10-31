import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EvaluationModal({
  open,
  onClose,
  onApply,
  resetSignal,
}) {
  const [conditions, setConditions] = useState("");
  const allowedOperators = ["=", "!=", ">", "<", ">=", "<="];

  useEffect(() => {
    if (resetSignal > 0) {
      setConditions("");
    }
  }, [resetSignal]);

  const validateConditions = (text) => {
    const lines = text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      return "Please enter at least one condition before applying.";
    }

    for (const line of lines) {
      const match = line.match(/^([a-zA-Z_]+)\s*(=|!=|>|<|>=|<=)\s*(.+)$/);
      if (!match) {
        return `Invalid condition: "${line}". Expected format: field operator value (e.g., price > 1000)`;
      }
      const [, , operator, value] = match;
      if (!allowedOperators.includes(operator)) {
        return `Invalid operator "${operator}". Allowed operators: ${allowedOperators.join(
          ", "
        )}`;
      }
      if (!value.trim()) return `Missing value in condition: "${line}"`;
    }
    return "";
  };

  const handleApply = () => {
    const validationError = validateConditions(conditions);
    if (validationError) {
      toast.error(validationError, {
        position: "top-right",
        autoClose: 4000,
        theme: "colored",
      });
      return;
    }

    const parsed = conditions
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    onApply(parsed);
    onClose();
  };

  const handleChange = (e) => {
    setConditions(e.target.value);
  };

  return (
    <>
      <ToastContainer />
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: "#ffffff",
            color: "#111827",
            borderRadius: "12px",
            p: 1,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pb: 0,
            fontWeight: "bold",
          }}
        >
          <Typography variant="h6" sx={{ color: "#1e3a8a" }}>
            Products Evaluations
          </Typography>
          <IconButton onClick={onClose} sx={{ color: "#374151" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <Typography
            variant="body2"
            sx={{ mb: 1, color: "#6b7280", fontStyle: "italic" }}
          >
            Enter one condition per line using operators (=, !=, &gt;, &lt;,
            &gt;=, &lt;=)
          </Typography>

          <TextField
            multiline
            rows={6}
            fullWidth
            value={conditions}
            onChange={handleChange}
            placeholder={`Example:\nprice > 5000\ncategory = smartphones\nstock_status = instock\nbrand != samsung\nrating >= 4.0`}
            sx={{
              "& .MuiInputBase-root": {
                backgroundColor: "#f9fafb",
                color: "#111827",
                borderRadius: "10px",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#d1d5db",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#6366f1",
              },
              "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4f46e5",
              },
            }}
          />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={onClose}
            sx={{
              textTransform: "none",
              color: "#6b7280",
              "&:hover": { color: "#111827", backgroundColor: "#f3f4f6" },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            sx={{
              textTransform: "none",
              backgroundColor: "#4f46e5",
              color: "#fff",
              px: 3,
              py: 1,
              borderRadius: "10px",
              "&:hover": { backgroundColor: "#4338ca" },
            }}
          >
            Evaluate
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
