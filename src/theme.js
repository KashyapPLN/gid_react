import { createTheme } from '@mui/material/styles';

// Design tokens are mirrored as CSS variables in index.css — keep them in sync.
const brand = {
  primary: '#C2185B', // raspberry
  primaryDark: '#9C1149',
  ink: '#1F1A17',
  muted: '#6B625C',
  line: '#EDE6E1',
  surface: '#FFFFFF',
  canvas: '#FBF8F6',
  success: '#1B8A4B',
};

const theme = createTheme({
  palette: {
    primary: { main: brand.primary, dark: brand.primaryDark, contrastText: '#fff' },
    secondary: { main: brand.ink },
    success: { main: brand.success },
    text: { primary: brand.ink, secondary: brand.muted },
    background: { default: brand.canvas, paper: brand.surface },
    divider: brand.line,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontWeight: 800, letterSpacing: '-0.015em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: 'none', letterSpacing: 0 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 20, minHeight: 40 },
        sizeLarge: { minHeight: 48, paddingInline: 28, fontSize: '1rem' },
      },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 16 } },
    },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 12, backgroundColor: '#fff' } },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 700, fontSize: '0.95rem' } } },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0 },
      styleOverrides: { root: { '&:before': { display: 'none' } } },
    },
    MuiDrawer: { styleOverrides: { paper: { borderRadius: 0 } } },
  },
});

export default theme;
