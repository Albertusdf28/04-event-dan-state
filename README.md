# W05 – Event & State

# Praktikum 1
## Hasil Tampilan
Berikut adalah hasil deploy aplikasi Next.js:

![Hasil Deploy](./ss-soal-1.png)

---

## Apa yang Saya Pelajari
Pada tugas ini saya mempelajari:
- Membuat sebuah Event Handler pada sebuah tombol
- Pemanggian method handler tanpa (), contoh benar {handleClick} contoh salah {handleClick()}

## Error yang Ditemui dan Solusinya
Selama pengerjaan tugas ini, terdapat beberapa kendala yang ditemui, antara lain:

  ### 1. UnHandled Runtime Error
  **Penyebab:**
  - Tidak Memberikan perintah ini "use client"; pada baris pertama file page.tsx
  
  **Solusi:**
  - Memberikan perintah ini "use client"; pada baris pertama file page.tsx

---

# Praktikum 2
## Hasil Tampilan
Berikut adalah hasil deploy aplikasi Next.js:

![Hasil Deploy](./ss-soal-2.png)

---

## Apa yang Saya Pelajari
Pada tugas ini saya mempelajari:
- Membuat fungsi pada component button.tsx

## Error yang Ditemui dan Solusinya
Selama pengerjaan tugas ini, terdapat beberapa kendala yang ditemui, antara lain:

  ### 1. Binding element 'isiPesan' implicitly has an 'any' type
  **Penyebab:**
  - TypeScript ingin tipe props-nya di tentukan
  
  **Solusi:**
  - deklarasikan type props-nya, contoh: "Tombol_2({ isiPesan, namaTombol }: { isiPesan: string; namaTombol: string })"
  
---

# Praktikum 3
## Hasil Tampilan
Berikut adalah hasil deploy aplikasi Next.js:

![Hasil Deploy](./ss-soal-3.png)

---

## Apa yang Saya Pelajari
Pada tugas ini saya mempelajari:
- Propagation dapat terjadi jika ada beberapa event handler diparent element maupun child element

## Error yang Ditemui dan Solusinya
Selama pengerjaan tugas ini, terdapat beberapa kendala yang ditemui, antara lain:

  ### 1. Propagation, terjadi alert 2 kali saat klik tombol
  **Penyebab:**
  - ada event handle pada element parent dan chile
  
  **Solusi:**
  - stop propagation pada button components
