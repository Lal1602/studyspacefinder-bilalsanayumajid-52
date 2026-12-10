# Study Space Finder API

## Cara Menjalankan Server
Masuk ke folder `02 Backend`, lalu jalankan:

```bash
node server.js
```

Server akan berjalan di `http://localhost:3000`.

### Endpoint yang Tersedia
- `GET /` — Informasi API dan daftar endpoint.
- `GET /places` — Menampilkan daftar tempat belajar dari `dataset/03_dataset.json`.

## Cara Menguji API
Jalankan automated test dengan perintah:

```bash
node --test api.test.js
```

Atau uji manual melalui browser / `curl` saat server berjalan:

```bash
curl http://localhost:3000/places
```
