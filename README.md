# Personel İzin Talebi Uygulaması

Çalışanların izin talebi oluşturabildiği, yöneticilerin bu talepleri onaylayıp reddedebileceği full-stack bir web uygulaması.

## Teknolojiler

**Backend:** FastAPI, SQLAlchemy, SQLite  
**Frontend:** React, TypeScript, Vite, MUI

---

## Kurulum

### Gereksinimler

- Python 3.10+
- Node.js 18+

---

### Backend

```bash
cd backend
python -m venv venv
```

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

Bağımlılıkları yükle:
```bash
pip install fastapi uvicorn sqlalchemy
```

Uygulamayı başlat:
```bash
uvicorn main:app --reload
```

Backend `http://localhost:8000` adresinde çalışır.  
API dokümantasyonu için: `http://localhost:8000/docs`

---

### Frontend

```bash
cd frontend
cd client
npm install
npm run dev
```

Frontend `http://localhost:5173` adresinde çalışır.

---

## Kullanım

Uygulamaya `http://localhost:5173` adresinden erişilir. Giriş ekranında kullanıcı seçilir ve şifre girilir.

### Kullanıcılar

| Kullanıcı Adı | Şifre | Rol |
|---|---|---|
| Ali Aydın | 1234 | Çalışan |
| Merve Civan | 1234 | Çalışan |
| Admin | admin123 | Yönetici |

### Çalışan Paneli

- **İzin Talebi Oluştur:** İzin tipi, tarih aralığı ve açıklama girerek talep gönderilir.
- **Kullandığım İzinler:** Gönderilen talepler listelenir, durumları takip edilir.

### Yönetici Paneli

- Tüm çalışanların izin talepleri listelenir.
- Her talep için Onayla / Reddet işlemi yapılır.
- Onaylanan veya reddedilen talepler tekrar güncellenemez.

---

## API Endpointleri

| Method | Endpoint | Açıklama |
|---|---|---|
| `POST` | `/izin-talebi` | Yeni izin talebi oluştur |
| `GET` | `/izin-talepleri` | Tüm talepleri listele |
| `PUT` | `/izin-durum/{id}` | Talep durumunu güncelle |

---

## Proje Yapısı

```
personel-izin-talebi-app/
├── backend/
│   ├── main.py        # FastAPI uygulama ve endpointler
│   ├── models.py      # SQLAlchemy modelleri
│   ├── schemas.py     # Pydantic şemaları
│   └── izin.db        # SQLite veritabanı (otomatik oluşur)
└── client/
    └── src/
        ├── pages/
        │   ├── LoginPage.tsx
        │   ├── EmployeeDashboard.tsx
        │   └── ManagerDashboard.tsx
        ├── components/
        │   ├── PermissionRequestForm.tsx
        │   ├── Permissions.tsx
        │   └── MyPermissions.tsx
        └── App.tsx
```

---

## Notlar

- Veritabanı şeması değiştiğinde `izin.db` dosyasını silip uygulamayı yeniden başlatmak gerekir.
- Kullanıcı kimlik doğrulama frontend'de `sessionStorage` ile yönetilmektedir. 
