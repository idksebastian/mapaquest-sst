import { Trophy, ArrowLeft, ChevronRight } from 'lucide-react'
import { AVATAR_SHAPES, AVATAR_COLORS } from '../lib/gameData'

const MEDALS = ['🥇', '🥈', '🥉']

function PlayerAvatar({ avatarStr, size = 32 }) {
  // avatar is stored as index string "0"-"7"
  const idx = parseInt(avatarStr)
  const validIdx = !isNaN(idx) && idx >= 0 && idx < AVATAR_SHAPES.length ? idx : 0
  const color = AVATAR_COLORS[validIdx]
  const shape = AVATAR_SHAPES[validIdx]
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color, overflow: 'hidden', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', boxShadow: `0 2px 8px ${color}55`,
    }} dangerouslySetInnerHTML={{ __html: shape }} />
  )
}

export default function Leaderboard({ board, loading, onBack, onPlay }) {
  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={s.headerIcon}><Trophy size={18} color="#fff" /></div>
          <div>
            <div style={s.title}>Tabla de Posiciones</div>
            <div style={s.sub}>
              {loading ? 'Actualizando…' : `${board.length} jugador${board.length !== 1 ? 'es' : ''}`}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          {onPlay && (
            <button style={s.btnGreen} onClick={onPlay}>
              Jugar <ChevronRight size={14} />
            </button>
          )}
          {onBack && (
            <button style={s.btnMuted} onClick={onBack}>
              <ArrowLeft size={14} /> Volver
            </button>
          )}
        </div>
      </div>

      <div style={s.list}>
        {board.length === 0 && (
          <div style={s.empty}>
            <Trophy size={32} color="#dde8d8" />
            <div>¡Sé el primero en completar el mapa!</div>
          </div>
        )}
        {board.map((e, i) => (
          <div key={i} style={{
            ...s.row,
            background: i === 0 ? '#fffdf0' : i === 1 ? '#f9f9f9' : i === 2 ? '#fdf5ee' : '#fff',
            borderColor: i === 0 ? '#f5c842' : i === 1 ? '#b0b0b0' : i === 2 ? '#cd7f32' : '#eee',
          }}>
            <div style={s.rank}>{MEDALS[i] || `#${i + 1}`}</div>
            <PlayerAvatar avatarStr={e.avatar} size={30} />
            <div style={s.nameCol}>
              <div style={s.name}>{e.player_name}</div>
              <div style={s.detail}>
                {e.zones_count ?? 0} zonas
                {e.accuracy != null ? ` · ${e.accuracy}%` : ''}
                {e.time_secs ? ` · ${Math.floor(e.time_secs / 60)}:${String(e.time_secs % 60).padStart(2, '0')}` : ''}
              </div>
            </div>
            <div style={s.pts}>{e.score}<span style={{ fontSize: '.65rem', fontWeight: 600, opacity: .7 }}> pts</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

const s = {
  wrap: {
    display: 'flex', flexDirection: 'column',
    height: '100%', minHeight: '100vh',
    background: '#f2f5f0', fontFamily: "'Nunito', sans-serif",
  },
  header: {
    padding: '16px 18px',
    background: '#fff',
    borderBottom: '1px solid #e8e8e8',
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', gap: 12,
    flexWrap: 'wrap',
  },
  headerIcon: {
    width: 38, height: 38, borderRadius: '50%',
    background: 'linear-gradient(135deg, #2d7a4f, #1a5f8a)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  title: { fontSize: '1.1rem', fontWeight: 900, letterSpacing: '-.3px' },
  sub:   { fontSize: '.72rem', color: '#7a9080', marginTop: 1 },
  list: {
    flex: 1, overflowY: 'auto', padding: '10px 10px',
    display: 'flex', flexDirection: 'column', gap: 6,
    maxWidth: 560, width: '100%', margin: '0 auto', minWidth: 0,
  },
  empty: {
    textAlign: 'center', padding: '48px 0', color: '#aaa',
    fontSize: '.88rem', display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: 10,
  },
  row: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '10px 10px', borderRadius: 12,
    border: '1.5px solid #eee',
    overflow: 'hidden', minWidth: 0,
  },
  rank:    { fontSize: '.9rem', fontWeight: 900, width: 24, textAlign: 'center', flexShrink: 0 },
  nameCol: { flex: 1, minWidth: 0, overflow: 'hidden' },
  name:    { fontSize: '.82rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  detail:  { fontSize: '.6rem', color: '#7a9080', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  pts:     { fontSize: '.85rem', fontWeight: 900, color: '#2d7a4f', whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 4 },
  btnGreen: {
    background: '#2d7a4f', color: '#fff', border: 'none',
    borderRadius: 99, padding: '8px 16px', fontSize: '.8rem',
    fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit',
    display: 'flex', alignItems: 'center', gap: 4,
  },
  btnMuted: {
    background: '#fff', color: '#7a9080',
    border: '1.5px solid #dde8d8', borderRadius: 99,
    padding: '8px 14px', fontSize: '.78rem',
    fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
    display: 'flex', alignItems: 'center', gap: 4,
  },
}