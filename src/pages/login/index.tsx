import React from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";

import getTheme from "../../providers/theme";
const LoginPage = () => {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: light)");
  const theme = React.useMemo(
    () => getTheme(prefersDarkMode ? "dark" : "light"),
    [prefersDarkMode]
  );

  return (
    <Grid container sx={{ minHeight: "100vh", width: "100vw" }}>
      <Grid
        size={{ xs: 12, md: 7, lg: 8 }}
        sx={{
          backgroundColor: theme.palette.primary.main,
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: 6,
          py: 4,
        }}
      >
        {/* Linha com título e logo */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography variant="h3" component="h1">
            Bem vindo ao
          </Typography>
          <Typography
            component="span"
            sx={{
              bgcolor: "#00648C", 
              color: "white",
              fontSize: 40,
              py: 0.5,
              px: 0.5,
              marginLeft: 2,
              fontFamily: "Arial, sans-serif",
            }}
          >
            ESQUAD
          </Typography>
          <Typography
            component="span"
            sx={{
              bgcolor: "white",
              color: "#00648C", 
              fontSize: 40,
              py: 0.5,
              px: 0.5,
              fontFamily: "Arial, sans-serif",
            }}
          >
            SYSTEM
          </Typography>
        </Box>

        <Typography variant="body2"  sx={{ fontWeight: 300, fontSize: 16, color: "#fff" }}>
          ESQUADSYSTEM é a solução completa para gerenciar e organizar seus orçamentos, pedidos e produção.
        </Typography>
      </Grid>

      {/* Lado direito */}
      <Grid
        size={{ xs: 12, md: 5, lg: 4 }}
        sx={{
          backgroundColor: theme.palette.background.default,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          px: 6,
          py: 4,
        }}
      >
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: "#00648C" }}>
          Acesse o ESQUADSYSTEM
        </Typography>

        <Box
          component="form"
          noValidate
          autoComplete="off"
          sx={{ mt: 1, width: "100%", maxWidth: 400 }}
        >
          <TextField
            margin="normal"
            required
            fullWidth
            id="usuario"
            label="Usuário"
            name="usuario"
            autoComplete="username"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="senha"
            label="Senha"
            type="password"
            id="senha"
            autoComplete="current-password"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            ENTRAR
          </Button>
          <Box sx={{ textAlign: "center" }}>
            <Typography
              component="a"
              href="#"
              sx={{
                display: "block",
                mb: 1,
                cursor: "pointer",
                color: theme.palette.primary.main,
              }}
            >
              Esqueci minha senha
            </Typography>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default LoginPage;
