@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
}

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-paper text-ink antialiased;
}

.tabular {
  font-variant-numeric: tabular-nums;
}
