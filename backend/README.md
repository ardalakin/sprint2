# Kampüs Etkinlik Backend REST API — Sprint 10 (Kimlik Doğrulama, JWT & Sahiplik)

Bu proje, **Sprint 10** kapsamında geliştirilmiş Node.js + Express + MongoDB (Mongoose) + JWT tabanlı tam yığın (backend) REST API uygulamasıdır. Kullanıcı kaydı (`bcryptjs` ile parola hash'leme), JWT oturum açma, Bearer token doğrulama middleware'i ve etkinlik sahipliği (`owner`) yetkilendirme kontrollerini içerir.

- **Öğrenci Adı Soyadı:** Erol Arda Akın
- **Öğrenci Numarası:** `2311012038`
- **Sprint:** Sprint 10 — Kayıt, Giriş, JWT ve Sahiplik Yetkilendirmesi
- **Newman Test Başarısı:** 30 İstek, 53 Test, 0 Hata (%100 Geçti)

---

## 📋 REST Sözleşmesi Tablosu

| Metot | Endpoint | Yetki | Amaç | Başarılı Yanıt | Hata Yanıtı |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **GET** | `/health` | Herkese Açık | Sunucu sağlık kontrolü ve öğrenci no | `200 OK` | — |
| **POST** | `/auth/register` | Herkese Açık | Yeni kullanıcı kaydı (parola hash'lenir) | `201 Created` | `400`, `409 Conflict` |
| **POST** | `/auth/login` | Herkese Açık | E-posta & parola ile giriş ve JWT token alma | `200 OK` (`{ token, user }`) | `401 Unauthorized` |
| **GET** | `/auth/me` | Bearer Token | Geçerli token sahibinin bilgilerini getir | `200 OK` | `401 Unauthorized` |
| **GET** | `/events` | Herkese Açık | Etkinlik arama & filtreleme (`?search=&category=`) | `200 OK` | — |
| **GET** | `/events/upcoming` | Herkese Açık | Bugün ve sonrası etkinlikler (en yakın önce) | `200 OK` | — |
| **GET** | `/events/:id` | Herkese Açık | Tekil etkinlik detayı | `200 OK` | `404 Not Found` |
| **POST** | `/events` | Bearer Token | Yeni etkinlik oluştur (`owner` token'dan alınır) | `201 Created` | `400`, `401` |
| **PATCH** | `/events/:id` | Token + Sahip | Etkinliği kısmi güncelle (`owner` değiştirilemez) | `200 OK` | `400`, `401`, `403`, `404` |
| **DELETE** | `/events/:id` | Token + Sahip | Etkinliği sil | `204 No Content` | `401`, `403`, `404` |

---

## 🔐 Sprint 10 Güvenlik ve Mimari Kuralları

1. **Parola Güvenliği (`bcryptjs`):** Parolalar düz metin olarak saklanmaz; `bcrypt.hash(password, 10)` ile hash'lenir ve `user-model.js` içindeki `toJSON` dönüşümü sayesinde `passwordHash` ve `__v` hiçbir API yanıtında dışarı sızmaz.
2. **JWT Yapısı (`jsonwebtoken`):** Girişte sadece `{ sub: user._id }` payload'ı ile `process.env.JWT_SECRET` kullanılarak token imzalanır. Kodda yedek (`fallback`) secret bulunmaz; `server.js` açılırken `JWT_SECRET` tanımlı değilse sunucu hata verip durur.
3. **Middleware Doğrulaması (`src/middleware/auth.js`):** `Authorization: Bearer <token>` başlığını okur, `jwt.verify` ile imzayı ve süreyi doğrular; `Bearer ` ön eki yoksa, token bozuksa, süresi dolmuşsa veya başka secret ile imzalandıysa `401` döner.
4. **Sahiplik (`owner`) Kontrolü:**
   - Etkinlik oluşturulurken `owner` gövdeden değil `req.user.id`'den atanır (`body` içindeki sahte `owner` yok sayılır).
   - `PATCH` ve `DELETE` işlemlerinde önce kayıt aranır (yoksa `404`), ardından `event.owner.toString() !== req.user.id` kontrolü ile yetkisiz kullanıcıya `403 Forbidden` dönülür.
5. **Bilgi Sızdırmayan Login Hatası:** "Kullanıcı yok" ve "parola yanlış" durumlarının ikisinde de aynı `401` kodu ve aynı hata mesajı (`"Invalid email or password"`) döndürülür.

---

## ⚠️ Standart Hata Formatı

```json
{
  "error": {
    "message": "Açıklayıcı hata mesajı"
  }
}
```

---

## 🛠️ Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleme
```bash
cd backend
npm install
```

### 2. Ortam Değişkenleri (`.env`)
`.env.example` dosyasını `.env` olarak kopyalayıp kendi değerlerinizi doldurun:
```bash
cp .env.example .env
```
Gerekli değişkenler:
- `PORT=3000`
- `MONGODB_URI=<MongoDB bağlantı adresi>`
- `JWT_SECRET=<Uzun rastgele gizli anahtar>`
- `JWT_EXPIRES_IN=1h`

> `.env` dosyası `.gitignore` ile korunur ve asla Git reposuna eklenmez.

### 3. Veritabanını Doldurma (Seed)
```bash
npm run seed
```
Önce etkinlikleri ve kullanıcıları temizler, hash'lenmiş parolalı bir seed kullanıcısı oluşturur ve 6 örnek etkinliği bu kullanıcının `_id`'si (`owner`) ile veritabanına ekler.

### 4. Sunucuyu Başlatma
```bash
npm run dev
```

---

## 🧪 Newman & Postman Testleri

Koleksiyon dosyası: [`requests/kampus-api.json`](requests/kampus-api.json)
Sonuç çıktısı: [`requests/run-results.json`](requests/run-results.json)

```bash
# Backend çalışırken Newman ile tüm senaryoları çalıştırma:
newman run requests/kampus-api.json
```

* **Toplam İstek:** 30 (30 Başarılı, 0 Hata)
* **Toplam Doğrulama (Assertion):** 53 (53 Başarılı, 0 Hata)
