// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // ... path files Anda
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'), // WAJIB ada
  ],
  // Konfigurasi DaisyUI opsional
  daisyui: {
    themes: ["light", "dark", "cupcake"], // Pilih tema yang Anda suka
  },
};