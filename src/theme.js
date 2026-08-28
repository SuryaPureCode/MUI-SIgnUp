import { createTheme } from '@mui/material/styles';

// AERIS design tokens — a warm, editorial-leaning system built on a
// restrained near-neutral base with a single energetic "Flame" accent.
const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#FAF7F2',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#14110E',
      secondary: '#6E6A63',
    },
    primary: {
      main: '#F4501E',
      dark: '#D33B0F',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#14110E',
      contrastText: '#FFFFFF',
    },
    divider: '#E7E1D8',
    success: {
      main: '#1F7A4D',
    },
    warning: {
      main: '#F2A018',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    h1: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h5: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 600,
    },
    h6: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 600,
    },
    subtitle1: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    },
    button: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
    overline: {
      fontFamily: "'Space Grotesk', 'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: '0.14em',
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '12px 26px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
