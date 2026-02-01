# Nexus Edge | Masa Depan Konektivitas

> **"Beyond Intelligence. Beyond Design."**

Nexus Edge adalah pengalaman landing page mutakhir yang dirancang untuk memamerkan teknologi antarmuka saraf kelas atas. Proyek ini menggantikan web "datar" tradisional dengan perjalanan sinematik yang imersif dalam 3D.

## Fitur Utama

### 1. Imersi 3D Sinematik
-   **Engine**: Dibangun dengan **React Three Fiber (R3F)** dan **Three.js**.
-   **Experience**: Medan bintang tanpa batas (`<Background3D />`) yang mengalir mulus di belakang bagian konten transparan.
-   **Levitation**: Tampilan produk menampilkan animasi mengambang berbasis fisika kustom dengan bayangan yang bernapas.

### 2. Alur Penjualan Psikologis (AIDA)
Perjalanan pengguna direkayasa untuk konversi:
-   **Attention**: Bagian Hero yang "Mindblowing" dengan tipografi gradien.
-   **Interest**: Kartu `ValueVisualizer` kaca neon.
-   **Desire**: Pameran `ProductCard` dengan efek parallax dan levitasi.
-   **Trust**: Marquee Tanpa Batas (logo partner) & `FAQSection` Glassmorphic.
-   **Action**: Call-To-Action (CTA) "Singularity" yang masif.

### 3. Kualitas Kelas "Unicorn"
-   **Mobile-First**: Tata letak fleksibel (`min-h-screen`) yang beradaptasi sempurna dengan iOS/Android.
-   **Performa**: Tanpa pergeseran tata letak (zero-layout shift), pemuatan aset yang dioptimalkan, dan preloader "Boot Sequence" kustom.
-   **Identitas**: Monogram Geometris 'N' Kustom dan kartu pratinjau sosial Open Graph.

## Tech Stack

-   **Core**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animation**: [Framer Motion](https://www.framer.com/motion/)
-   **3D**: [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [Maath](https://github.com/pmndrs/maath)
-   **Icons**: [Lucide React](https://lucide.dev/)

## Panduan Memulai

### Prasyarat
-   Node.js 18+
-   npm atau yarn

### Instalasi

1.  **Clone repository**
    ```bash
    git clone https://github.com/haerulyudaaditiya/nexus-edge.git
    cd nexus-edge
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment**
    Buat file `.env` di direktori root:
    ```env
    VITE_CONTENTFUL_SPACE_ID=your_space_id
    VITE_CONTENTFUL_ACCESS_TOKEN=your_access_token
    ```

4.  **Jalankan Server Development**
    ```bash
    npm run dev
    ```

5.  **Build untuk Production**
    ```bash
    npm run build
    ```

## Catatan Keamanan
Repository ini mengandalkan environment variables untuk konten API. **Jangan pernah commit file `.env` Anda.** File `.gitignore` sudah dikonfigurasi untuk mengecualikannya.

## Lisensi
MIT License.
