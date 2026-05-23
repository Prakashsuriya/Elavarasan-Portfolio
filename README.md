# ✨ K. Elavarasan — Futuristic Dialysis Technology Portfolio

A premium, interactive, and futuristic portfolio website built for **K. Elavarasan**, a dedicated Dialysis Technologist. The application combines a sleek clinical aesthetic with modern web technologies, showcasing clinical capabilities, academic milestones, and professional experiences.

Live link: [Really Great Site](https://www.reallygreatsite.com) *(Placeholder defined in codebase)*

---

## 🚀 Key Features

*   **🧬 3D Medical Hologram:** A real-time rendering of a kidney-like model inside a futuristic rotating frame with particle fields, built using **React Three Fiber** and **Three.js**.
*   **🤖 AI Portfolio Assistant:** An interactive, conversational chatbot powered by React state and Framer Motion that answers visitors' questions about Ela's skills, experience, education, and contact details.
*   **🎙️ Web Speech Voice Intro:** A text-to-speech greeting option that dynamically speaks Elavarasan's introduction upon user interaction.
*   **📊 Clinical Competency Matrix:** An interactive skills panel featuring glowing circular progress gauges for hemodialysis, CRRT, plasmapheresis, and emergency care.
*   **⏳ Supervised Experience Timeline:** A vertical timeline showcasing his role as a Dialysis Technologist Intern at Saveetha Medical College and Hospital.
*   **📄 Embedded Resume Hub:** A dedicated route (`/resume`) and dialog modal supporting seamless resume file previewing and direct download.
*   **🌓 Adaptive Dark & Light Modes:** Built using `next-themes` with clean layouts optimized for both viewing experiences.
*   **🌊 Ultra-smooth Scrolling:** Powered by `lenis` and **GSAP ScrollTrigger** for micro-animations and clean page-snap transitions.

---

## 🛠️ Tech Stack

*   **Framework:** [Next.js 15](https://nextjs.org/) (App Router, TypeScript)
*   **Runtime/Libraries:** [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
*   **Styling & UI Components:** [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/)
*   **3D Graphics:** [Three.js](https://threejs.org/) & [React Three Fiber](https://r3f.docs.pmnd.rs/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/) (GreenSock)
*   **Scrolling physics:** [Lenis Scroll](https://lenis.darkroom.engineering/)
*   **Deployment:** [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```text
Ela-Portfolio/
├── app/                  # Next.js App Router routes & pages
│   ├── globals.css       # Main CSS containing ambient design styles
│   ├── layout.tsx        # Base root layout & metadata config
│   ├── page.tsx          # Interactive home page component
│   └── resume/
│       └── route.ts      # API route serving the raw PDF file
├── components/           # Reusable UI component definitions
│   ├── ui/               # Radix and custom buttons/dialogs
│   ├── hero-scene.tsx    # 3D canvas and hologram kidney meshes
│   └── theme-provider.tsx# Theme provider for light/dark theme values
├── public/               # Static assets (images, gifs, resumes)
├── eslint.config.mjs     # ESLint configuration
├── next.config.ts        # Next.js configurations
├── package.json          # Dependencies & execution scripts
├── pnpm-lock.yaml        # Lockfile containing exact dependencies
├── vercel.json           # Vercel deployment configuration
└── tsconfig.json         # TypeScript configuration
```

---

## 💻 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed and [pnpm](https://pnpm.io/) package manager setup.

### Installation
1. Clone the repository to your local machine.
2. Navigate to the project root and install dependencies:
   ```bash
   pnpm install
   ```

### Running Locally
To launch the development server on `http://localhost:3000`:
```bash
pnpm dev
```

### Production Build
To test the build process locally before deployment:
```bash
pnpm build
pnpm start
```

---

## ☁️ Deployment on Vercel

The project includes a custom `vercel.json` to handle clean URLs and security headers. 

To deploy using Vercel CLI:
```bash
# Install Vercel CLI globally if not already installed
npm install -g vercel

# Run deployment
vercel
```

Alternatively, connect your GitHub repository directly to your Vercel Dashboard for automated Git-push deployments.

---

## 🏥 Clinical Background Summary

This portfolio represents the clinical skillset of **K. Elavarasan**:
*   **Education:** B.Sc Dialysis Technology (Saveetha University, 2022 - 2026, GPA: 8.0)
*   **Internship:** Saveetha Medical College and Hospital (Aug 2025 - Present)
*   **Specialties:** Hemodialysis, CRRT, Plasmapheresis, Hemoperfusion, Peritoneal Dialysis, and Patient Emergency management.
*   **Key Credentials:** Foundation Certificate in Palliative Care (NPTEL), Basics of Biology (NPTEL), and certifications from DIACON 2024, CRRTCON 2K25, and SIMATS DIACON 2025.

# Elavarasan-Portfolio
