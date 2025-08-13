import * as React from 'react';
import { Box, Button, Container, Stack, Typography, Paper, Divider, useMediaQuery, createTheme, ThemeProvider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';


export default function NotFoundPage() {
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: prefersDarkMode ? 'dark' : 'light',
          primary: { main: '#00648c' },
        },
        shape: { borderRadius: 16 },
        typography: {
          h1: { fontWeight: 800, letterSpacing: -1 },
          h5: { fontWeight: 600 },
        },
      }),
    [prefersDarkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: '100dvh',
          bgcolor: 'background.default',
          color: 'text.primary',
          display: 'grid',
          placeItems: 'center',
          p: 2,
        }}
      >
        <Container maxWidth="md">
          <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
            <Stack spacing={3} alignItems="center" textAlign="center">
              {/* "Ilustração" 404 em SVG puro */}
              <Box aria-hidden sx={{ width: '100%', maxWidth: 480 }}>
                <svg
                  viewBox="0 0 800 300"
                  role="img"
                  width="100%"
                  height="100%"
                >
                  <defs>
                    <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="#00A3C4" />
                      <stop offset="100%" stopColor="#00648c" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="800" height="300" fill="transparent" />
                  <g>
                    <text x="50%" y="55%" textAnchor="middle" fontSize="180" fontWeight="800" fill="url(#g1)" style={{ letterSpacing: -6 }}>
                      404
                    </text>
                  </g>
                </svg>
              </Box>

              <Typography variant="h3" component="h1">
                Página não encontrada
              </Typography>
              <Typography variant="h6" color="text.secondary">
                O endereço que você tentou acessar não existe ou foi movido.
              </Typography>

              <Divider flexItem sx={{ my: 1 }} />

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  component={RouterLink}
                  to="/"
                  variant="contained"
                  size="large"
                >
                  Voltar para a Home
                </Button>
                <Button
                  component={RouterLink}
                  to={-1 as unknown as string}
                  variant="outlined"
                  size="large"
                >
                  Voltar à página anterior
                </Button>
              </Stack>

              <Typography variant="body2" color="text.secondary">
                Código do erro: 404 • {new Date().toLocaleString()}
              </Typography>
            </Stack>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

