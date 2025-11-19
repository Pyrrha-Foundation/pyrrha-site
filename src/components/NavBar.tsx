import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import WhatshotIcon from "@mui/icons-material/Whatshot";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Technology", to: "/technology" },
  { label: "Tokenomics", to: "/tokenomics" },
  { label: "Network", to: "/network" },
  { label: "Mining & Wallets", to: "/mining" },
  { label: "Developers", to: "/developers" },
  { label: "Roadmap", to: "/roadmap" },
  { label: "Foundation", to: "/foundation" },
  { label: "Community", to: "/community" },
];

const NavBar: React.FC = () => {
  const location = useLocation();

  return (
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Toolbar sx={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mr: 4,
          }}
        >
          <IconButton
            component={RouterLink}
            to="/"
            edge="start"
            sx={{ color: "primary.main" }}
          >
            <WhatshotIcon />
          </IconButton>
          <Box component={RouterLink} to="/" sx={{ textDecoration: "none" }}>
            <Typography
              variant="h6"
              sx={{ color: "primary.contrastText", fontWeight: 700 }}
            >
              Pyrrha
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", textTransform: "uppercase" }}
            >
              Foundation
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {navLinks.map((link) => (
            <Button
              key={link.to}
              component={RouterLink}
              to={link.to}
              size="small"
              sx={{
                color:
                  location.pathname === link.to
                    ? "primary.main"
                    : "text.secondary",
                fontSize: "0.8rem",
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
