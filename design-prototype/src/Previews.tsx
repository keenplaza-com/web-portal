import { useState } from 'react'
import { Box, MenuItem, TextField, Typography } from '@mui/material'
import { C, SHADOW } from './tokens'
import { Display, Eyebrow, Lead, Scaled, Wrap } from './ui'
import { PAGES } from './Shell'

// Responsive previews: the same prototype loaded in three iframes at real device widths, so every
// breakpoint, pinned scene and reduced-motion rule runs exactly as it would on that device.
const DEVICES = [
  { name: 'Desktop', w: 1440, h: 900, note: '1440 × 900 · pinned and horizontal scenes on' },
  { name: 'Tablet', w: 834, h: 1112, note: '834 × 1112 · two-column grids, scenes unpinned' },
  { name: 'Mobile', w: 390, h: 844, note: '390 × 844 · single column, drawer navigation' }
]

export function Previews() {
  const [path, setPath] = useState('/')
  const base = typeof window !== 'undefined' ? window.location.href.split('#')[0] : ''
  const src = `${base}#${path}`
  const pages = PAGES.filter((p) => p.to !== '/previews')
  return (
    <Box sx={{ pt: { xs: 15, md: 20 }, pb: 10 }}>
      <Wrap>
        <Eyebrow>Responsive previews</Eyebrow>
        <Display component="h1" size="lg">One design, three screens.</Display>
        <Lead sx={{ mt: 3 }}>Pick any page. Each frame is a live copy at a real device width: scroll inside it to see the animations.</Lead>
        <TextField select label="Page" value={path} onChange={(e) => setPath(e.target.value)} sx={{ mt: 4, minWidth: 280, bgcolor: '#fff', borderRadius: 2 }}>
          {pages.map((p) => <MenuItem key={p.to} value={p.to}>{p.label}</MenuItem>)}
        </TextField>
        <Box sx={{ mt: 6, display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.7fr 0.8fr 0.5fr' }, gap: 4, alignItems: 'start' }}>
          {DEVICES.map((d) => (
            <Box key={d.name} sx={{ minWidth: 0 }}>
              <Box sx={{ border: `10px solid ${C.charcoal}`, borderRadius: d.name === 'Desktop' ? '18px' : '34px', overflow: 'hidden', boxShadow: SHADOW.frame, bgcolor: '#fff' }}>
                <Scaled w={d.w} h={d.h}><iframe key={src + d.name} title={`${d.name} preview of ${path}`} src={src} width={d.w} height={d.h} style={{ border: 0, display: 'block' }} /></Scaled>
              </Box>
              <Typography sx={{ mt: 2, fontWeight: 600 }}>{d.name}</Typography>
              <Typography sx={{ color: C.muted, fontSize: 13 }}>{d.note}</Typography>
            </Box>
          ))}
        </Box>
      </Wrap>
    </Box>
  )
}
