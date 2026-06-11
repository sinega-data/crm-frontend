import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

const Loader = ({ message }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <CircularProgress
        size={48}
        thickness={4}
        sx={{
          color: "#26c6da",
        }}
      />
      <Typography
        sx={{
          color: "#546e7a",
          fontSize: 15,
          fontWeight: 500,
        }}
      >
        {message || "Loading..."}
      </Typography>
    </Box>
  );
};

export default Loader;