import { createTheme, type ThemeOptions } from '@mui/material/styles';

export type ThemeMode = 'light' | 'dark';

const PRIMARY_MAIN = '#00648c';     // Azul forte
const SECONDARY_MAIN = '#0383b6ff';   // Verde-azulado (teal), harmônico com azul
const ERROR_MAIN = '#d32f2f';       // Vermelho forte
const SUCCESS_MAIN = '#28a745';     // Verde vibrante

const baseOptions: Partial<ThemeOptions> = {
  palette: {
    primary: {
      main: PRIMARY_MAIN,
    },
    secondary: {
      main: SECONDARY_MAIN,
    },
    error: {
      main: ERROR_MAIN,
    },
    success: {
      main: SUCCESS_MAIN,
    },
  },
  typography: {
    fontFamily: `"Roboto", "Helvetica", "Arial", sans-serif`,
    h1: { fontWeight: 700, color: PRIMARY_MAIN },
    h2: { fontWeight: 600, color: PRIMARY_MAIN },
    body1: { color: 'rgba(0, 0, 0, 0.87)' },
    body2: { color: 'rgba(0, 0, 0, 0.6)' },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 5,
          textTransform: 'none',
        },
      },
    },
  },
};

const lightOverrides: Partial<ThemeOptions> = {
  palette: {
    mode: 'light',
    background: {
      default: '#f0f4f8',  // fundo claro, mais suave
      paper: '#ffffff',
    },
    text: {
      primary: 'rgba(0,0,0,0.87)',  // texto escuro padrão
      secondary: 'rgba(0,0,0,0.6)',
    },
    divider: 'rgba(0,0,0,0.12)',
  },
};

const darkOverrides: Partial<ThemeOptions> = {
  palette: {
    mode: 'dark',
    background: {
      default: '#071124',
      paper: '#0b1220',
    },
    text: {
      primary: '#e1eaff',        // texto claro suave
      secondary: 'rgba(255,255,255,0.7)',
    },
    divider: 'rgba(255,255,255,0.12)',
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#062034',
        },
      },
    },
  },
};

export const getTheme = (mode: ThemeMode) => {
  const overrides = mode === 'light' ? lightOverrides : darkOverrides;
  return createTheme({
    ...baseOptions,
    palette: {
      ...baseOptions.palette,
      ...overrides.palette,
    },
    components: {
      ...baseOptions.components,
      ...overrides.components,
    },
    typography: {
      ...baseOptions.typography,
      ...overrides.typography,
    },
  } as ThemeOptions);
};

export default getTheme;
