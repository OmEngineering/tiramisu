/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        offwhite: '#FAF9F7', // soft off-white background
        cream: '#F7F4EF', // subtle cream surfaces
        espresso: '#2A1F1C', // primary text
        charcoal: '#5C4F4A', // secondary text
        gold: '#B89B6E', // accent (lines, icons, large accents)
        // Slightly deeper tone of the accent, used ONLY for small text on white
        // so labels stay readable (accessibility contrast).
        'gold-deep': '#8A6F43',
        line: '#EDE9E4', // borders & dividers
      },
      fontFamily: {
        // Self-hosted variable fonts (@fontsource-variable) — no render-blocking requests
        serif: ['"Cormorant Garamond Variable"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
