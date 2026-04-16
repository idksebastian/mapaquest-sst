import { useState } from 'react'
import {
  Globe, Trophy, RotateCcw, ArrowLeft, CheckCircle2
} from 'lucide-react'
import { useGame } from './hooks/useGame'
import { ZONES, AVATAR_COLORS, AVATAR_SHAPES } from './lib/gameData'
import { Icon, Avatar } from './components/ZoneIcon'
import MinigameEngine from './components/MinigameEngine'
import Joystick from './components/Joystick'
import Leaderboard from './components/Leaderboard'

// ── AVATAR SELECTOR ───────────────────────────────────────────
function AvatarPicker({ selected, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      {AVATAR_SHAPES.map((shape, i) => (
        <button key={i} onClick={() => onChange(i)} style={{
          width: 48, height: 48, borderRadius: '50%',
          background: selected === i ? AVATAR_COLORS[i] : '#e8ede8',
          border: selected === i ? `3px solid ${AVATAR_COLORS[i]}` : '3px solid transparent',
          cursor: 'pointer', padding: 0, overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: selected === i ? 'scale(1.15)' : 'scale(1)',
          transition: 'all .15s', boxShadow: selected === i ? `0 4px 12px ${AVATAR_COLORS[i]}55` : 'none',
        }}>
          <div style={{ color: selected === i ? '#fff' : AVATAR_COLORS[i], width: 36, height: 36 }}
            dangerouslySetInnerHTML={{ __html: shape }} />
        </button>
      ))}
    </div>
  )
}

// ── ZONE CARD on map ─────────────────────────────────────────
function ZoneCard({ zone, done, isActive }) {
  return (
    <div style={{
      position: 'absolute',
      left: `${zone.x}%`, top: `${zone.y}%`,
      width: `${zone.w}%`, height: `${zone.h}%`,
      borderRadius: 14,
      background: done
        ? `linear-gradient(135deg, ${zone.colorLight}, ${zone.colorMid || zone.colorLight})`
        : isActive ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.6)',
      border: `2px solid ${done ? zone.color : isActive ? zone.color : 'rgba(255,255,255,.7)'}`,
      boxShadow: done
        ? `0 4px 16px ${zone.color}33, inset 0 1px 0 rgba(255,255,255,.5)`
        : isActive ? `0 0 0 3px ${zone.color}44` : '0 2px 8px rgba(0,0,0,.06)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 2, padding: '4px 3px',
      transition: 'all .35s',
      pointerEvents: 'none',
      overflow: 'hidden',
    }}>
      {/* Top accent bar */}
      {done && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: zone.color, borderRadius: '14px 14px 0 0',
        }} />
      )}

      {/* Icon */}
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        background: done ? zone.color : isActive ? `${zone.color}22` : '#f0f0f0',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        transition: 'all .3s',
        boxShadow: done ? `0 2px 8px ${zone.color}44` : 'none',
      }}>
        <Icon name={zone.iconName} size={13}
          color={done ? '#fff' : isActive ? zone.color : '#aaa'} />
      </div>

      {/* Label */}
      <span style={{
        fontSize: 'clamp(5.5px, 1.7vw, 8.5px)',
        fontWeight: 800, textAlign: 'center',
        color: done ? zone.color : isActive ? zone.color : '#666',
        lineHeight: 1.2, maxWidth: '92%',
      }}>
        {zone.label}
      </span>

      {/* Status */}
      {done && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 2,
          background: zone.color, borderRadius: 99,
          padding: '1px 6px',
        }}>
          <CheckCircle2 size={7} color="#fff" />
          <span style={{ fontSize: 'clamp(4px,1.3vw,7px)', color: '#fff', fontWeight: 800 }}>
            Listo
          </span>
        </div>
      )}

      {isActive && !done && (
        <span style={{
          fontSize: 'clamp(4px,1.3vw,7px)', color: zone.color,
          fontWeight: 800, animation: 'blink 1s infinite',
        }}>
          ¡Entra!
        </span>
      )}
    </div>
  )
}

// ── MAIN APP ──────────────────────────────────────────────────
export default function App() {
  const G = useGame()
  const [nameInput, setNameInput] = useState('')
  const [avaIdx, setAvaIdx]       = useState(0)
  const [showLb, setShowLb]       = useState(false)

  const avatarColor = AVATAR_COLORS[G.avatarIdx]
  const avatarShape = AVATAR_SHAPES[G.avatarIdx]

  // ── SPLASH ────────────────────────────────────────────────
  if (G.screen === 'splash') return (
    <div style={S.page}>
      <div style={S.splash}>
        <div style={S.splashIcon}><Globe size={36} color="#fff" /></div>
        <h1 style={S.splashTitle}>MapaQuest<br /><span style={{ color: '#2d7a4f' }}>SST</span></h1>
        <p style={S.splashDesc}>
          Explora el mapa, entra a las zonas y resuelve minijuegos para
          construir el mapa mental de Medio Ambiente &amp; SST
        </p>

        <div style={{ width: '100%', maxWidth: 340 }}>
          <div style={S.fieldLabel}>Elige tu personaje</div>
          <AvatarPicker selected={avaIdx} onChange={setAvaIdx} />
        </div>

        <div style={{ width: '100%', maxWidth: 340 }}>
          <div style={S.fieldLabel}>Tu nombre</div>
          <input style={S.input} placeholder="Escribe tu nombre…"
            value={nameInput} onChange={e => setNameInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && nameInput.trim() && G.startGame(nameInput.trim(), avaIdx)}
            maxLength={24} />
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button style={S.btnOutline} onClick={() => { G.fetchLeaderboard(); setShowLb(true) }}>
            <Trophy size={14} /> Tabla
          </button>
          <button style={S.btnPrimary}
            onClick={() => nameInput.trim() && G.startGame(nameInput.trim(), avaIdx)}>
            ¡Explorar! →
          </button>
        </div>

        {showLb && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: '#f2f5f0' }}>
            <Leaderboard board={G.leaderboard} loading={false}
              onBack={() => setShowLb(false)} />
          </div>
        )}
      </div>
    </div>
  )

  // ── LEADERBOARD ───────────────────────────────────────────
  if (G.screen === 'leaderboard') return (
    <div style={S.page}>
      <Leaderboard board={G.leaderboard} loading={false}
        onBack={() => G.setScreen('splash')}
        onPlay={() => G.startGame(G.playerName, G.avatarIdx)} />
    </div>
  )

  // ── COMPLETE ──────────────────────────────────────────────
  if (G.screen === 'complete') {
    const acc  = G.totalQ > 0 ? Math.round(G.correctQ / G.totalQ * 100) : 100
    const secs = G.startTime ? Math.round((Date.now() - G.startTime) / 1000) : 0
    const mins = Math.floor(secs / 60), sec = secs % 60
    return (
      <div style={{
        minHeight: '100vh', background: '#f2f5f0',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '0 0 32px', fontFamily: "'Nunito', sans-serif",
        overflowY: 'auto',
      }}>
        {/* Hero banner */}
        <div style={{
          width: '100%',
          background: 'linear-gradient(135deg, #2d7a4f, #1a5f8a)',
          padding: '28px 20px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
        }}>
          <CheckCircle2 size={44} color="#fff" />
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.4rem,4vw,2rem)', fontWeight: 900, textAlign: 'center', margin: 0 }}>
            ¡Mapa Completo!
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,.92)' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: avatarColor, overflow: 'hidden',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid rgba(255,255,255,.4)',
            }} dangerouslySetInnerHTML={{ __html: avatarShape }} />
            <span style={{ fontSize: '1rem', fontWeight: 800 }}>{G.playerName}</span>
          </div>
          {/* Stats */}
          <div style={{ display: 'flex', gap: 10, width: '100%', maxWidth: 400 }}>
            {[
              { val: G.score,                              key: 'Puntos' },
              { val: acc + '%',                            key: 'Precisión' },
              { val: `${mins}:${String(sec).padStart(2,'0')}`, key: 'Tiempo' },
            ].map(c => (
              <div key={c.key} style={{
                flex: 1, background: 'rgba(255,255,255,.18)',
                borderRadius: 12, padding: '10px 6px', textAlign: 'center',
              }}>
                <div style={{ fontSize: 'clamp(1rem,3vw,1.4rem)', fontWeight: 900, color: '#fff' }}>{c.val}</div>
                <div style={{ fontSize: '.62rem', color: 'rgba(255,255,255,.75)', fontWeight: 600 }}>{c.key}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{
          width: '100%', maxWidth: 540,
          padding: '20px 16px 0',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          {/* Mapa mental institucional */}
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <img
              src="/mapa-mental.jpeg"
              alt="Mapa Mental Integrado SST-MA"
              style={{
                width: '100%', borderRadius: 14,
                border: '1.5px solid #dde8d8',
                boxShadow: '0 4px 20px rgba(0,0,0,.08)',
                display: 'block',
              }}
            />
            <a
              href="/mapa-mental.jpeg"
              download="mapa-mental-sst-ma.jpg"
              style={{
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                width:'100%', padding:'12px',
                background:'#fff', border:'2px solid #2d7a4f', borderRadius:10,
                color:'#2d7a4f', fontFamily:'inherit',
                fontSize:'.88rem', fontWeight:800,
                textDecoration:'none',
              }}
            >
              ⬇ Descargar mapa mental (.jpg)
            </a>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button style={S.btnPrimary} onClick={() => G.startGame(G.playerName, G.avatarIdx)}>
              Jugar de nuevo
            </button>
            <button style={S.btnOutline} onClick={() => { G.fetchLeaderboard(); G.setScreen('leaderboard') }}>
              <Trophy size={14} /> Ver tabla de posiciones
            </button>
            <button style={S.btnMuted} onClick={() => G.setScreen('splash')}>
              Inicio
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── GAME ─────────────────────────────────────────────────
  return (
    <div style={S.page}>
      {/* HUD */}
      <div style={S.hud}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: avatarColor, overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', flexShrink: 0,
            boxShadow: `0 2px 8px ${avatarColor}66`,
          }} dangerouslySetInnerHTML={{ __html: avatarShape }} />
          <div>
            <div style={{ fontSize: '.75rem', fontWeight: 800, color: '#fff' }}>{G.playerName}</div>
            <div style={{ fontSize: '.6rem', color: 'rgba(255,255,255,.55)' }}>
              {G.completedZones.length}/{ZONES.length} zonas completadas
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={S.scoreBadge}>{G.score} pts</div>
          <button style={S.lbBtn} onClick={() => { G.fetchLeaderboard(); G.setScreen('leaderboard') }}>
            <Trophy size={14} color="rgba(255,255,255,.8)" />
          </button>
        </div>
      </div>

      {/* Progress */}
      <div style={S.progRow}>
        {ZONES.map(z => (
          <div key={z.id} title={z.label} style={{
            flex: 1, height: 4, borderRadius: 99,
            background: G.completedZones.includes(z.id) ? z.color
              : G.activeZone?.id === z.id ? `${z.color}88` : 'rgba(255,255,255,.15)',
            transition: 'background .4s',
          }} />
        ))}
      </div>

      {/* MAP */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#c8dbb8' }}>
        {/* Terrain SVG */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Base ground */}
          <rect width="100" height="100" fill="#c8dbb8" />
          {/* Path network */}
          <path d="M 32 18 Q 50 50 32 71" stroke="#b8cc9a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 68 16 Q 50 50 68 44" stroke="#b8cc9a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 68 44 Q 75 55 68 68" stroke="#b8cc9a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 32 18 Q 50 12 68 16" stroke="#b8cc9a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 32 71 Q 50 88 68 68" stroke="#b8cc9a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 32 45 Q 50 50 68 44" stroke="#b8cc9a" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Decorative elements */}
          {[[5,5],[92,5],[5,92],[92,90],[50,2],[50,97],[2,48],[97,48]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="2.5" fill="#a8c898" opacity=".6" />
          ))}
          {[[12,30],[85,28],[10,70],[87,70],[48,8],[48,91]].map(([x,y],i)=>(
            <polygon key={i} points={`${x},${y-4} ${x-3},${y+2} ${x+3},${y+2}`}
              fill="#7aaa6a" opacity=".5" />
          ))}
        </svg>

        {/* Zone cards */}
        {ZONES.map(z => (
          <ZoneCard key={z.id} zone={z}
            done={G.completedZones.includes(z.id)}
            isActive={G.activeZone?.id === z.id} />
        ))}

        {/* Other players */}
        {G.otherPlayers.map(p => {
          const pAvaIdx = AVATAR_SHAPES.findIndex((_, i) => AVATAR_COLORS[i] === p.avatar) ?? 0
          return (
            <div key={p.id} style={{
              position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
              transform: 'translate(-50%,-50%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              pointerEvents: 'none', zIndex: 8, gap: 2,
            }}>
              <div style={{
                background: 'rgba(0,0,0,.6)', color: '#fff',
                fontSize: 8, fontWeight: 700, borderRadius: 4,
                padding: '1px 5px', whiteSpace: 'nowrap',
              }}>{p.name}</div>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: '#888', overflow: 'hidden',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                boxShadow: '0 2px 8px rgba(0,0,0,.3)',
              }} dangerouslySetInnerHTML={{ __html: AVATAR_SHAPES[0] }} />
            </div>
          )
        })}

        {/* My player */}
        <div style={{
          position: 'absolute',
          left: `${G.pos.x}%`, top: `${G.pos.y}%`,
          transform: 'translate(-50%,-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          zIndex: 10, pointerEvents: 'none', gap: 2,
        }}>
          <div style={{
            background: avatarColor, color: '#fff',
            fontSize: 8, fontWeight: 700, borderRadius: 4,
            padding: '1px 6px', whiteSpace: 'nowrap',
            boxShadow: `0 2px 8px ${avatarColor}88`,
          }}>Tú</div>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: avatarColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', overflow: 'hidden',
            boxShadow: `0 3px 12px ${avatarColor}66`,
            border: '2px solid rgba(255,255,255,.5)',
          }} dangerouslySetInnerHTML={{ __html: avatarShape }} />
        </div>

        {/* Zone prompt */}
        {G.activeZone && !G.completedZones.includes(G.activeZone.id) && (
          <div style={{
            position: 'absolute', bottom: 10, left: '50%',
            transform: 'translateX(-50%)',
            background: '#fff', borderRadius: 14,
            padding: '10px 16px',
            boxShadow: '0 4px 20px rgba(0,0,0,.2)',
            zIndex: 20, display: 'flex', alignItems: 'center', gap: 10,
            pointerEvents: 'all', border: `2px solid ${G.activeZone.color}`,
            animation: 'slideUp .3s ease',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: G.activeZone.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Icon name={G.activeZone.iconName} size={16} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: '.78rem', fontWeight: 800 }}>{G.activeZone.label}</div>
              <div style={{ fontSize: '.62rem', color: '#7a9080' }}>Zona disponible</div>
            </div>
            <button onClick={() => G.setActiveZone(G.activeZone)} style={{
              background: G.activeZone.color, color: '#fff', border: 'none',
              borderRadius: 99, padding: '7px 14px', fontSize: '.75rem',
              fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit',
              whiteSpace: 'nowrap',
            }}>
              Entrar →
            </button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={S.controls}>
        <Joystick onChange={G.setJoystickDir} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', maxWidth: 140, justifyContent: 'flex-end' }}>
            {ZONES.map(z => (
              <div key={z.id} title={z.label} style={{
                width: 20, height: 20, borderRadius: '50%',
                background: G.completedZones.includes(z.id) ? z.color : 'rgba(255,255,255,.2)',
                border: `1.5px solid ${G.completedZones.includes(z.id) ? z.color : 'rgba(255,255,255,.3)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all .3s',
              }}>
                <Icon name={z.iconName} size={10}
                  color={G.completedZones.includes(z.id) ? '#fff' : 'rgba(255,255,255,.4)'} />
              </div>
            ))}
          </div>
          <div style={{ fontSize: '.6rem', color: 'rgba(255,255,255,.5)', fontWeight: 600 }}>
            Usa el joystick para moverte
          </div>
        </div>
      </div>

      {/* Minigame panel */}
      {G.activeZone && !G.completedZones.includes(G.activeZone.id) && (
        <MinigameEngine
          zone={G.activeZone}
          onComplete={(zoneId, passed, pts, correct, total) =>
            G.onMinigameComplete(zoneId, passed, pts, correct, total)}
          onClose={() => G.setActiveZone(null)}
        />
      )}

      {/* Notification */}
      {G.notification && (
        <div style={{
          position: 'fixed', bottom: 90, left: '50%',
          transform: 'translateX(-50%)',
          background: G.notification.type === 'success' ? '#2d7a4f'
            : G.notification.type === 'error' ? '#c0392b' : '#1c2b1e',
          color: '#fff', padding: '9px 18px', borderRadius: 99,
          fontSize: '.78rem', fontWeight: 700,
          boxShadow: '0 4px 16px rgba(0,0,0,.2)',
          zIndex: 50, pointerEvents: 'none', whiteSpace: 'nowrap',
          animation: 'slideUp .3s ease',
        }}>
          {G.notification.msg}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { font-family: 'Nunito', sans-serif; box-sizing: border-box; }
        body { margin: 0; overflow: hidden; background: #1c2b1e; }
        @keyframes slideUp { from { opacity:0; transform: translate(-50%,16px) } to { opacity:1; transform: translateX(-50%) } }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes slideUp2 { from{transform:translateY(100%)} to{transform:translateY(0)} }
      `}</style>
    </div>
  )
}

// ── STYLES ────────────────────────────────────────────────────
const S = {
  page: {
    width: '100vw', height: '100vh', maxWidth: 480, margin: '0 auto',
    background: '#f2f5f0', display: 'flex', flexDirection: 'column',
    overflow: 'hidden', fontFamily: "'Nunito', sans-serif",
  },
  splash: {
    flex: 1, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '24px 20px', gap: 18, overflowY: 'auto',
  },
  splashIcon: {
    width: 80, height: 80, borderRadius: '50%',
    background: 'linear-gradient(135deg, #2d7a4f, #1a5f8a)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 8px 28px rgba(45,122,79,.3)', flexShrink: 0,
  },
  splashTitle: {
    fontSize: '2rem', fontWeight: 900, lineHeight: 1.1,
    textAlign: 'center', letterSpacing: '-.5px', margin: 0,
  },
  splashDesc: {
    fontSize: '.83rem', color: '#7a9080', lineHeight: 1.6,
    textAlign: 'center', maxWidth: 290,
  },
  fieldLabel: { fontSize: '.75rem', fontWeight: 700, color: '#7a9080', marginBottom: 8 },
  input: {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    border: '2px solid #dde8d8', background: '#fff',
    fontSize: '.95rem', fontWeight: 700, color: '#1c2b1e',
    outline: 'none', fontFamily: 'inherit',
  },
  btnPrimary: {
    background: 'linear-gradient(135deg, #2d7a4f, #1e6040)',
    color: '#fff', border: 'none', borderRadius: 99,
    padding: '13px 32px', fontSize: '.9rem', fontWeight: 800,
    cursor: 'pointer', boxShadow: '0 4px 14px rgba(45,122,79,.3)',
    fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6,
    justifyContent: 'center', width: '100%',
  },
  btnOutline: {
    background: '#fff', color: '#2d7a4f', border: '2px solid #2d7a4f',
    borderRadius: 99, padding: '11px 22px', fontSize: '.88rem',
    fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit',
    display: 'flex', alignItems: 'center', gap: 6,
  },
  btnMuted: {
    background: '#fff', color: '#7a9080', border: '1.5px solid #dde8d8',
    borderRadius: 99, padding: '10px 20px', fontSize: '.84rem',
    fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', width: '100%',
  },
  hud: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '8px 14px', background: '#1c2b1e', flexShrink: 0,
  },
  scoreBadge: {
    background: '#2d7a4f', color: '#fff', borderRadius: 99,
    padding: '4px 12px', fontSize: '.75rem', fontWeight: 800,
  },
  lbBtn: {
    background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)',
    borderRadius: 8, padding: '5px 8px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  progRow: {
    display: 'flex', gap: 3, padding: '4px 14px',
    background: '#1c2b1e', flexShrink: 0,
  },
  controls: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '10px 16px 14px', background: '#1c2b1e', flexShrink: 0,
  },
}