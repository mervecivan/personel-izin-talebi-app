import { useNavigate } from "react-router-dom";
import { Box, Button, Typography, AppBar, Toolbar } from "@mui/material";
import Permissions from "../components/Permissions";

function ManagerDashboard() {
  const navigate = useNavigate();
  const name = sessionStorage.getItem("name");

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <Box>
      <AppBar position="static" elevation={1} color="default">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography fontWeight="bold">Personel İzin Sistemi</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2">{name} — Yönetici</Typography>
            <Button size="small" variant="outlined" onClick={handleLogout}>
              Çıkış
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Permissions />
      </Box>
    </Box>
  );
}

export default ManagerDashboard;