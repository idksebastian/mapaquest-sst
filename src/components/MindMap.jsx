import { useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { ZONES } from '../lib/gameData'

/*
  Layout: 1100×780 canvas
  - Center node: circle at (550, 390)
  - 6 zone cards arranged in 2 columns × 3 rows on each side
    Left  col: x=60,  cards at y = 80, 310, 540
    Right col: x=740, cards at y = 80, 310, 540
  - Card size: 240×170
  - Bezier curves from center edge to card mid-left or mid-right
*/

const W = 1100, H = 780
const CX = 550, CY = 390
const CR = 72  // center radius

const CARD_W = 220, CARD_H = 160, CARD_RX = 14

// Fixed card positions — 3 left, 3 right
const CARD_POS = [
  { x: 52,  y: 80  },  // residuos    — top-left
  { x: 52,  y: 300 },  // sostenibilidad — mid-left
  { x: 52,  y: 520 },  // sst         — bot-left
  { x: 828, y: 80  },  // energia     — top-right
  { x: 828, y: 300 },  // bienestar   — mid-right
  { x: 828, y: 520 },  // agua        — bot-right
]

// Reorder zones to match left/right layout
const ZONE_ORDER = [0, 4, 3, 1, 5, 2] // residuos, sost, sst | energia, bienestar, agua

function getTextWidth(text, fontSize) {
  return text.length * fontSize * 0.52
}

export default function MindMap({ completedZones, playerName, score }) {
  const svgRef = useRef(null)
  const [busy, setBusy] = useState(false)

  async function download() {
    setBusy(true)
    try {
      const svg  = svgRef.current
      const xml  = new XMLSerializer().serializeToString(svg)
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' })
      const url  = URL.createObjectURL(blob)
      const img  = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width  = W * 2; canvas.height = H * 2
        const ctx = canvas.getContext('2d')
        ctx.scale(2, 2)
        ctx.fillStyle = '#f8faf6'
        ctx.fillRect(0, 0, W, H)
        ctx.drawImage(img, 0, 0, W, H)
        URL.revokeObjectURL(url)
        const a = document.createElement('a')
        a.download = `mapa-mental-sst-${(playerName||'jugador').replace(/\s+/g,'-')}.png`
        a.href = canvas.toDataURL('image/png')
        a.click()
        setBusy(false)
      }
      img.onerror = () => setBusy(false)
      img.src = url
    } catch(e) { console.error(e); setBusy(false) }
  }

  const orderedZones = ZONE_ORDER.map(i => ZONES[i])

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:10, width:'100%' }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        style={{ width:'100%', height:'auto', display:'block', borderRadius:16, border:'1.5px solid #dde8d8' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Background gradient */}
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4f8f2"/>
            <stop offset="100%" stopColor="#eef4f8"/>
          </linearGradient>
          {/* Center gradient */}
          <radialGradient id="cGrad" cx="40%" cy="35%">
            <stop offset="0%" stopColor="#3da066"/>
            <stop offset="100%" stopColor="#1a5272"/>
          </radialGradient>
          {/* Drop shadow */}
          <filter id="cardShadow" x="-8%" y="-8%" width="116%" height="116%">
            <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#00000018"/>
          </filter>
          <filter id="centerShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#2d7a4f33"/>
          </filter>
        </defs>

        {/* Background */}
        <rect width={W} height={H} fill="url(#bgGrad)" rx="16"/>

        {/* Subtle grid dots */}
        {Array.from({length:10}).map((_,row) =>
          Array.from({length:16}).map((_,col) => (
            <circle key={`${row}-${col}`}
              cx={col*74+37} cy={row*78+39} r="1.2"
              fill="#c8d8c0" opacity="0.4"/>
          ))
        )}

        {/* Title */}
        <text x={W/2} y="36" textAnchor="middle"
          fontSize="13" fontWeight="700" fill="#8aaa88"
          letterSpacing="2.5" fontFamily="'Nunito',sans-serif">
          MAPA MENTAL — MEDIO AMBIENTE &amp; SST
          {playerName ? `  ·  ${playerName.toUpperCase()}` : ''}
        </text>

        {/* ── CONNECTOR CURVES ── */}
        {orderedZones.map((z, i) => {
          const cp   = CARD_POS[i]
          const done = completedZones.includes(z.id)
          const isLeft = i < 3

          // Connection points
          const cardConnX = isLeft ? cp.x + CARD_W : cp.x
          const cardConnY = cp.y + CARD_H / 2
          const centerConnX = isLeft ? CX - CR : CX + CR
          const centerConnY = CY

          // Control points for smooth bezier
          const cpX1 = isLeft ? centerConnX - 80 : centerConnX + 80
          const cpX2 = isLeft ? cardConnX  + 80 : cardConnX  - 80

          return (
            <path key={z.id}
              d={`M${centerConnX},${centerConnY} C${cpX1},${centerConnY} ${cpX2},${cardConnY} ${cardConnX},${cardConnY}`}
              stroke={done ? z.color : '#c8d8c0'}
              strokeWidth={done ? 3 : 1.5}
              strokeDasharray={done ? 'none' : '7 5'}
              fill="none"
              opacity={done ? 0.7 : 0.5}
            />
          )
        })}

        {/* ── ZONE CARDS ── */}
        {orderedZones.map((z, i) => {
          const cp   = CARD_POS[i]
          const done = completedZones.includes(z.id)
          const isLeft = i < 3

          // Header height
          const headerH = 38

          return (
            <g key={z.id} filter={done ? 'url(#cardShadow)' : 'none'}>
              {/* Card body */}
              <rect x={cp.x} y={cp.y} width={CARD_W} height={CARD_H} rx={CARD_RX}
                fill={done ? '#ffffff' : '#eef2ee'}
                stroke={done ? z.color : '#c8d8c0'}
                strokeWidth={done ? 2 : 1}
                opacity={done ? 1 : 0.7}
              />

              {/* Header bar */}
              <rect x={cp.x} y={cp.y} width={CARD_W} height={headerH}
                rx={CARD_RX} fill={done ? z.color : '#c8d8c0'}/>
              {/* Fix bottom corners of header */}
              <rect x={cp.x} y={cp.y + headerH - CARD_RX} width={CARD_W} height={CARD_RX}
                fill={done ? z.color : '#c8d8c0'}/>

              {/* Header label */}
              <text x={cp.x + CARD_W/2} y={cp.y + headerH/2 + 1}
                textAnchor="middle" dominantBaseline="middle"
                fontSize="12.5" fontWeight="800" fill="white"
                fontFamily="'Nunito',sans-serif">
                {z.label}
              </text>

              {/* Pieces list */}
              {done ? z.pieces.map((piece, pi) => {
                const py = cp.y + headerH + 14 + pi * 24
                const pw = Math.min(getTextWidth(piece, 11) + 20, CARD_W - 24)
                const px = cp.x + 12
                return (
                  <g key={piece}>
                    {/* Pill background */}
                    <rect x={px} y={py - 9} width={pw} height={18} rx="9"
                      fill={z.colorLight || '#e8f5e9'}
                      stroke={z.color} strokeWidth="0.8" opacity="0.85"/>
                    {/* Dot accent */}
                    <circle cx={px + 9} cy={py} r="3"
                      fill={z.color} opacity="0.7"/>
                    {/* Text */}
                    <text x={px + 18} y={py}
                      dominantBaseline="middle"
                      fontSize="10.5" fontWeight="700" fill={z.color}
                      fontFamily="'Nunito',sans-serif">
                      {piece}
                    </text>
                  </g>
                )
              }) : (
                <text x={cp.x + CARD_W/2} y={cp.y + CARD_H/2 + 14}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize="22" fill="#c8d8c0" fontFamily="sans-serif">
                  ?
                </text>
              )}

              {/* Connector dot on card edge */}
              {done && (
                <circle
                  cx={isLeft ? cp.x + CARD_W : cp.x}
                  cy={cp.y + CARD_H/2}
                  r="5" fill={z.color} opacity="0.8"/>
              )}
            </g>
          )
        })}

        {/* ── CENTER NODE ── */}
        {/* Outer pulse rings */}
        <circle cx={CX} cy={CY} r={CR + 18} fill="none"
          stroke="#2d7a4f" strokeWidth="1" opacity="0.15"/>
        <circle cx={CX} cy={CY} r={CR + 9} fill="none"
          stroke="#2d7a4f" strokeWidth="1.5" opacity="0.22"/>

        {/* Main circle */}
        <circle cx={CX} cy={CY} r={CR}
          fill="url(#cGrad)" filter="url(#centerShadow)"/>

        {/* Center text */}
        <text x={CX} y={CY - 18} textAnchor="middle" dominantBaseline="middle"
          fontSize="17" fontWeight="900" fill="white"
          fontFamily="'Nunito',sans-serif">Medio</text>
        <text x={CX} y={CY + 2} textAnchor="middle" dominantBaseline="middle"
          fontSize="17" fontWeight="900" fill="white"
          fontFamily="'Nunito',sans-serif">Ambiente</text>
        <text x={CX} y={CY + 24} textAnchor="middle" dominantBaseline="middle"
          fontSize="12" fontWeight="600" fill="rgba(255,255,255,.8)"
          fontFamily="'Nunito',sans-serif">&amp; SST</text>

        {/* Center connector dots */}
        <circle cx={CX - CR} cy={CY} r="5" fill="#3da066" opacity="0.6"/>
        <circle cx={CX + CR} cy={CY} r="5" fill="#3da066" opacity="0.6"/>

        {/* ── SCORE + COUNTER ── */}
        {score > 0 && (
          <g>
            <rect x={W - 118} y={H - 46} width={104} height={28} rx="14"
              fill="#2d7a4f" filter="url(#cardShadow)"/>
            <text x={W - 66} y={H - 32}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="13" fontWeight="900" fill="white"
              fontFamily="'Nunito',sans-serif">
              {score} pts
            </text>
          </g>
        )}

        <text x="18" y={H - 20}
          fontSize="11" fill="#a0b8a0" fontWeight="600"
          fontFamily="'Nunito',sans-serif">
          {completedZones.length}/{ZONES.length} zonas completadas
        </text>
      </svg>

      {/* Download button */}
      <button onClick={download} disabled={busy} style={{
        display:'flex', alignItems:'center', justifyContent:'center', gap:8,
        width:'100%', padding:'12px',
        background: busy ? '#e8ede8' : '#fff',
        border:'2px solid #2d7a4f', borderRadius:10,
        color:'#2d7a4f', fontFamily:'inherit',
        fontSize:'.88rem', fontWeight:800,
        cursor: busy ? 'wait' : 'pointer',
        transition:'all .15s',
      }}>
        <Download size={16}/>
        {busy ? 'Generando imagen…' : 'Descargar mapa mental (.png)'}
      </button>
    </div>
  )
}