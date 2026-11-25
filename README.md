# 🎓 Kampüs Etkinlikleri — Full-Stack (Sprint 9: Tam CRUD & Sorgular)

![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-v8%2Fv9-880000?logo=mongoose&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-v2.1-FF6C37?logo=postman&logoColor=white)
![Newman](https://img.shields.io/badge/Newman-Passing%2045%2F45-success?logo=postman&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=react-router&logoColor=white)
![Build](https://img.shields.io/badge/Build-Passing-success)

Bu depo, **Kampüs Etkinlikleri Yönetim Sistemi**'nin modern React (SPA) frontend arayüzü ile birlikte **Sprint 9** kapsamında geliştirilen **Node.js + Express + MongoDB (Mongoose)** tam yığın (full-stack) REST API projesidir.

---

## 📌 Proje ve Teslim Bilgileri

| Alan | Bilgi |
| :--- | :--- |
| **Öğrenci Adı Soyadı** | **Erol Arda Akın** |
| **Öğrenci Numarası** | **2311012038** |
| **Sprint** | **Sprint 9 — Tam CRUD, PATCH, DELETE ve Sorgular** |
| **Test Başarısı** | **18 İstek, 45 Test, 0 Hata (%100 Başarı)** |
| **Canlı Vercel Adresi** | [https://erolardaakin-frontend.vercel.app/](https://erolardaakin-frontend.vercel.app/) |
| **GitHub Deposu** | [https://github.com/ardalakin/sprint2](https://github.com/ardalakin/sprint2) |
| **Backend API URL** | `http://localhost:3000` |

---

## 🚀 Sprint 9: Tam CRUD ve Sorgu Özellikleri

- **📅 GG-AA-YYYY Tarih Entegrasyonu:**
  - API uç noktaları `"15-10-2026"` gibi `GG-AA-YYYY` biçiminde tarih kabul eder ve döner.
  - Veritabanı içinde sıralama ve tarih filtrelerinin kusursuz çalışması için gerçek `Date` olarak saklanır.
  - `src/utils/date.js` üzerinden `parseDate`, `formatDate` ve `todayStart` fonksiyonları ile Mongoose şemasında `getter/setter` ve `toJSON: { getters: true }` yapılandırılmıştır.
- **🔄 Sıralı Rota Yapısı (`src/routes/event-routes.js`):**
  - Express yukarıdan aşağıya route eşlemesi yaptığı için `GET /events/upcoming` rotası, parametrik `GET /events/:id` rotasından önce tanımlanmıştır.
- **✏️ Kısmi Güncelleme (`PATCH /events/:id`):**
  - Yalnızca gönderilen alanlar güncellenir.
  - `{}` boş gövde geldiğinde `400 Body is empty` döner.
  - Korumalı alanlar (`_id`, `createdAt`, `updatedAt`, `__v`) güncellenmek istendiğinde `400 <alan> cannot be changed` döner.
  - `findByIdAndUpdate` metodunda `{ returnDocument: "after", runValidators: true }` kullanılarak güncellenmiş kayıt döndürülür ve Mongoose şema kuralları işletilir.
- **🗑️ Silme İşlemi (`DELETE /events/:id`):**
  - Kayıt silindiğinde `204 No Content` ve boş gövde (`res.status(204).end()`) ile yanıtlanır.
  - İkinci kez silinmeye çalışıldığında veya geçersiz id girildiğinde `404 Not Found` döner.
- **🔍 Arama ve Filtreleme (`GET /events` & `GET /events/upcoming`):**
  - `GET /events?category=Atölye` ile kategoriye göre filtreleme.
  - `GET /events?search=atölye` ile büyük/küçük harf duyarsız başlık araması (`$options: "i"`). Arama sorgusu regex özel işaretlerinden arındırılarak güvenli hale getirilmiştir.
  - `GET /events/upcoming` ile bugünün başından itibaren (`$gte: todayStart()`) olan etkinlikler tarih ve saate göre artan sıralanır.
- **🌱 Geçmiş Tarihli Seed Verisi:**
  - `seedEvents` içerisinde en az 2 etkinlik bugünden önceki tarihlere ayarlanmıştır (örn. `15-10-2026` ve `05-11-2026`), böylece `/events/upcoming` filtreleme doğrulanabilir.

---

## 📋 REST API Sözleşmesi Tablosu

| Metot | Uç Nokta (Endpoint) | Amaç | Başarılı Yanıt | Hata Yanıtı | Durum |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Sağlık kontrolü ve öğrenci numarası | `200 OK` | — | Tamamlandı |
| **GET** | `/events` | Etkinlik arama & filtreleme (`?search=&category=`) | `200 OK` | — | Çalışıyor |
| **GET** | `/events/upcoming` | Yaklaşan etkinlikler (bugün ve sonrası) | `200 OK` · tarihe göre sıralı | — | Çalışıyor |
| **GET** | `/events/:id` | Tekil etkinlik detayı getirme | `200 OK` | `404 Not Found` | Çalışıyor |
| **POST** | `/events` | Yeni etkinlik oluşturma | `201 Created` | `400 Bad Request` | Çalışıyor |
| **PATCH** | `/events/:id` | Etkinlik kısmi güncelleme | `200 OK` · güncel kayıt | `400`, `404` | Çalışıyor |
| **DELETE** | `/events/:id` | Etkinliği silme | `204 No Content` · gövde yok | `404 Not Found` | Çalışıyor |

---

## ⚠️ Standart Hata Formatı

Tüm hata durumlarında API tutarlı olarak aşağıdaki JSON gövdesini döner:

```json
{
  "error": {
    "message": "Açıklayıcı hata mesajı"
  }
}
```

* **Bulunamayan Etkinlik / Geçersiz ID:** `404 Not Found` $\rightarrow$ `{"error": {"message": "Event not found"}}`
* **Doğrulama ve Hatalı Veri:** `400 Bad Request` $\rightarrow$ `{"error": {"message": "..."}}`
* **Beklenmeyen Sunucu Hatası:** `500 Server error` $\rightarrow$ `{"error": {"message": "Server error"}}`

---

## 🛠️ Kurulum ve Yerel Çalıştırma

### 1. Backend REST API Başlatma

```bash
# Backend dizinine geçin
cd backend

# Bağımlılıkları yükleyin
npm install

# .env dosyasını oluşturun
cp .env.example .env

# Veritabanını geçmiş ve gelecek tarihli 6 örnek etkinlikle doldurun
npm run seed

# Geliştirme modunda (watch mode) başlatın
npm run dev
```
> Sunucu varsayılan olarak `http://localhost:3000` adresinde ayağa kalkar.

### 2. Frontend Uygulamasını Başlatma

```bash
# Frontend dizinine geçin
cd frontend

# Bağımlılıkları yükleyin
npm install

# Vite geliştirme sunucusunu başlatın
npm run dev
```
> Frontend varsayılan olarak `http://localhost:5173` adresinde açılır.

---

## 🧪 Postman & Newman Otomatik Testleri

Sprint 9 resmi test koleksiyonu olan `https://webdersi.vercel.app/test.json` üzerindeki **18 isteğin tamamı ve 45 test assertion'ı %100 başarıyla (0 hata)** geçmiş ve sonuçlar kaydedilmiştir.

```bash
# Masada test komutu (backend açıkken):
newman run https://webdersi.vercel.app/test.json
```

Test çalıştırma raporu: [`backend/requests/run-results.json`](backend/requests/run-results.json)

| No | İstek Adı | Metot | Endpoint | Doğrulama Sayısı | Sonuç |
| :---: | :--- | :---: | :--- | :---: | :---: |
| 01 | Health | `GET` | `/health` | 3 test | ✅ Geçti |
| 02 | Etkinlik listesi | `GET` | `/events` | 4 test | ✅ Geçti |
| 03 | Tek etkinlik | `GET` | `/events/:id` | 2 test | ✅ Geçti |
| 04 | Olmayan etkinlik | `GET` | `/events/yok` | 2 test | ✅ Geçti |
| 05 | Etkinlik oluştur | `POST` | `/events` | 3 test | ✅ Geçti |
| 06 | Eksik veri | `POST` | `/events` | 2 test | ✅ Geçti |
| 07 | Yanlış tarih biçimi | `POST` | `/events` | 2 test | ✅ Geçti |
| 08 | Güncelle | `PATCH` | `/events/:id` | 3 test | ✅ Geçti |
| 09 | Tarih güncelle | `PATCH` | `/events/:id` | 2 test | ✅ Geçti |
| 10 | Boş body | `PATCH` | `/events/:id` | 2 test | ✅ Geçti |
| 11 | Geçersiz kategori | `PATCH` | `/events/:id` | 2 test | ✅ Geçti |
| 12 | _id değiştirme | `PATCH` | `/events/:id` | 2 test | ✅ Geçti |
| 13 | Olmayan id güncelle | `PATCH` | `/events/:id` | 2 test | ✅ Geçti |
| 14 | Arama | `GET` | `/events?search=atölye` | 3 test | ✅ Geçti |
| 15 | Arama + kategori | `GET` | `/events?category=Atölye&search=robotik` | 3 test | ✅ Geçti |
| 16 | Yaklaşan etkinlikler | `GET` | `/events/upcoming` | 4 test | ✅ Geçti |
| 17 | Sil | `DELETE` | `/events/:id` | 2 test | ✅ Geçti |
| 18 | Tekrar sil | `DELETE` | `/events/:id` | 2 test | ✅ Geçti |

---

## 📁 Proje Klasör Yapısı (Sprint 9)

```text
kampus-etkinlik/
├── backend/
│   ├── requests/
│   │   ├── kampus-api.json          # Sprint 9 resmi test koleksiyonu
│   │   └── run-results.json         # 18 istek / 45 test 0 hata Runner sonucu
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Mongoose bağlantı modülü
│   │   ├── controllers/
│   │   │   └── event-controller.js  # CRUD, PATCH, DELETE, regex arama, upcoming
│   │   ├── data/
│   │   │   └── seed-events.js       # Geçmiş ve gelecek tarihli 6 örnek veri
│   │   ├── models/
│   │   │   └── event-model.js       # Date getter/setter, toJSON getters, timestamps
│   │   ├── routes/
│   │   │   └── event-routes.js      # /upcoming önce, :id sonra route sıralaması
│   │   ├── utils/
│   │   │   └── date.js              # parseDate, formatDate, todayStart
│   │   ├── app.js                   # Express konfigürasyonu ve hata middleware'i
│   │   ├── seed.js                  # deleteMany + insertMany seed scripti
│   │   └── server.js                # DB bağlantısı ve app.listen
│   ├── .env                         # Atlas bağlantı URI'si (Git'e kapalı)
│   ├── .env.example                 # mongodb://127.0.0.1:27017/kampus yer tutucu
│   ├── .gitignore                   # node_modules ve .env koruması
│   ├── package.json                 # Bağımlılıklar ve scriptler
│   └── README.md                    # Backend detaylı dokümantasyonu
├── frontend/                        # React + TS + Vite SPA
└── README.md                        # Ana proje dokümantasyonu
```

---

## 🔒 Güvenlik Standartları

- Gerçek MongoDB Atlas URI'si ve veritabanı şifresi sadece yerel `.env` dosyasında tutulur.
- `.gitignore` ile `.env` dosyasının repoya eklenmesi engellenmiştir. Repoda sadece `mongodb://127.0.0.1:27017/kampus` içeren `.env.example` yer almaktadır.
