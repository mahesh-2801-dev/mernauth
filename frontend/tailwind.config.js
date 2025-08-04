/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'default': "url('/src/assets/bg_img.png')", // 👈 add this line
      },
    },
  },
  plugins: [],
}

