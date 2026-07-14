import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

// Absolute content globs — relative globs resolve against cwd (not this
// file) under the preview harness, which would purge every utility.
const here = dirname(fileURLToPath(import.meta.url))

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    resolve(here, 'index.html'),
    resolve(here, 'src/**/*.{js,ts,jsx,tsx}'),
  ],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
