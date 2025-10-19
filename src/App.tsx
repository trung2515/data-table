// App.tsx
import { Routes, Route, Link as RouterLink } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorDialog from "./components/ErrorDialog";

export default function App() {
  return (
    <>
      <AppBar position="static">
        <Box px={4}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              React Data Table
            </Typography>
            <Button color="inherit" component={RouterLink} to="/">
              Home
            </Button>
          </Toolbar>
        </Box>
      </AppBar>
      <Box px={4}>
        <Box sx={{ mt: 3 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Box>
      </Box>
        <ErrorDialog />
    </>
  );
}
