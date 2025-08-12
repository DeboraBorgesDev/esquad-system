import { createTheme, type ThemeOptions} from '@mui/material/styles';

export type ThemeMode = 'light' | 'dark';

const PRIMARY_MAIN = '#00648c';
const SECONDARY_MAIN = '#ffb300'; 
const ERROR_MAIN = '#d32f2f';
const SUCCESS_MAIN = '#00be0aff'; 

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
    fontFamily: ` "Roboto", "Helvetica", "Arial", sans-serif`,
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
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
      default: '#f5f7fa',
      paper: '#ffffff',
    },
    text: {
      primary: 'rgba(0,0,0,0.87)',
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
      primary: '#ffffff',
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
