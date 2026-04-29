/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-cream': '#FEF9F8',      /* Un fond blanc un peu chaud/rosé */
        'text-main': '#4A4040',     /* Un gris très foncé et doux pour le texte */
        'primary-rose': '#F28482',  /* Un beau rose pastel/saumon */
        'accent-peach': '#FFB5A7',  /* Un pêche clair pour les accents */
      }
    },
  },
  plugins: [],
}