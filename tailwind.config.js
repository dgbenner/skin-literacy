/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader"', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        paper: '#f7f5f1',
        ink: '#1c1a17',
        // evidence-level accents
        clinical: '#0f766e', // teal — guideline / study
        research: '#4f46e5', // indigo — studies, not in guidelines
        anecdotal: '#b45309', // amber — community report
        observed: '#9d174d', // rose/clay — first-person care record
        opinion: '#475569', // slate — Dan's argument
      },
    },
  },
  plugins: [],
}
