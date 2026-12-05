
@import "tailwindcss";

@theme inline {
  --color-onyx: #111111;
  --color-ivory: #f5f1e8;
  --color-champagne: #b89b72;
  --font-display: var(--font-cormorant);
  --font-sans: var(--font-manrope);
}

:root {
  --background: #f5f1e8;
  --foreground: #111111;
}

* {
  box-sizing: border-box;
}

html {
  scrollbar-width: thin;
  scrollbar-color: #b89b72 #f5f1e8;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-manrope), sans-serif;
}

h1,
h2,
h3 {
  font-family: var(--font-cormorant), serif;
  font-weight: 400;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

button {
  cursor: pointer;
}

::selection {
  background: #b89b72;
  color: #ffffff;
}

html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
