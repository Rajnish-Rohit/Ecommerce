# 🌌 Nexora — Elite Boutique E-Commerce

Nexora is an ultra-premium, high-end boutique e-commerce showcase designed with modern web aesthetics, smooth micro-interactions, and hardware-accelerated animations. Built using React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

---

## ✨ Cinematic Key Features

### 1. Theatrical 3D Delivery Preloader
- **Narrative Storyline**: A custom, cinematic 7-stage loading animation representing an order's journey:
  1. **Brand Intro**: Golden gradient `NEXORA` logo shines on a dark luxury emerald canvas.
  2. **3D Packaging**: A 3D cardboard box splits and rotates, sealed with golden tape.
  3. **Laser Scan**: A horizontal yellow laser beam sweeps across the box.
  4. **Cargo Dispatch**: The box scales and drops into an arriving delivery truck.
  5. **Transit Travel**: The truck drives physically across the viewport from Left to Right (`x: ["-85vw", "85vw"]`) over a moving 3D road grid under city bokeh lights.
  6. **Golden Explosion**: On arrival, the box rises and bursts into dozens of floating sparks.
  7. **Boutique Welcome**: A gold-crested Welcome Screen displays for exactly 1 second.
- **Parting Curtains Transition**: Once welcome concludes, the dark emerald backdrop splits into Left and Right curtains that part off-screen (`translateX("-100%")` & `translateX(100%)`) with premium easing to reveal the homepage.
- **Scroll Lock Integration**: Scrolling is locked during launch and unlocked only after curtains have fully opened.

### 2. Smart Responsive Navigation (`Navbar`)
- **Promo Bar**: A forest-green (`#005D3B`) top bar showcasing member announcements, legal pages, and support info.
- **Address & Widgets**: MapPin-based "Select delivery location" widget, rounded search capsule, and outline wishlist/cart items.
- **Dynamic Scroll Collapse**: As the user scrolls down, the category icons fade out and collapse (`height: 0`, `opacity: 0`) using spring dynamics. The category row transitions into a thin, space-saving text-only navigation menu (listing `"HOME"`, `"FASHION"`, etc.), preserving screen space.
- **Mobile Menu Drawer**: Responsive hamburger button that triggers an animated side drawer for smooth touch control.

### 3. Luxury Carousel Hero Section
- **5-Second Slide Loop**: Automatic cross-fade slides presenting seasonal campaigns (Sneakers, Watches, Bags).
- **Progress Dash Indicators**: Numbered indicators (`01`, `02`, `03`) with active progress lines.
- **Glow Halos**: Background rings that shift colors to match the product layout of the active slide.
- **Adaptive Spacing**: Gaps and image boundaries scaled dynamically to prevent clipping on laptop displays.

### 4. 3D Marquee Testimonials
- **Tilted 3D Camera Grid**: Testimonials tilted in 3D perspective (`perspective: 1000px` rotated along X, Y, and Z axes).
- **Concentric Marquees**: Three vertical marquee columns scrolling at staggered speeds (`28s`, `34s`, `30s`) in opposite directions (`reverse` enabled on the center column).
- **Realistic Reviews**: Core feedback tailored to luxury e-commerce, shipping speed, returns, and authenticity checkups. Includes premium Unsplash stock avatar profiles.
- **Edge Fades**: Edge masks on all 4 boundaries blend cards smoothly into the background.

### 5. Luxury About Us Page
- **Editorial Presentation**: Narrative rows, side-by-side Mission & Vision card widgets with 3D cursor tilt transformations, and a grid of 7 interactive checklist modules with custom icons.

---

## 🛠️ Technology Stack

- **Framework**: React 19 (Verbatim module syntax) + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (configured directly via `@theme inline` in `src/index.css`)
- **Animations**: Framer Motion (hardware-accelerated coordinates, height, and scale interpolation)
- **Icons**: Lucide React
- **State Management**: Redux Toolkit (`@reduxjs/toolkit`) + React Redux
- **Notification**: Sonner Toaster

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
# Install package modules and Radix primitives
npm install
```

### 2. Development Server
Run the local Vite HMR server:
```bash
npm run dev
```

### 3. Production Build
Compile and optimize resources for production:
```bash
npm run build
```
The output will compile to `/dist`.

---

## 📂 Folder Structure

```
frontend/
├── public/                 # Static assets (including NexoraLogo.png)
├── src/
│   ├── api/                # API client configuration
│   ├── assets/             # Product and promo image visuals
│   ├── components/         # Page components (Navbar, Footer, ProductCard)
│   │   └── ui/             # Reusable shadcn atoms (Card, Avatar, Marquee)
│   ├── context/            # React Context stores
│   ├── lib/                # Shared utilities & constants
│   ├── pages/              # Routed pages (Home, Shop, AboutUs, ProductDetails)
│   ├── redux/              # Redux slices and Thunks
│   ├── App.tsx             # Root element containing preloader and routes
│   ├── index.css           # Tailwind v4 configuration and custom keyframes
│   └── store.ts            # Redux store provider configuration
```
