# APEX F1 Landing Page

A high-performance, production-ready React application showcasing Formula 1 racing with immersive WebGL animations.

## Features

- **Three.js Animations**: Wind tunnel particle effects in the hero section
- **GSAP Animations**: Staggered text reveals and scroll-triggered animations
- **Framer Motion**: Smooth transitions throughout
- **TypeScript**: Full type safety with strict mode
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Accessibility**: ARIA attributes, skip links, semantic HTML

## Tech Stack

- React 19 + TypeScript
- Vite 7 (Build tool)
- TailwindCSS 4 (Styling)
- Three.js (WebGL animations)
- GSAP (Animations)
- Framer Motion (React animations)
- Lucide React (Icons)
- Vitest (Testing)
- Playwright (E2E Testing)

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run test` | Run unit tests |
| `npm run test:coverage` | Run tests with coverage |
| `npm run test:e2e` | Run E2E tests |
| `npm run typecheck` | Run TypeScript check |

## Project Structure

```
src/
├── components/     # React components
├── hooks/         # Custom React hooks
├── test/          # Test utilities and mocks
├── App.tsx        # Main application component
└── main.tsx       # Application entry point
```

## Code Quality

This project uses:

- **ESLint** with React hooks and TypeScript plugins
- **Prettier** for code formatting
- **TypeScript** with strict mode enabled
- **Vitest** for unit testing
- **Playwright** for E2E testing

## Performance Considerations

- All components are lazy-loaded
- Three.js is loaded separately from main bundle
- Images are preloaded where appropriate
- Build is optimized with code splitting and minification

## Accessibility

- Skip navigation link
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Proper heading hierarchy

## SEO

- Proper meta tags
- Open Graph tags
- Twitter Card tags
- JSON-LD structured data
- Semantic headings

## Deployment

This project is configured for deployment to Vercel, Netlify, or similar platforms.

### Environment Variables

Create a `.env` file for local development:

```env
VITE_APP_TITLE=APEX F1
VITE_APP_DESCRIPTION=Experience the pinnacle of motorsport technology
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC