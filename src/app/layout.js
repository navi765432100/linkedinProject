import "./globals.css";
import MuiThemeProvider from "./theme-provider";
import { CssBaseline } from "@mui/material";

export const metadata = {
  title: "LinkedIn Clone - MUI",
  description: "LinkedIn Style 3 Column Layout using Material UI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MuiThemeProvider>
          <CssBaseline />
          {children}
        </MuiThemeProvider>
      </body>
    </html>
  );
}
