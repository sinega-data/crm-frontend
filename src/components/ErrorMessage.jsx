import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <Box
      sx={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        padding: "24px",
      }}
    >
      <ErrorOutlineIcon
        sx={{
          fontSize: 64,
          color: "#ef5350",
        }}
      />
      <Typography
        variant="h6"
        sx={{ fontWeight: 600, color: "#1a237e" }}
      >
        Something went wrong
      </Typography>
      <Typography
        sx={{
          color: "#546e7a",
          fontSize: 14,
          textAlign: "center",
          maxWidth: 400,
        }}
      >
        {message || "An unexpected error occurred. Please try again."}
      </Typography>
      {onRetry && (
        <Button
          variant="contained"
          onClick={onRetry}
          sx={{
            borderRadius: "12px",
            padding: "10px 24px",
            background: "linear-gradient(135deg, #26c6da, #66bb6a)",
            fontWeight: 700,
            textTransform: "none",
            "&:hover": {
              background: "linear-gradient(135deg, #00acc1, #43a047)",
            },
          }}
        >
          Try Again
        </Button>
      )}
    </Box>
  );
};

export default ErrorMessage;