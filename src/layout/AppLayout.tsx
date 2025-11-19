// AppLayout.tsx
import React from "react";
import { Box, Container } from "@mui/material";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <NavBar />

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          flex: 1,
          pt: 4,
          pb: 10,          // <-- IMPORTANT: space so content doesn't hide behind fixed footer
        }}
      >
        {children}
      </Container>

      <Footer />
    </Box>
  );
};

export default AppLayout;
