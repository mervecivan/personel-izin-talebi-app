import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Dayjs } from "dayjs";

const name = sessionStorage.getItem("name") ?? "";

const izinTipleri = [
  { value: "yillik", label: "Yıllık İzin" },
  { value: "hastalik", label: "Hastalık İzni" },
  { value: "mazeret", label: "Mazeret İzni" },
  { value: "ucretsiz", label: "Ücretsiz İzin" },
];

interface FormData {
  personelAdi: string;
  izinTipi: string;
  baslangicTarihi: Dayjs | null;
  bitisTarihi: Dayjs | null;
  aciklama: string;
}

function PermissionRequestForm() {
  const [formData, setFormData] = useState<FormData>({
    personelAdi: name,
    izinTipi: "",
    baslangicTarihi: null,
    bitisTarihi: null,
    aciklama: "",
  });

  const handleChange = (
    field: keyof FormData,
    value: string | Dayjs | null,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.baslangicTarihi ||
      !formData.bitisTarihi ||
      !formData.izinTipi
    ) {
      alert("Lütfen tüm zorunlu alanları doldurun.");
      return;
    }

    const payload = {
      personel_adi: formData.personelAdi,
      izin_tipi: formData.izinTipi,
      baslangic_tarihi: formData.baslangicTarihi.format("YYYY-MM-DD"),
      bitis_tarihi: formData.bitisTarihi.format("YYYY-MM-DD"),
      aciklama: formData.aciklama || null,
    };

    try {
      const response = await fetch("http://localhost:8000/izin-talebi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const err = await response.json();
        alert(`Hata: ${err.detail}`);
        return;
      }

      alert("İzin talebi başarıyla gönderildi!");
      handleReset();
    } catch (error) {
      alert("Sunucuya bağlanılamadı.");
    }
  };

  const handleReset = () => {
    setFormData({
      personelAdi: "",
      izinTipi: "",
      baslangicTarihi: null,
      bitisTarihi: null,
      aciklama: "",
    });
  };

  const toplamGun =
    formData.baslangicTarihi && formData.bitisTarihi
      ? formData.bitisTarihi.diff(formData.baslangicTarihi, "day") + 1
      : 0;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight="bold" mb={3}>
            İzin Talebi Formu
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <TextField
              label="Personel Adı"
              fullWidth
              value={formData.personelAdi}
              disabled
            />

            <TextField
              select
              label="İzin Tipi"
              fullWidth
              value={formData.izinTipi}
              onChange={(e) => handleChange("izinTipi", e.target.value)}
            >
              {izinTipleri.map((tip) => (
                <MenuItem key={tip.value} value={tip.value}>
                  {tip.label}
                </MenuItem>
              ))}
            </TextField>

            <Box sx={{ display: "flex", gap: 2 }}>
              <DatePicker
                label="Başlangıç Tarihi"
                value={formData.baslangicTarihi}
                onChange={(val) => handleChange("baslangicTarihi", val)}
                slotProps={{ textField: { fullWidth: true } }}
              />
              <DatePicker
                label="Bitiş Tarihi"
                value={formData.bitisTarihi}
                minDate={formData.baslangicTarihi ?? undefined}
                onChange={(val) => handleChange("bitisTarihi", val)}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Box>

            {toplamGun > 0 && (
              <Typography variant="body2" color="primary">
                Toplam izin süresi: <strong>{toplamGun} gün</strong>
              </Typography>
            )}

            <TextField
              label="Açıklama"
              fullWidth
              multiline
              rows={3}
              value={formData.aciklama}
              onChange={(e) => handleChange("aciklama", e.target.value)}
            />

            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
              <Button variant="outlined" color="inherit" onClick={handleReset}>
                Temizle
              </Button>
              <Button variant="contained" onClick={handleSubmit}>
                Gönder
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </LocalizationProvider>
  );
}

export default PermissionRequestForm;
