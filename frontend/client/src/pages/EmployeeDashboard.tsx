import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Box, Button, Typography, AppBar, Toolbar, Tabs, Tab
} from "@mui/material";
import PermissionRequestForm from "../components/PermissionRequestForm.tsx"
import MyPermissions from "../components/MyPermissions.tsx";

function EmployeeDashboard() {
  const navigate = useNavigate();
  const name = sessionStorage.getItem("name");
  const [aktifTab, setAktifTab] = useState(0);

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
            <Typography variant="body2">{name}</Typography>
            <Button size="small" variant="outlined" onClick={handleLogout}>
              Çıkış
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={aktifTab} onChange={(_, val) => setAktifTab(val)} sx={{ px: 3 }}>
          <Tab label="İzin Talebi Oluştur" />
          <Tab label="Kullandığım İzinler" />
        </Tabs>
      </Box>

      <Box sx={{ p: 3 }}>
        {aktifTab === 0 && <PermissionRequestForm />}
        {aktifTab === 1 && <MyPermissions />}
      </Box>
    </Box>
  );
}

export default EmployeeDashboard;