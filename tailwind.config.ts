import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          800: '#6b4423',
        },
      },
      fontFamily: {
        script: ['Great Vibes', 'cursive'],
      },
    },
  },
  plugins: [],
}
export default config
