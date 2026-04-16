import { useState, useRef } from 'react'
import { MINIGAMES } from '../lib/gameData'
import { Icon } from './ZoneIcon'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ── QUIZ ─────────────────────────────────────────────────────
function QuizGame({ game, onResult }) {
  const [shuffled] = useState(() =>
    shuffle(game.opts.map((o, i) => ({ text: o, correct: i === game.ans })))
  )
  const [chosen, setChosen] = useState(null)
  const doneRef = useRef(false)

  function pick(idx) {
    if (doneRef.current) return
    doneRef.current = true
    setChosen(idx)
    setTimeout(() => onResult(shuffled[idx].correct, shuffled[idx].correct ? 1 : 0, 1), 750)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={S.qBox}>{game.question}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {shuffled.map((opt, i) => {
          let bg = '#fff', border = '#dde8d8', color = '#1c2b1e'
          if (chosen !== null) {
            if (opt.correct)                    { bg = '#e4f2ea'; border = '#2d7a4f'; color = '#2d7a4f' }
            else if (i === chosen && !opt.correct) { bg = '#fde8e8'; border = '#e05555'; color = '#e05555' }
            else                                { bg = '#f8f8f8'; color = '#bbb' }
          }
          return (
            <button key={i} onClick={() => pick(i)}
              style={{ ...S.optBtn, background: bg, borderColor: border, color,
                pointerEvents: chosen !== null ? 'none' : 'auto' }}>
              {opt.text}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── SORT (tap to assign) ──────────────────────────────────────
// On mobile, drag events are unreliable. Use tap-to-select + tap-bin instead.
function SortGame({ game, onResult }) {
  const [items]   = useState(() => shuffle([...game.items]))
  const [placed, setPlaced]   = useState({})   // itemId -> binId
  const [selected, setSelected] = useState(null) // selected itemId
  const [done, setDone]       = useState(false)
  const doneRef = useRef(false)

  const remaining = items.filter(it => !placed[it.id])

  function selectItem(id) {
    if (done) return
    setSelected(prev => prev === id ? null : id)
  }

  function dropIntoBin(binId) {
    if (done || !selected) return
    setPlaced(prev => ({ ...prev, [selected]: binId }))
    setSelected(null)
  }

  function removeFromBin(itemId) {
    if (done) return
    setPlaced(prev => {
      const n = { ...prev }
      delete n[itemId]
      return n
    })
    setSelected(null)
  }

  function check() {
    if (doneRef.current) return
    doneRef.current = true
    const correct = game.items.filter(it => placed[it.id] === it.correct).length
    const total = game.items.length
    setDone(true)
    setTimeout(() => onResult(correct >= Math.ceil(total * .75), correct, total), 900)
  }

  const allPlaced = remaining.length === 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={S.instrText}>{game.instruction}</p>
      <p style={{ fontSize: '.68rem', color: '#3a6fbf', fontWeight: 700, background: '#e8eef5', borderRadius: 6, padding: '4px 8px' }}>
        👆 Toca un elemento, luego toca el contenedor donde va
      </p>

      {/* Selectable items */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 32 }}>
        {remaining.map(it => (
          <button key={it.id} onClick={() => selectItem(it.id)}
            style={{
              ...S.chip,
              background: selected === it.id ? '#2d7a4f' : '#fff',
              color: selected === it.id ? '#fff' : '#1c2b1e',
              borderColor: selected === it.id ? '#2d7a4f' : '#dde8d8',
              transform: selected === it.id ? 'scale(1.06)' : 'scale(1)',
            }}>
            {it.label}
          </button>
        ))}
        {remaining.length === 0 && (
          <span style={{ fontSize: '.72rem', color: '#aaa' }}>Todos asignados ✓</span>
        )}
      </div>

      {/* Bins */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.min(game.bins.length, 3)}, 1fr)`,
        gap: 6
      }}>
        {game.bins.map(bin => {
          const inside = game.items.filter(it => placed[it.id] === bin.id)
          return (
            <div key={bin.id} onClick={() => dropIntoBin(bin.id)}
              style={{
                ...S.bin,
                borderColor: selected ? '#2d7a4f' : (bin.color || '#dde8d8'),
                background: selected ? '#f0f8f3' : '#fafaf8',
                cursor: selected ? 'pointer' : 'default',
                transform: selected ? 'scale(1.02)' : 'scale(1)',
                transition: 'all .15s',
              }}>
              <div style={{ fontSize: '.65rem', fontWeight: 800, color: '#555', marginBottom: 4, display:'flex', alignItems:'center', gap:3 }}>
                {bin.icon && <Icon name={bin.icon} size={11} color={bin.color || '#555'} />}
                {bin.label}
              </div>
              {inside.map(it => (
                <button key={it.id} onClick={e => { e.stopPropagation(); removeFromBin(it.id) }}
                  style={{
                    ...S.placedChip,
                    background: done ? (it.correct === bin.id ? '#e4f2ea' : '#fde8e8') : '#e8f0ff',
                    borderColor: done ? (it.correct === bin.id ? '#2d7a4f' : '#e05555') : '#3a6fbf',
                    color: done ? (it.correct === bin.id ? '#2d7a4f' : '#e05555') : '#1a4b87',
                    cursor: done ? 'default' : 'pointer',
                  }}>
                  {it.label} {!done && <span style={{ fontSize: '.55rem', opacity: .6 }}>✕</span>}
                </button>
              ))}
            </div>
          )
        })}
      </div>

      {allPlaced && !done && (
        <button onClick={check} style={S.confirmBtn}>Comprobar ✓</button>
      )}
    </div>
  )
}

// ── MATCH ─────────────────────────────────────────────────────
function MatchGame({ game, onResult }) {
  const [rights] = useState(() => shuffle(game.pairs.map((p, i) => ({ right: p.right, idx: i }))))
  const [leftSel, setLeftSel]   = useState(null)
  const [matched, setMatched]   = useState([])  // [{left, right}]
  const [wrongPair, setWrongPair] = useState(null)
  const doneRef = useRef(false)

  const matchedLefts  = matched.map(m => m.left)
  const matchedRights = matched.map(m => m.right)

  function pickLeft(idx) {
    if (matchedLefts.includes(idx)) return
    setLeftSel(prev => prev === idx ? null : idx)
    setWrongPair(null)
  }

  function pickRight(idx) {
    if (matchedRights.includes(idx)) return
    if (leftSel === null) return
    const isCorrect = leftSel === idx
    if (isCorrect) {
      const nm = [...matched, { left: leftSel, right: idx }]
      setMatched(nm)
      setLeftSel(null)
      setWrongPair(null)
      if (nm.length === game.pairs.length && !doneRef.current) {
        doneRef.current = true
        setTimeout(() => onResult(true, game.pairs.length, game.pairs.length), 500)
      }
    } else {
      setWrongPair({ left: leftSel, right: idx })
      setTimeout(() => {
        setLeftSel(null)
        setWrongPair(null)
      }, 600)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={S.instrText}>{game.instruction}</p>
      <p style={{ fontSize: '.68rem', color: '#3a6fbf', fontWeight: 700, background: '#e8eef5', borderRadius: 6, padding: '4px 8px' }}>
        👆 Toca un elemento de la izquierda, luego su par de la derecha
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {game.pairs.map((p, i) => {
            const isDone = matchedLefts.includes(i)
            const isSel  = leftSel === i
            const isWrong = wrongPair?.left === i
            return (
              <button key={i} onClick={() => pickLeft(i)}
                style={{
                  ...S.matchBtn,
                  background: isDone ? '#e4f2ea' : isSel ? '#dbeafe' : isWrong ? '#fde8e8' : '#fff',
                  borderColor: isDone ? '#2d7a4f' : isSel ? '#3b82f6' : isWrong ? '#e05555' : '#dde8d8',
                  opacity: isDone ? .55 : 1,
                  pointerEvents: isDone ? 'none' : 'auto',
                }}>
                {p.left}
              </button>
            )
          })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {rights.map(p => {
            const isDone  = matchedRights.includes(p.idx)
            const isWrong = wrongPair?.right === p.idx
            return (
              <button key={p.idx} onClick={() => pickRight(p.idx)}
                style={{
                  ...S.matchBtn,
                  background: isDone ? '#e4f2ea' : isWrong ? '#fde8e8' : leftSel !== null ? '#f0f8f3' : '#fff',
                  borderColor: isDone ? '#2d7a4f' : isWrong ? '#e05555' : leftSel !== null ? '#2d7a4f' : '#dde8d8',
                  opacity: isDone ? .55 : 1,
                  pointerEvents: isDone ? 'none' : 'auto',
                }}>
                {p.right}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── ORDER (tap up/down arrows to reorder) ──────────────────────
function OrderGame({ game, onResult }) {
  const [order, setOrder] = useState(() => shuffle([...game.items]))
  const [checked, setChecked] = useState(false)
  const doneRef = useRef(false)

  function moveUp(idx) {
    if (idx === 0 || checked) return
    setOrder(prev => {
      const a = [...prev]
      ;[a[idx - 1], a[idx]] = [a[idx], a[idx - 1]]
      return a
    })
  }

  function moveDown(idx) {
    if (idx === order.length - 1 || checked) return
    setOrder(prev => {
      const a = [...prev]
      ;[a[idx], a[idx + 1]] = [a[idx + 1], a[idx]]
      return a
    })
  }

  function check() {
    if (doneRef.current) return
    doneRef.current = true
    const correct = order.filter((it, i) => it.id === game.correct[i]).length
    setChecked(true)
    setTimeout(() => onResult(correct >= 3, correct, game.items.length), 900)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={S.instrText}>{game.instruction}</p>
      <p style={{ fontSize: '.68rem', color: '#3a6fbf', fontWeight: 700, background: '#e8eef5', borderRadius: 6, padding: '4px 8px' }}>
        👆 Usa las flechas ↑↓ para reordenar
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {order.map((it, i) => {
          const isCorrect = checked && it.id === game.correct[i]
          const isWrong   = checked && it.id !== game.correct[i]
          return (
            <div key={it.id} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 10px', borderRadius: 9,
              border: `1.5px solid ${isCorrect ? '#2d7a4f' : isWrong ? '#e05555' : '#dde8d8'}`,
              background: isCorrect ? '#e4f2ea' : isWrong ? '#fde8e8' : '#fff',
              transition: 'all .2s',
            }}>
              <span style={{ color: '#aaa', fontSize: '.72rem', fontWeight: 800, width: 18 }}>{i + 1}.</span>
              <span style={{ flex: 1, fontSize: '.78rem', fontWeight: 700 }}>{it.label}</span>
              {!checked && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <button onClick={() => moveUp(i)}
                    style={{ ...S.arrowBtn, opacity: i === 0 ? .25 : 1 }}>▲</button>
                  <button onClick={() => moveDown(i)}
                    style={{ ...S.arrowBtn, opacity: i === order.length - 1 ? .25 : 1 }}>▼</button>
                </div>
              )}
              {checked && (
                <span style={{ fontSize: 14 }}>{isCorrect ? '✅' : '❌'}</span>
              )}
            </div>
          )
        })}
      </div>
      {!checked && (
        <button onClick={check} style={S.confirmBtn}>Confirmar orden ✓</button>
      )}
    </div>
  )
}

// ── ENGINE ────────────────────────────────────────────────────
export default function MinigameEngine({ zone, onComplete, onClose }) {
  const games = MINIGAMES[zone.id] || []
  const [round, setRound]     = useState(0)
  const [results, setResults] = useState([])
  const [phase, setPhase]     = useState('intro')
  const [roundKey, setRoundKey] = useState(0) // force remount on new round

  const current = games[round]

  function handleResult(passed, correct = passed ? 1 : 0, total = 1) {
    const nr = [...results, passed]
    setResults(nr)

    if (round + 1 >= games.length) {
      const wins = nr.filter(Boolean).length
      const totalPassed = wins >= Math.ceil(games.length / 2)
      const pts = totalPassed ? 100 + wins * 30 : 0
      setPhase('result')
      setTimeout(() => {
        onComplete(zone.id, totalPassed, pts, wins, games.length)
      }, 800)
    } else {
      setTimeout(() => {
        setRound(r => r + 1)
        setRoundKey(k => k + 1)
      }, 850)
    }
  }

  return (
    <div style={S.overlay} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={S.panel}>
        {/* Header */}
        <div style={S.panelHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22 }}>{zone.icon}</span>
            <div>
              <div style={{ fontSize: '.82rem', fontWeight: 800 }}>{zone.label}</div>
              <div style={{ fontSize: '.65rem', color: '#7a9080' }}>
                {phase === 'intro' ? 'Prepárate' : `Ronda ${Math.min(round + 1, games.length)} de ${games.length}`}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={S.closeBtn}>✕</button>
        </div>

        {/* Round indicators */}
        <div style={{ display: 'flex', gap: 5, padding: '0 16px 10px' }}>
          {games.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 99,
              background: i < results.length
                ? (results[i] ? '#2d7a4f' : '#e05555')
                : i === round && phase === 'playing' ? '#3da066' : '#dde8d8',
              transition: 'background .3s',
            }} />
          ))}
        </div>

        {/* Body */}
        <div style={{ padding: '0 16px 20px', overflowY: 'auto', maxHeight: '62vh' }}>
          {phase === 'intro' && (
            <div style={{ textAlign: 'center', padding: '14px 0', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
              <div style={{ fontSize: 48 }}>{zone.icon}</div>
              <div style={{ fontSize: '1rem', fontWeight: 800 }}>{zone.label}</div>
              <div style={{ fontSize: '.82rem', color: '#7a9080', lineHeight: 1.5 }}>{zone.description}</div>
              <div style={{ background: '#f0f8f3', borderRadius: 10, padding: '10px 14px', fontSize: '.78rem', color: '#2d7a4f', fontWeight: 600 }}>
                🎯 Necesitas pasar {Math.ceil(games.length / 2)} de {games.length} rondas
              </div>
              <button onClick={() => setPhase('playing')} style={S.startBtn}>¡Empezar! →</button>
            </div>
          )}

          {phase === 'playing' && current && (
            <div key={roundKey} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {current.type === 'quiz'  && <QuizGame  game={current} onResult={handleResult} />}
              {current.type === 'sort'  && <SortGame  game={current} onResult={handleResult} />}
              {current.type === 'match' && <MatchGame game={current} onResult={handleResult} />}
              {current.type === 'order' && <OrderGame game={current} onResult={handleResult} />}
            </div>
          )}

          {phase === 'result' && (
            <div style={{ textAlign: 'center', padding: '24px 0', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
              <div style={{ fontSize: 52 }}>
                {results.filter(Boolean).length >= Math.ceil(games.length / 2) ? '🎉' : '😅'}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800 }}>
                {results.filter(Boolean).length >= Math.ceil(games.length / 2)
                  ? '¡Zona desbloqueada!'
                  : 'No fue suficiente…'}
              </div>
              <div style={{ fontSize: '.82rem', color: '#7a9080' }}>
                Acertaste {results.filter(Boolean).length} de {games.length} rondas
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── STYLES ────────────────────────────────────────────────────
const S = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)',
    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    zIndex: 100, backdropFilter: 'blur(2px)',
  },
  panel: {
    width: '100%', maxWidth: 480, background: '#fff',
    borderRadius: '20px 20px 0 0',
    boxShadow: '0 -4px 32px rgba(0,0,0,.15)',
    animation: 'slideUp2 .3s cubic-bezier(.34,1.2,.64,1)',
  },
  panelHeader: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 16px 6px', borderBottom: '1px solid #f0f0f0',
  },
  closeBtn: {
    width: 28, height: 28, borderRadius: '50%',
    border: '1.5px solid #eee', background: '#fafafa',
    fontSize: 12, cursor: 'pointer', fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'inherit',
  },
  qBox: {
    background: '#f0f8f3', borderRadius: 10, padding: '10px 12px',
    fontSize: '.84rem', fontWeight: 700, lineHeight: 1.45,
    borderLeft: '3px solid #2d7a4f',
  },
  optBtn: {
    padding: '10px 14px', borderRadius: 9, border: '2px solid #dde8d8',
    fontSize: '.8rem', fontWeight: 700, textAlign: 'left', cursor: 'pointer',
    transition: 'all .15s', width: '100%', fontFamily: 'inherit',
  },
  chip: {
    padding: '5px 10px', borderRadius: 6,
    border: '1.5px solid #dde8d8', background: '#fff',
    fontSize: '.72rem', fontWeight: 700, cursor: 'pointer',
    userSelect: 'none', transition: 'all .15s', fontFamily: 'inherit',
  },
  bin: {
    minHeight: 64, borderRadius: 10, border: '2px dashed #dde8d8',
    padding: '6px 7px', background: '#fafaf8',
    display: 'flex', flexDirection: 'column', gap: 4,
  },
  placedChip: {
    fontSize: '.62rem', fontWeight: 700, padding: '3px 6px',
    borderRadius: 4, border: '1.5px solid #ddd',
    background: '#f0f0f0', cursor: 'pointer', fontFamily: 'inherit',
    display: 'flex', alignItems: 'center', gap: 3, width: '100%',
    textAlign: 'left',
  },
  matchBtn: {
    padding: '8px 9px', borderRadius: 8, border: '1.5px solid #dde8d8',
    fontSize: '.7rem', fontWeight: 700, cursor: 'pointer',
    textAlign: 'left', transition: 'all .15s', fontFamily: 'inherit',
    lineHeight: 1.3, width: '100%',
  },
  arrowBtn: {
    width: 24, height: 20, borderRadius: 4,
    border: '1px solid #dde8d8', background: '#f5f5f5',
    fontSize: 10, cursor: 'pointer', fontFamily: 'inherit',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0,
  },
  confirmBtn: {
    background: '#2d7a4f', color: '#fff', border: 'none',
    borderRadius: 99, padding: '11px 28px',
    fontSize: '.85rem', fontWeight: 800, cursor: 'pointer',
    fontFamily: 'inherit', alignSelf: 'center', display: 'block', margin: '0 auto',
  },
  startBtn: {
    background: '#2d7a4f', color: '#fff', border: 'none',
    borderRadius: 99, padding: '13px 36px',
    fontSize: '.9rem', fontWeight: 800, cursor: 'pointer',
    fontFamily: 'inherit',
  },
  instrText: {
    fontSize: '.78rem', color: '#7a9080', fontWeight: 600, lineHeight: 1.4,
  },
}