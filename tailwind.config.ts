import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4F0E6', card: '#FCFAF4', ink: '#262420', muted: '#6A6459', line: '#E6E0D1',
        sage: '#8FB49B', sageink: '#2B4635', sagewash: '#E7F0E9',
        peach: '#EFAE92', peachink: '#78391F', peachwash: '#FBE7DB',
        sky: '#A3C2DF', skyink: '#2A4860', skywash: '#E6EEF6',
        butter: '#EBCE86', butterink: '#6B4E12',
        // Monochrome + single accent (redesign)
        paper: '#FBFAF7', panel: '#FFFFFF', coal: '#17181B', sub: '#64656B',
        hair: '#E5E3DC', faint: '#F2F0E9',
        accent: '#1E40AF', accentink: '#16308F', accentwash: '#EEF1FB',
      },
      fontFamily: {
        disp: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
