// App.tsx
import  { useState } from 'react';
import { ThemeProvider, CssBaseline, Button } from '@mui/material';
import getTheme, { type ThemeMode } from './providers/theme';

export default function App() {
  const [mode, setMode] = useState<ThemeMode>('light');

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeProvider theme={getTheme(mode)}>
      {/* Reseta estilos e aplica o background/text padrão */}
      <CssBaseline />
      
      <div style={{ padding: 20 }}>
        <h1>Meu App com MUI v7</h1>
        <Button variant="contained" color="primary" onClick={toggleTheme}>
          Alternar para {mode === 'light' ? 'dark' : 'light'}
        </Button>
        <Button variant="contained" color="secondary" style={{ marginLeft: 10 }}>
          Botão Secundário
        </Button>
      </div>
    </ThemeProvider>
  );
}
