import { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Chip, Typography,
  Box, CircularProgress
} from "@mui/material";

const API_URL = "http://localhost:8000";

interface IzinTalebi {
  id: number;
  personel_adi: string;
  izin_tipi: string;
  baslangic_tarihi: string;
  bitis_tarihi: string;
  aciklama: string | null;
  durum: string;
}

function toplamGunHesapla(baslangic: string, bitis: string): number {
  const b = new Date(baslangic);
  const e = new Date(bitis);
  return Math.round((e.getTime() - b.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

function DurumChip({ durum }: { durum: string }) {
  const renkMap: Record<string, "warning" | "success" | "error"> = {
    Beklemede: "warning",
    Onaylandı: "success",
    Reddedildi: "error",
  };
  return <Chip label={durum} color={renkMap[durum] ?? "default"} size="small" />;
}

function MyPermissions() {
  const [talepler, setTalepler] = useState<IzinTalebi[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);
  const name = sessionStorage.getItem("name");

  useEffect(() => {
    const fetchTalepler = async () => {
      try {
        const res = await fetch(`${API_URL}/izin-talepleri`);
        if (!res.ok) throw new Error();
        const data: IzinTalebi[] = await res.json();
        setTalepler(data.filter((t) => t.personel_adi === name));
      } catch {
        setHata("Veriler alınamadı.");
      } finally {
        setYukleniyor(false);
      }
    };

    fetchTalepler();
  }, [name]);

  const toplamGun = talepler
    .filter((t) => t.durum === "Onaylandı")
    .reduce((acc, t) => acc + toplamGunHesapla(t.baslangic_tarihi, t.bitis_tarihi), 0);

  if (yukleniyor) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (hata) {
    return <Typography color="error" sx={{ mt: 4, textAlign: "center" }}>{hata}</Typography>;
  }

  return (
    <Box>
      <Typography variant="h6" mb={2}>Kullandığım İzinler</Typography>

      <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
        <Paper sx={{ p: 2, minWidth: 140, textAlign: "center" }} elevation={2}>
          <Typography variant="h4" fontWeight="bold">{talepler.length}</Typography>
          <Typography variant="body2" color="text.secondary">Toplam Talep</Typography>
        </Paper>
        <Paper sx={{ p: 2, minWidth: 140, textAlign: "center" }} elevation={2}>
          <Typography variant="h4" fontWeight="bold" color="success.main">{toplamGun}</Typography>
          <Typography variant="body2" color="text.secondary">Onaylanan Gün</Typography>
        </Paper>
        <Paper sx={{ p: 2, minWidth: 140, textAlign: "center" }} elevation={2}>
          <Typography variant="h4" fontWeight="bold" color="warning.main">
            {talepler.filter((t) => t.durum === "Beklemede").length}
          </Typography>
          <Typography variant="body2" color="text.secondary">Bekleyen</Typography>
        </Paper>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 600 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2EFEE" }}>
              <TableCell><strong>İzin Tipi</strong></TableCell>
              <TableCell><strong>Başlangıç</strong></TableCell>
              <TableCell><strong>Bitiş</strong></TableCell>
              <TableCell><strong>Toplam Gün</strong></TableCell>
              <TableCell><strong>Açıklama</strong></TableCell>
              <TableCell><strong>Durum</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {talepler.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Henüz izin talebiniz yok.
                </TableCell>
              </TableRow>
            ) : (
              talepler.map((talep) => (
                <TableRow key={talep.id} hover>
                  <TableCell>{talep.izin_tipi}</TableCell>
                  <TableCell>{talep.baslangic_tarihi}</TableCell>
                  <TableCell>{talep.bitis_tarihi}</TableCell>
                  <TableCell>
                    {toplamGunHesapla(talep.baslangic_tarihi, talep.bitis_tarihi)} gün
                  </TableCell>
                  <TableCell>{talep.aciklama ?? "-"}</TableCell>
                  <TableCell>
                    <DurumChip durum={talep.durum} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default MyPermissions;