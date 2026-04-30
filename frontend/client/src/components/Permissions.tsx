import { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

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

function Permissions() {
  const [talepler, setTalepler] = useState<IzinTalebi[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);
  const [guncelleniyor, setGuncelleniyor] = useState<number | null>(null);

  const talepleriFetch = async () => {
    try {
      const res = await fetch(`${API_URL}/izin-talepleri`);
      if (!res.ok) throw new Error("Veriler alınamadı.");
      const data = await res.json();
      setTalepler(data);
    } catch (err) {
      setHata("Sunucuya bağlanılamadı.");
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    talepleriFetch();
  }, []);

  const durumGuncelle = async (id: number, durum: "Onaylandı" | "Reddedildi") => {
    setGuncelleniyor(id);
    try {
      const res = await fetch(`${API_URL}/izin-durum/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ durum }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(`Hata: ${err.detail}`);
        return;
      }

      setTalepler((prev) =>
        prev.map((t) => (t.id === id ? { ...t, durum } : t))
      );
    } catch {
      alert("Sunucuya bağlanılamadı.");
    } finally {
      setGuncelleniyor(null);
    }
  };

  if (yukleniyor) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (hata) {
    return (
      <Typography color="error" sx={{ mt: 4, textAlign: "center" }}>
        {hata}
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={2}>
        İzin Talepleri
      </Typography>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="izin talepleri tablosu">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2EFEE" }}>
              <TableCell><strong>Personel Adı</strong></TableCell>
              <TableCell><strong>İzin Tipi</strong></TableCell>
              <TableCell><strong>Başlangıç</strong></TableCell>
              <TableCell><strong>Bitiş</strong></TableCell>
              <TableCell><strong>Toplam Gün</strong></TableCell>
              <TableCell><strong>Açıklama</strong></TableCell>
              <TableCell><strong>Durum</strong></TableCell>
              <TableCell><strong>İşlem</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {talepler.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  Henüz izin talebi yok.
                </TableCell>
              </TableRow>
            ) : (
              talepler.map((talep) => (
                <TableRow key={talep.id} hover>
                  <TableCell>{talep.personel_adi}</TableCell>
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
                  <TableCell>
                    {talep.durum === "Beklemede" ? (
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          disabled={guncelleniyor === talep.id}
                          onClick={() => durumGuncelle(talep.id, "Onaylandı")}
                        >
                          Onayla
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          disabled={guncelleniyor === talep.id}
                          onClick={() => durumGuncelle(talep.id, "Reddedildi")}
                        >
                          Reddet
                        </Button>
                      </Box>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        —
                      </Typography>
                    )}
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

export default Permissions;