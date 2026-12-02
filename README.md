# 🎓 Kampüs Etkinlikleri — Full-Stack (Sprint 10: Kayıt, Giriş, JWT & Sahiplik)

![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-v9-880000?logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?logo=jsonwebtokens&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)
![Newman](https://img.shields.io/badge/Newman-Passing%2053%2F53-success?logo=postman&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)

Bu depo, **Kampüs Etkinlikleri Yönetim Sistemi**'nin React frontend arayüzü ile birlikte **Sprint 10** kapsamında geliştirilen **Node.js + Express + MongoDB + JWT** tabanlı kimlik doğrulama ve sahiplik yetkilendirmesine sahip REST API projesidir.

---

## 📌 Proje ve Teslim Bilgileri

| Alan | Bilgi |
| :--- | :--- |
| **Öğrenci Adı Soyadı** | **Erol Arda Akın** |
| **Öğrenci Numarası** | **2311012038** |
| **Sprint** | **Sprint 10 — Kayıt, Giriş, JWT ve Sahiplik Kontrolü** |
| **Test Başarısı** | **30 İstek, 53 Test, 0 Hata (%100 Başarı)** |
| **Canlı Vercel Adresi** | [https://erolardaakin-frontend.vercel.app/](https://erolardaakin-frontend.vercel.app/) |
| **GitHub Deposu** | [https://github.com/ardalakin/sprint2](https://github.com/ardalakin/sprint2) |
| **Backend API URL** | `http://localhost:3000` |

---

## 🚀 Sprint 10: Kimlik Doğrulama ve Yetkilendirme Özellikleri

- **👤 Kullanıcı Modeli (`src/models/user-model.js`):**
  - `name`, `email` (`unique`, `lowercase`, `trim`), `passwordHash` ve `timestamps`.
  - `toJSON.transform` ile `passwordHash` ve `__v` hiçbir JSON yanıtına sızmaz.
- **🔑 Kayıt, Giriş ve Profil (`src/controllers/auth-controller.js`):**
  - `POST /auth/register`: Eksik alan ve 6 karakterden kısa parolada `400`, aynı e-postada `409 Conflict`, parolayı `bcryptjs` ile hash'leyip `201` döner.
  - `POST /auth/login`: Kullanıcı bulunamadığında ve parola yanlış olduğunda aynı `401` mesajını döner; başarılıysa `{ token, user }` yanıtı üretir.
  - `GET /auth/me`: Geçerli token sahibini döner.
- **🛡️ Bearer Token Middleware (`src/middleware/auth.js`):**
  - `Authorization: Bearer <token>` başlığını kontrol eder; `jwt.verify` ile doğrular ve `req.user = { id: payload.sub }` olarak kaydeder. Token yoksa, `Bearer ` ön eki eksikse, bozuksa, başka secret'lıysa veya süresi dolmuşsa `401` döner.
- **🔐 Etkinlik Sahipliği (`owner`):**
  - `POST /events`, `PATCH /events/:id` ve `DELETE /events/:id` rotaları token gerektirir (okuma amaçlı tüm `GET` rotaları herkese açık kalır).
  - Oluşturulan etkinliğin `owner` alanı body'den değil token'dan (`req.user.id`) alınır.
  - `PATCH` ve `DELETE` işlemlerinde önce kayıt aranır (yoksa `404`), ardından yalnızca etkinliğin sahibi (`owner.toString() === req.user.id`) işlem yapabilir; başka kullanıcı `403 Forbidden` alır. `PATCH` ile `owner` değiştirilemez (`400`).
- **🌱 Güncellenmiş Seed Script (`src/seed.js`):**
  - Önce etkinlikleri ve kullanıcıları temizler, hash'lenmiş parolalı bir seed kullanıcısı oluşturur ve tüm başlangıç etkinliklerini bu kullanıcıya (`owner`) bağlar.
- **🔒 Gizli Bilgi Güvenliği:**
  - Kodda yedek (`fallback`) `JWT_SECRET` yoktur; `server.js` açılırken `JWT_SECRET` yoksa sunucu hata ile durdurulur. `.env` ve gerçek şifreler repoda ve Git geçmişinde bulunmaz.

---

## 📋 REST API Sözleşmesi Tablosu

| Metot | Uç Nokta (Endpoint) | Yetki | Başarılı Yanıt | Hata Yanıtı |
| :--- | :--- | :---: | :--- | :--- |
| **GET** | `/health` | Açık | `200 OK` (`student: "2311012038"`) | — |
| **POST** | `/auth/register` | Açık | `201 Created` (`_id, name, email`) | `400`, `409` |
| **POST** | `/auth/login` | Açık | `200 OK` (`{ token, user }`) | `401` |
| **GET** | `/auth/me` | Bearer Token | `200 OK` (`_id, name, email`) | `401` |
| **GET** | `/events` | Açık | `200 OK` (`?search=&category=`) | — |
| **GET** | `/events/upcoming` | Açık | `200 OK` (tarihe göre sıralı) | — |
| **GET** | `/events/:id` | Açık | `200 OK` | `404` |
| **POST** | `/events` | Bearer Token | `201 Created` (`owner` token'dan) | `400`, `401` |
| **PATCH** | `/events/:id` | Token + Sahip | `200 OK` (güncel kayıt) | `400`, `401`, `403`, `404` |
| **DELETE** | `/events/:id` | Token + Sahip | `204 No Content` (gövde yok) | `401`, `403`, `404` |

---

## 🛠️ Kurulum ve Yerel Çalıştırma

```bash
cd backend
npm install
cp .env.example .env
# .env içine MONGODB_URI ve güçlü bir JWT_SECRET girin
npm run seed
npm run dev
```

---

## 🧪 Newman Otomatik Testleri

Sprint 10 test koleksiyonu ([`backend/requests/kampus-api.json`](backend/requests/kampus-api.json)) arka uç açıkken Newman ile çalıştırılmış ve **30 istek, 53 doğrulamanın tamamı 0 hata ile** geçmiştir. Sonuç raporu: [`backend/requests/run-results.json`](backend/requests/run-results.json).

```bash
cd backend
newman run requests/kampus-api.json
```

---

## 📁 Proje Klasör Yapısı (Sprint 10)

```text
kampus-etkinlik/
├── backend/
│   ├── requests/
│   │   ├── kampus-api.json            # Sprint 10 Postman/Newman test koleksiyonu
│   │   └── run-results.json           # 30 istek / 53 test 0 hata sonucu
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js            # Mongoose bağlantı modülü
│   │   ├── controllers/
│   │   │   ├── auth-controller.js     # register, login, me
│   │   │   └── event-controller.js    # CRUD, arama, upcoming & sahiplik kontrolü
│   │   ├── data/
│   │   │   └── seed-events.js         # 6 başlangıç etkinliği
│   │   ├── middleware/
│   │   │   └── auth.js                # Bearer JWT doğrulama middleware'i
│   │   ├── models/
│   │   │   ├── event-model.js         # Event şeması (+ owner ObjectId ref User)
│   │   │   └── user-model.js          # User şeması (toJSON ile hash gizleme)
│   │   ├── routes/
│   │   │   ├── auth-routes.js         # /register, /login, /me
│   │   │   └── event-routes.js        # GET açık; POST/PATCH/DELETE middleware korumalı
│   │   ├── utils/
│   │   │   └── date.js                # GG-AA-YYYY tarih yardımcıları
│   │   ├── app.js                     # /auth ve /events yönlendirmeleri
│   │   ├── seed.js                    # Seed kullanıcısı + 6 etkinlik seed scripti
│   │   └── server.js                  # JWT_SECRET ve DB kontrolü sonrası başlatma
│   ├── .env                           # Yerel ayarlar (Git'e kapalı)
│   ├── .env.example                   # PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN
│   ├── .gitignore                     # node_modules ve .env koruması
│   ├── package.json                   # bcryptjs, jsonwebtoken bağımlılıkları
│   └── README.md                      # Backend dokümantasyonu
├── frontend/                          # React + TS + Vite SPA
└── README.md                          # Ana proje dokümantasyonu
```
