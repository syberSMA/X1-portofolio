# X1 Class website

Website resmi kelas **X1 SMA Negeri 2 Maginti** dibangun dengan **React + Vite**, kartu ID 3D berfisika gravitasi (**Three.js, React Three Fiber, Drei, Rapier, MeshLine**), smooth scroll (**Lenis**), dan animasi ringan (**GSAP ScrollTrigger**).

## Fitur Utama
- **Kartu Lanyard 3D Interaktif**: Menggantung pada tali kain berfisika gravitasi, bisa ditarik, digoyang, dan diputar (klik ganda untuk memutar kartu). Dilengkapi fallback kartu 2D statis jika perangkat tidak mendukung WebGL.
- **Tema Terang & Gelap Selang-Seling**: Kombinasi warna off-white hangat dan charcoal navy dengan aksen tunggal biru petrol, plus tombol toggle tema yang tersimpan di `localStorage`.
- **Roster Pelajaran**: Grid jadwal Senin–Sabtu dengan penanda otomatis **"Hari ini"** mengikuti zona waktu perangkat.
- **Anggota Kelas X1**: Daftar 24 siswa dengan nomor urut, avatar inisial, dan pencarian instan.
- **Kontak Wali Kelas**: Tombol langsung ke WhatsApp serta tombol salin nomor dengan notifikasi **"Tersalin"**.

## Aset Gambar (`public/`)
File `public/foto.png` (foto wali kelas **Wa Ode Afriani**) dan `public/logo.png` (logo kelas sekaligus favicon) sudah disertakan. Jika ingin mengganti gambar kapan saja:
1. Ganti file `public/foto.png` dengan foto baru (otomatis di-crop rapi fokus wajah).
2. Ganti file `public/logo.png` bila ingin memperbarui logo & favicon.

## Menjalankan Secara Lokal
Pastikan **Node.js (v18+)** sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Untuk mengecek hasil produksi:

```bash
npm run build
npm run preview
```

## Deploy ke Vercel (via GitHub)
1. Ekstrak file zip ini lalu upload seluruh isinya ke repository GitHub baru.
2. Buka [Vercel](https://vercel.com/), klik **Add New Project**, lalu pilih repository GitHub tersebut.
3. Framework akan otomatis terdeteksi sebagai **Vite** (`npm run build`, output `dist`) sesuai `vercel.json`.
4. Klik **Deploy**.

---
Copyright by Saybatul Hamdi
