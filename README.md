# WargaLokal

Website WargaLokal — project UAS. Repository ini berisi source code frontend React + Vite dan API backend PHP/MySQL.

## Struktur utama

- `src/` — source code frontend React.
- `public/` — aset publik frontend.
- `htdocs/api-sisehat/` — endpoint API PHP dan konfigurasi koneksi database.
- `sisehat (1).sql` — struktur database (schema-only; data pengguna/sample telah dihapus sebelum dipublikasikan).

## Menjalankan frontend secara lokal

1. Install Node.js versi yang sesuai dengan Vite pada `package.json`.
2. Buka terminal pada folder repository.
3. Jalankan:

   ```bash
   npm install
   npm run dev
   ```

4. Buka alamat lokal yang ditampilkan Vite.

Untuk membuat build production:

```bash
npm run build
```

Folder `dist/` akan dibuat otomatis dan sengaja tidak disimpan di Git.

## Menyiapkan backend PHP dan database

1. Siapkan server PHP dengan ekstensi `mysqli` dan database MySQL/MariaDB.
2. Buat database kosong.
3. Import file `sisehat (1).sql` melalui phpMyAdmin atau CLI.
4. Atur variabel environment berikut pada server PHP/hosting:
   - `DB_HOST`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_NAME`
   - `DB_PORT` (opsional; default `3306`)
5. Pastikan konfigurasi CORS di `htdocs/api-sisehat/config.php` memuat domain frontend yang benar.

**Penting:** `config.php` pada repository tidak berisi kredensial database aktif. Backend belum dapat terhubung sampai variabel database diatur pada server. Jangan memasukkan password, token, atau kredensial hosting ke repository.

## Catatan keamanan

- Jangan commit file `.env`, password database, token, atau data pengguna.
- File SQL yang disertakan hanya berisi definisi tabel, bukan data pengguna.
- `node_modules/`, `.vs/`, `dist/`, dan arsip build tidak disertakan karena dapat dibuat kembali atau tidak diperlukan sebagai source code.
