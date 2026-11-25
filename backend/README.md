# Kampüs Etkinlik Backend REST API — Sprint 9 (Tam CRUD & Sorgular)

Bu proje, **Sprint 9** kapsamında geliştirilmiş Node.js + Express + MongoDB (Mongoose) tabanlı tam teşekküllü bir REST API uygulamasıdır. Kampüs etkinlik verilerini MongoDB Atlas bulut veritabanında kalıcı (persistent) olarak saklar, arama (`?search=`), kategori filtreleme (`?category=`), yaklaşan etkinlikleri sıralama (`/events/upcoming`), kısmi güncelleme (`PATCH /events/:id`) ve silme (`DELETE /events/:id`) işlemlerini tam olarak destekler.

- **Öğrenci Adı Soyadı:** Erol Arda Akın
- **Öğrenci Numarası:** `2311012038`
- **Sprint:** Sprint 9 — Tam CRUD, PATCH, DELETE ve Sorgular
- **Test Başarısı:** 18 İstek, 45 Test, 0 Hata (%100 Geçti)

---

## 📋 REST Sözleşmesi Tablosu

| Metot | Endpoint | Amaç | Başarılı Yanıt | Hata Yanıtı | Durum |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Sunucu sağlık kontrolü ve öğrenci no | `200 OK` (`status: ok`, `student`) | — | Tamamlandı |
| **GET** | `/events` | Etkinlik arama & filtreleme (`?search=&category=`) | `200 OK` (Tarihe göre artan sıralı) | — | Çalışıyor |
| **GET** | `/events/upcoming` | Bugün ve sonrası etkinlikler (en yakın önce) | `200 OK` (Tarih ve saate göre artan) | — | Çalışıyor |
| **GET** | `/events/:id` | Tekil etkinlik detayı getirme | `200 OK` | `404 Not Found` | Çalışıyor |
| **POST** | `/events` | Yeni etkinlik oluşturma | `201 Created` (`_id` üretilir) | `400 Bad Request` | Çalışıyor |
| **PATCH** | `/events/:id` | Etkinlik kısmi güncelleme | `200 OK` (Güncellenmiş kayıt döner) | `400`, `404` | Çalışıyor |
| **DELETE** | `/events/:id` | Etkinlik silme | `204 No Content` (Gövde yok) | `404 Not Found` | Çalışıyor |

---

## 🚀 Sprint 9 Özellikleri ve Mimari

1. **Tarih Formatı (`"GG-AA-YYYY"`):**
   - API seviyesinde `"15-10-2026"` gibi `"GG-AA-YYYY"` biçimi kabul edilir ve döndürülür.
   - MongoDB veritabanında sıralama ve karşılaştırmaların doğru çalışması için yerel JavaScript `Date` nesnesi olarak saklanır.
   - `src/utils/date.js` modülü (`parseDate`, `formatDate`, `todayStart`) ve Mongoose şemasındaki `get`/`set` kancaları ile `toJSON: { getters: true }` kullanılmıştır.

2. **Sabit Rota Önceliği:**
   - Express yukarıdan aşağıya eşleştirme yaptığı için `GET /events/upcoming` rotası, `GET /events/:id` parametrik rotasından önce tanımlanmıştır. Böylece `/upcoming` bir `id` olarak algılanmaz.

3. **Kısmi Güncelleme (`PATCH /events/:id`):**
   - Boş gövde (`{}`) gönderildiğinde `400 Body is empty` döner.
   - Korumalı alanlar (`_id`, `createdAt`, `updatedAt`, `__v`) değiştirilmeye çalışıldığında `400 <alan> cannot be changed` döner.
   - `findByIdAndUpdate` metodunda `returnDocument: "after"` ile güncellenmiş belge döner; `runValidators: true` ile şema kuralları (enum, minlength, trim vb.) işletilir.
   - Geçersiz tarih veya şema ihlalinde `400`, olmayan/geçersiz id'de `404 Not Found` döner.

4. **Silme İşlemi (`DELETE /events/:id`):**
   - Başarılı silmede HTTP `204 No Content` durum kodu ile gövdesiz (`res.status(204).end()`) yanıt verilir.
   - Aynı silme isteği tekrar yapıldığında veya geçersiz id girildiğinde `404 Not Found` döner.

5. **Arama ve Filtreleme (`GET /events` & `/events/upcoming`):**
   - `?search=` parametresi ile büyük/küçük harf duyarsız (`$options: "i"`) başlık araması yapılır. Özel regex karakterleri (`(`, `*`, `?` vb.) sanitizasyon ile kaçırılarak 500 hataları engellenir.
   - `?category=` parametresi ile kategoriye göre filtreleme yapılır.
   - `/events/upcoming` rotası `todayStart()` ile bugünden itibaren olan etkinlikleri `{ date: 1, time: 1 }` şeklinde sıralar. Geçmiş etkinlikler filtrelenir.

---

## ⚠️ Standart Hata Formatı

Tüm hata yanıtları standart JSON yapısındadır:

```json
{
  "error": {
    "message": "Açıklayıcı hata mesajı"
  }
}
```

* **Bulunamayan Etkinlik / Geçersiz ID:** `404 Not Found` $\rightarrow$ `{"error": {"message": "Event not found"}}`
* **Doğrulama & Veri Hatası:** `400 Bad Request` $\rightarrow$ `{"error": {"message": "..."}}`
* **Sunucu Hatası:** `500 Server error` $\rightarrow$ `{"error": {"message": "Server error"}}`

---

## 🛠️ Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleme
```bash
cd backend
npm install
```

### 2. Çevre Değişkenleri (.env)
`.env.example` dosyasını `.env` olarak kopyalayın:
```bash
cp .env.example .env
```
`.env` içeriğinde Atlas bağlantı URI'si tanımlanır. Gerçek `.env` dosyası asla repoya eklenmez (`.gitignore` ile korunur).

### 3. Veritabanını Doldurma (Seed)
Geçmiş ve gelecek tarihleri içeren 6 adet özgün etkinliği yüklemek için:
```bash
npm run seed
```
*(Her çalıştırmada önce koleksiyonu temizler, ardından 6 etkinliği ekler).*

### 4. Sunucuyu Başlatma
```bash
npm run dev
```
Sunucu varsayılan olarak `http://localhost:3000` portunda çalışır.

---

## 🧪 Postman & Newman Testleri

Dersin resmi test koleksiyonu olan `https://webdersi.vercel.app/test.json` ile tüm testler çalıştırılmış ve tam başarı elde edilmiştir.

### Newman ile Terminalden Doğrulama:
```bash
newman run https://webdersi.vercel.app/test.json
```

### Test Sonuç Özeti (`backend/requests/run-results.json`):
- **Toplam İstek (Requests):** 18 (18 Başarılı, 0 Hata)
- **Toplam Doğrulama (Assertions):** 45 (45 Başarılı, 0 Hata)
- **Başarı Oranı:** %100

Postman Collection Runner sonuçları [`backend/requests/run-results.json`](requests/run-results.json) dosyasına kaydedilmiştir.
