// App.tsx
import { useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import getTheme, { type ThemeMode } from "./providers/theme";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes";

export default function App() {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={getTheme(mode)}>
      <CssBaseline />

      <BrowserRouter>
        <Routes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
