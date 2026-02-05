# DeepGuard AI - AI Image & Deepfake Detection Platform

A modern, professional forensic analysis web platform for detecting AI-generated and deepfake media.

![DeepGuard AI](https://img.shields.io/badge/DeepGuard-AI-4F8CFF?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=for-the-badge&logo=tailwindcss)

## 🚀 Features

### Detection Dashboard
- **Drag & Drop Upload** - Easy media upload with preview
- **Real-time Analysis** - Multi-layer forensic examination with progress tracking
- **Probability Scoring** - Visual probability meter with color-coded indicators
- **Forensic Signals** - Detailed breakdown of detection signals:
  - Texture Consistency
  - Frequency Artifacts
  - Lighting Physics
  - Geometry & Symmetry
  - Semantic Anomalies
- **Artifact Heatmap** - Visual overlay showing suspicious regions

### Video Analysis
- **Frame-by-frame Analysis** - Temporal consistency examination
- **Lip-Sync Detection** - Audio-visual synchronization scoring
- **Blink Rate Analysis** - Natural behavior pattern detection
- **Facial Motion Tracking** - Expression authenticity assessment
- **Timeline Markers** - Suspicious frame identification

### Demo Mode
- Load pre-selected sample media for testing
- Compare authentic vs AI-generated content

### Model Transparency
- Detection methodology documentation
- Known limitations
- Ethical positioning
- Research foundation

## 🎨 Design

- **Theme**: Dark mode with optional light theme toggle
- **UI Style**: NVIDIA / OpenAI / Palantir-inspired dashboards
- **Visual Elements**: Glassmorphism panels, subtle gradients, cyber grid backgrounds
- **Animations**: Scan-line effects, glow pulses, smooth transitions

### Color Palette
- Background: `#0B0F19`
- Primary Accent: `#4F8CFF`
- Secondary Accent: `#00FFC6`
- Alert/Risk: `#FF4D4D`
- Safe Indicator: `#2DFF7A`

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd deepfake-detector

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🏃 Running the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start

# Linting
npm run lint
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
src/
├── app/
│   ├── analyze/           # Image analysis page
│   ├── video-analysis/    # Video analysis page
│   ├── transparency/      # Methodology page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── analysis/          # Analysis-related components
│   │   ├── UploadPanel.tsx
│   │   ├── AnalysisProgress.tsx
│   │   ├── ResultsPanel.tsx
│   │   ├── VideoAnalysisPanel.tsx
│   │   └── DemoMode.tsx
│   ├── landing/           # Landing page components
│   │   └── HeroSection.tsx
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── GlassCard.tsx
│       ├── ProgressBar.tsx
│       └── ProbabilityMeter.tsx
├── contexts/
│   └── ThemeContext.tsx   # Theme management
├── hooks/
│   └── useAnalysis.ts     # Custom analysis hooks
└── services/
    └── api.ts             # API service (mock/placeholder)
```

## 🔌 API Integration

The platform includes placeholder API functions in `src/services/api.ts`. To connect to a real backend:

1. Update `API_CONFIG.baseUrl` with your API endpoint
2. Implement actual fetch calls in `analyzeImage()` and `analyzeVideo()`
3. Update response type interfaces as needed

```typescript
// Example API configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
  endpoints: {
    analyzeImage: '/analyze/image',
    analyzeVideo: '/analyze/video',
  },
};
```

## ⚠️ Important Disclaimers

- **Probabilistic Assessment**: Results are probabilistic and not definitive proof
- **Research Use**: For research and forensic assistance purposes only
- **Privacy**: No data is stored - all analysis is performed client-side in this demo
- **Limitations**: Detection accuracy may vary with evolving AI generation techniques

## 📱 Responsiveness

- Desktop-first forensic dashboard design
- Tablet-compatible layouts
- Mobile-simplified upload and result views

## 🎭 Micro-Interactions

- Scan-line animation during analysis
- Glow pulse effects on probability meter
- Hover artifact highlights
- Smooth panel transitions

## 📄 License

MIT License - See LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

---

**DeepGuard AI** - Forensic Analysis for the Age of Synthetic Media
