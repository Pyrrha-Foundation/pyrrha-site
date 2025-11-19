import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    // Softer warm orange — not burning
    primary: {
      main: "#e86a38", // soft lava orange
      light: "#ff9c6b",
      dark: "#b54e29",
      contrastText: "#ffffff",
    },

    // Muted amber for highlights
    secondary: {
      main: "#f1b75a", // warm but soft
      light: "#ffd48a",
      dark: "#c58c3e",
      contrastText: "#121212",
    },

    // Softer charcoal background
    background: {
      default: "#111214", // deep charcoal
      paper: "#1a1b1e",   // slightly lighter panels
    },

    text: {
      primary: "#f3f3f3",
      secondary: "#c7ccd1",
    },
  },

  shape: {
    borderRadius: 14,
  },

  typography: {
    fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
    h1: { fontWeight: 700, letterSpacing: -0.5 },
    h2: { fontWeight: 700, letterSpacing: -0.2 },
    h3: { fontWeight: 600 },
    h6: { fontWeight: 500 },
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: "#1b1c1f",
          border: "1px solid rgba(255,255,255,0.04)",
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "rgba(16, 17, 19, 0.8)",
          backdropFilter: "blur(12px)",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
