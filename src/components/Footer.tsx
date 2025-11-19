import React from "react";
import { Box, Typography, Link } from "@mui/material";

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        position: "fixed",          // <-- fixed to viewport
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.appBar - 1,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        bgcolor: "background.default",
        py: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Pyrrha Foundation — Built for solo miners.
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Source code on{" "}
        <Link
          href="https://github.com/Pyrrha-Foundation"
          target="_blank"
          rel="noopener noreferrer"
          color="secondary"
        >
          GitHub
        </Link>
        .
      </Typography>
    </Box>
  );
};

export default Footer;
