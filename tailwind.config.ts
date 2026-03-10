import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    './src/**/*.css'
  ],
  theme: {
    extend: {
        colors: {
        },
    },
  },
  plugins: [],
}

export default config
