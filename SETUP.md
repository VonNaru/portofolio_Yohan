# Portofolio Pancasila - Aplikasi React

Portfolio interaktif yang menampilkan refleksi nilai-nilai Pancasila dalam kehidupan, cita-cita, dan kontribusi sosial.

## 📋 Fitur Utama

- **Hero Section** - Profil diri dengan foto dan sambutan
- **Arti Hidup** - Filosofi dan nilai-nilai hidup
- **Cita-Cita** - Timeline milestone dan target jangka panjang
- **5 Sila Pancasila** - Penjelasan interaktif dengan tabs
- **Projects** - Showcase proyek-proyek sosial yang telah dilakukan
- **Refleksi Diri** - Pembelajaran, kekuatan, dan komitmen ke depan
- **Responsive Design** - Bekerja sempurna di desktop, tablet, dan mobile
- **Full Page Scroll** - Pengalaman scrolling yang mulus tanpa navbar

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 atau lebih tinggi)
- npm atau yarn

### Instalasi

1. Clone atau extract project ini
2. Masuk ke folder project:
```bash
cd tugas\ pancasila\ portofoli
```

3. Install dependencies:
```bash
npm install
```

4. Jalankan development server:
```bash
npm run dev
```

5. Buka browser dan akses: `http://localhost:3000`

## 📁 Struktur Project

```
tugas pancasila portofoli/
├── index.html                 # HTML entry point
├── package.json              # Dependencies & scripts
├── vite.config.js           # Vite configuration
├── src/
│   ├── main.jsx             # Entry point React
│   ├── App.jsx              # Main App component
│   ├── App.css              # App styles
│   ├── index.css            # Global styles
│   └── components/
│       ├── Hero.jsx         # Hero section
│       ├── Hero.css
│       ├── ArtiHidup.jsx    # Arti Hidup section
│       ├── ArtiHidup.css
│       ├── CitaCita.jsx     # Cita-Cita section (timeline)
│       ├── CitaCita.css
│       ├── Pancasila.jsx    # 5 Sila Pancasila (tabs)
│       ├── Pancasila.css
│       ├── Projects.jsx     # Projects showcase
│       ├── Projects.css
│       ├── Refleksi.jsx     # Refleksi Diri section
│       ├── Refleksi.css
│       ├── Footer.jsx       # Footer
│       └── Footer.css
├── README.md                 # Content template
├── design.md                 # Design guidelines
└── .gitignore              # Git ignore file
```

## 🎨 Palet Warna

- **Primary Red**: #DC143C
- **Gold/Accent**: #FFD700
- **Dark Blue**: #003366
- **Dark Gray**: #333333
- **White**: #FFFFFF

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## ✏️ Customization

### Mengubah Konten

Edit file komponen di folder `src/components/` untuk mengubah:
- Nama dan deskripsi di Hero.jsx
- Konten arti hidup di ArtiHidup.jsx
- Timeline cita-cita di CitaCita.jsx
- Isi sila Pancasila di Pancasila.jsx
- Project list di Projects.jsx
- Refleksi dan pembelajaran di Refleksi.jsx
- Contact info di Footer.jsx

### Menambahkan Gambar

1. Ganti placeholder image URLs dengan link gambar asli:
```jsx
<img src="path/to/your/image.jpg" alt="Description" />
```

2. Atau simpan gambar di folder `public/` dan reference dengan path relative

### Mengganti Warna

Ubah CSS variables di `src/index.css`:
```css
:root {
  --primary-red: #DC143C;
  --gold: #FFD700;
  /* ... */
}
```

## 📱 Responsiveness

Project menggunakan mobile-first approach dengan breakpoints:
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Import project dari GitHub
4. Vercel akan auto-detect Vite dan deploy

### Deploy ke Netlify

1. Build project: `npm run build`
2. Drag & drop folder `dist/` ke [netlify.com](https://netlify.com)

## 📚 Technologies Used

- **React 18** - UI Library
- **Vite** - Build tool & dev server
- **CSS3** - Styling dengan custom properties
- **Google Fonts** - Typography (Playfair Display & Roboto)

## 🎯 Performance

- Minified build size: ~50KB CSS + ~100KB JS
- Optimized images loading
- Smooth animations & transitions
- SEO friendly

## 📝 Notes

- Customize semua placeholder text dan images
- Update contact information di Footer
- Pastikan semua project descriptions akurat
- Test di berbagai devices sebelum publish

## 📄 License

Portofolio ini dibuat untuk keperluan akademis (Tugas Pancasila).

---

**Created with ❤️ & Pancasila Values**
