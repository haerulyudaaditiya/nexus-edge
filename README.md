# Nexus Edge | The Future of Connection

![Nexus Edge](public/nexus-logo.svg)

> **"Beyond Intelligence. Beyond Design."**

Nexus Edge is a state-of-the-art landing page experience designed to showcase high-end neural interface technology. It replaces the traditional "flat" web with a cinematic, 3D-immersive journey.

## Key Features

### 1. Cinematic 3D Immersion
-   **Engine**: Built with **React Three Fiber (R3F)** and **Three.js**.
-   **Experience**: A continuous starfield (`<Background3D />`) that flows seamlessly behind transparent content sections.
-   **Levitation**: Product shots feature a custom physics-based floating animation with breathing shadows.

### 2. Psychological Sales Flow (AIDA)
The user journey is engineered for conversion:
-   **Attention**: "Mindblowing" Hero section with gradient typography.
-   **Interest**: Neon-glass `ValueVisualizer` cards.
-   **Desire**: Parallax `ProductCard` showcase.
-   **Trust**: Infinite Marquee (partner logos) & Glassmorphic `FAQSection`.
-   **Action**: A massive "Singularity" Call-To-Action (CTA).

### 3. "Unicorn" Grade Polish
-   **Mobile-First**: Fluid layouts (`min-h-screen`) that adapt perfectly to iOS/Android.
-   **Performance**: Zero-layout shift, optimized asset loading, and a custom "Boot Sequence" preloader.
-   **Identity**: Custom Geometric 'N' Monogram and Open Graph social preview cards.

## Tech Stack

-   **Core**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animation**: [Framer Motion](https://www.framer.com/motion/)
-   **3D**: [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [Maath](https://github.com/pmndrs/maath)
-   **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites
-   Node.js 18+
-   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/haerulyudaaditiya/nexus-edge.git
    cd nexus-edge
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment**
    Create a `.env` file in the root directory:
    ```env
    VITE_CONTENTFUL_SPACE_ID=your_space_id
    VITE_CONTENTFUL_ACCESS_TOKEN=your_access_token
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  **Build for Production**
    ```bash
    npm run build
    ```

## Security Note
This repository relies on environment variables for API content. **Never commit your `.env` file.** The `.gitignore` is pre-configured to exclude it.

## License
MIT License.
