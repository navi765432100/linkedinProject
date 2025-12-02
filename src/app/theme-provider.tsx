"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme();

export default function MuiThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
