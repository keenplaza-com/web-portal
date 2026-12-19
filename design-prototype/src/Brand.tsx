import { Box } from '@mui/material'

/** Official KeenPlaza wordmark (plaza/brand/README.md). Never restyle. */
export const Wordmark = ({ size = 24 }: { size?: number }) => (
  <Box component="span" sx={{ fontFamily: "'Bricolage Grotesque Variable', system-ui, sans-serif", fontSize: size, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1, color: 'currentColor' }}>
    keen<Box component="b" sx={{ fontWeight: 500, color: 'color-mix(in oklab, currentColor 30%, #5B3DF5)' }}>plaza</Box>
  </Box>
)
