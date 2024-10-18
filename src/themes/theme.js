import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#9bbdb4',
    },
    secondary: {
      main: '#18b479',
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    warning: {
      main: '#ec9e2b',
    },
    success: {
      main: '#f4c474',
    },
  },
});