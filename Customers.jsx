@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    -webkit-font-smoothing: antialiased;
  }
  body {
    @apply bg-canvas text-ink-900 font-body antialiased;
  }
  h1, h2, h3, h4 {
    @apply font-display text-ink-950;
  }
  ::selection {
    @apply bg-gold-200 text-ink-950;
  }
  *:focus-visible {
    outline: 2px solid #C8973B;
    outline-offset: 2px;
  }
  /* tabular numerals everywhere quantities/money render */
  .data-num {
    @apply font-mono tabular-nums;
  }
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-ink-200 rounded-full;
  }
  ::-webkit-scrollbar-thumb:hover {
    @apply bg-ink-300;
  }
}

@layer utilities {
  .glass {
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(11, 27, 51, 0.06);
  }
  .glass-dark {
    background: rgba(11, 27, 51, 0.55);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .animate-fade-up {
    animation: fadeUp 0.5s ease-out both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .animate-fade-up { animation: none; }
  }
}
