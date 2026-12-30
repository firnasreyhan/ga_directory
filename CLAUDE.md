# CLAUDE.md

## Tentang proyek
- Nama: GA Directory
- Tujuan: menyediakan satu sumber data rujukan untuk 15 poin data aset dan fasilitas
  General Affairs PT United Tractors Tbk (menggantikan data yang tersebar manual).
  Semua pengguna yang sudah login bisa melihat seluruh data. Hanya PIC yang ditunjuk
  untuk suatu poin, dan admin pusat, yang boleh menambah, mengubah, dan menghapus
  (hapus lunak, bisa dipulihkan). Setiap perubahan tercatat di log riwayat.
  Pengguna: karyawan GA (pembaca), PIC per poin, dan admin pusat
- Jenis: aplikasi web internal (SPA, di balik login, bisa di-install sebagai PWA)
- Pemelihara: satu orang frontend engineer, dibantu AI
- Backend: REST API terpisah. Base URL dari `VITE_API_BASE_URL`. Skema OpenAPI: belum ada

## Tech stack
React 19, TypeScript (strict), Vite, Tailwind CSS 4, shadcn/ui, React Router,
TanStack Query, TanStack Table, React Hook Form, Zod, Recharts,
Vitest + Testing Library, vite-plugin-pwa. Package manager: npm.

Jangan menambah library baru tanpa bertanya. Sebutkan alasannya dan dampaknya ke ukuran bundle.

## Perintah
- `npm run dev` : server lokal
- `npm run typecheck` : cek tipe
- `npm run lint` : lint
- `npm run test` : test
- `npm run build` : build produksi

## Struktur folder
```
src/
  app/          # router, provider, layout utama
  features/
    <nama-fitur>/
      api/          # query dan mutation
      components/
      pages/
      schemas.ts    # skema Zod
      index.ts      # satu-satunya pintu keluar fitur
  components/ui/    # komponen shadcn/ui
  components/       # komponen bersama
  lib/              # klien API, auth, util
```
- Fitur hanya boleh diimpor lewat `index.ts`-nya.
- `components/` dan `lib/` tidak boleh mengimpor dari `features/`.

## Aturan kode
- Tanpa `any`. Data dari luar (API, URL, storage) divalidasi dengan Zod, kecuali sudah bertipe dari OpenAPI.
- Data server dikelola TanStack Query. Jangan disalin ke `useState`.
- Panggil API hanya lewat klien di `lib/`, bukan `fetch` langsung di komponen.
- Form memakai React Hook Form + Zod.
- Setiap halaman di-lazy load.
- Komponen: PascalCase. File dan folder lain: kebab-case.
- Nama kode dalam bahasa Inggris, teks yang dilihat pengguna dalam bahasa Indonesia.

## UI
- Pakai komponen di `components/ui/` sebelum membuat yang baru.
- Warna dan spacing mengikuti token tema Tailwind, bukan nilai acak.
- Setiap tampilan data punya kondisi loading, kosong, dan error.
- Tampilan harus bisa dipakai di layar HP.

## Keamanan
- Jangan menaruh secret di kode atau di variabel `VITE_*`, karena ikut terkirim ke browser.
- Jangan menyimpan token di `localStorage`.
- Hak akses tetap diperiksa backend. Menyembunyikan tombol di FE bukan pengamanan.
- PWA tidak boleh meng-cache respons API.

## Cara kerja
- Untuk perubahan besar, jelaskan rencana dulu dan tunggu persetujuan.
- Ikuti pola yang sudah ada. Jangan merapikan kode di luar tugas.
- Tambahkan test untuk logika bisnis, skema, dan perbaikan bug.
- Sebelum bilang selesai, jalankan `typecheck`, `lint`, `test`, dan `build`. Laporkan hasil apa adanya.
- Jangan commit, push, atau deploy kecuali diminta.
