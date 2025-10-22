# Yousief Sameh Portfolio

A modern, animated, and responsive developer portfolio showcasing projects, blogs, and professional experience. Built with Next.js 14, TypeScript, and Tailwind CSS, featuring smooth GSAP animations and a dark/light theme.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC)](https://tailwindcss.com/)

## 🎯 Project Overview

This portfolio website serves as a professional showcase of my work, featuring an animated and interactive user interface built with modern web technologies. It includes dedicated sections for projects, blog posts, and contact information, all wrapped in a sleek design system powered by Shadcn UI.

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router, Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, Shadcn UI
- **Animations:** GSAP
- **State Management:** TanStack Query (React Query)
- **Database:** Your preferred DB solution
- **Authentication:** Better Auth
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

## ✨ Features

### General

- 🎨 Modern and sleek design
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive layout
- ♿ Accessibility compliant
- 🎯 SEO optimized
- ⚡ Optimized performance

### Pages

- **Home**: Animated hero section and featured content
- **About**: Professional background and skills
- **Projects**: Interactive project showcase with:
  - Project descriptions
  - Live demo links
  - GitHub repositories
  - Technology tags
  - Image galleries
- **Blog**: Dynamic blog platform with:
  - Rich content editor
  - Image support
- **Contact**: Contact form with email integration

## 📁 Folder Structure

```
portfolio/
├── src/
│   ├── app/                 # App router pages
│   ├── components/          # Shared React components
│   │   ├── ui/             # Shared UI components
│   │   └── layout/         # Layout components
│   ├── modules/            # Feature modules
│   │   ├── home/           # Home page module
│   │   ├── about/          # About page module
│   │   ├── projects/       # Projects page module
│   │   ├── blog/           # Blog page module
│   │   └── contact/        # Contact page module
│   ├── lib/                # Utility functions
│   ├── hooks/              # Global hoooks
│   ├── data/               # Data layer (API handlers)
│   │   ├── projects/       # Project-related data functions
│   │   ├── blog/           # Blog-related data functions
│   ├── types/              # TypeScript types
│   ├── utils/              # Helper utilities
│   └── state/              # Server state management
│       ├── config.ts      # TanStack Query configuration
│       └── hooks/         # Server state hooks
├── public/                 # Static assets
├── prisma/                 # Database schema
└── config/                 # Configuration files
```

## 🚀 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/YousiefSameh/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables.

4. **Run the development server**
   ```bash
   pnpm dev
   ```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 📜 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format with Prettier
- `pnpm type-check` - Run TypeScript compiler check

## 🌐 Deployment

This portfolio is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add required environment variables
4. Deploy!

For other platforms, ensure you:

- Set up environment variables
- Configure build settings
- Set up proper Node.js version

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by [Yousief Sameh](https://github.com/YousiefSameh)
