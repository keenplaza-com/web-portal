import { createTheme } from '@mui/material/styles'
import { C, FONT, RADIUS } from './tokens'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: C.teal, dark: C.tealDeep, contrastText: '#fff' },
    secondary: { main: C.sand, contrastText: C.charcoal },
    background: { default: C.bg, paper: C.card },
    text: { primary: C.charcoal, secondary: C.muted },
    divider: C.line
  },
  shape: { borderRadius: RADIUS.md },
  typography: {
    fontFamily: FONT.body,
    h1: { fontFamily: FONT.display, fontWeight: 650, fontStretch: '88%', letterSpacing: '-0.01em', lineHeight: 1.02 },
    h2: { fontFamily: FONT.display, fontWeight: 650, fontStretch: '88%', letterSpacing: '-0.01em', lineHeight: 1.08 },
    h3: { fontFamily: FONT.display, fontWeight: 650, fontStretch: '88%', letterSpacing: '-0.01em', lineHeight: 1.15 },
    h4: { fontFamily: FONT.display, fontWeight: 650, fontStretch: '88%', letterSpacing: '-0.01em' },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: C.bg, color: C.charcoal, overflowX: 'hidden' },
        'a:focus-visible, button:focus-visible, [role="tab"]:focus-visible, input:focus-visible': {
          outline: `3px solid ${C.sand}`,
          outlineOffset: 3,
          borderRadius: 8
        },
        '@media (prefers-reduced-motion: reduce)': { '*': { scrollBehavior: 'auto !important' } }
      }
    },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: RADIUS.pill } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } }
  }
})
