import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Button, MenuItem, Paper,
  TextField, Typography
} from "@mui/material";

const kullanicilar = [
  { ad: "Ali Aydın", sifre: "1234", rol: "employee" },
  { ad: "Merve Civan", sifre: "1234", rol: "employee" },
  { ad: "Admin", sifre: "admin123", rol: "manager" },
];

function LoginPage() {
  const navigate = useNavigate();
  const [ad, setAd] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState("");

  const handleLogin = () => {
    const kullanici = kullanicilar.find(
      (k) => k.ad === ad && k.sifre === sifre
    );

    if (!kullanici) {
      setHata("Kullanıcı adı veya şifre hatalı.");
      return;
    }

    sessionStorage.setItem("role", kullanici.rol);
    sessionStorage.setItem("name", kullanici.ad);
    navigate(kullanici.rol === "manager" ? "/manager" : "/employee");
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      <Paper elevation={3} sx={{ p: 4, width: 360 }}>
        <Typography variant="h5" fontWeight="bold" mb={3} textAlign="center">
          Personel İzin Sistemi
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            select
            label="Kullanıcı Adı"
            value={ad}
            onChange={(e) => { setAd(e.target.value); setHata(""); }}
            fullWidth
          >
            {kullanicilar.map((k) => (
              <MenuItem key={k.ad} value={k.ad}>{k.ad}</MenuItem>
            ))}
          </TextField>

          <TextField
            label="Şifre"
            type="password"
            value={sifre}
            onChange={(e) => { setSifre(e.target.value); setHata(""); }}
            fullWidth
          />

          {hata && (
            <Typography color="error" variant="body2">{hata}</Typography>
          )}

          <Button variant="contained" onClick={handleLogin} fullWidth>
            Giriş Yap
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default LoginPage;