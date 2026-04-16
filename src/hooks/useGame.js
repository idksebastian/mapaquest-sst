import { useState, useEffect, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { ZONES, AVATAR_SHAPES, AVATAR_COLORS } from '../lib/gameData'

const MOVE_SPEED = 0.35
const PLAYER_TTL = 8000
const PUSH_INTERVAL = 100 // ms between Supabase position updates

export function useGame() {
  const [screen, setScreen]           = useState('splash')
  const [playerName, setPlayerName]   = useState('')
  const [playerId]                    = useState(() => crypto.randomUUID())
  const [avatarIdx, setAvatarIdx]     = useState(0)

  // pos is a ref for the game loop — separate display state updated at 10fps
  const posRef  = useRef({ x: 50, y: 50 })
  const [displayPos, setDisplayPos] = useState({ x: 50, y: 50 })

  const [otherPlayers, setOtherPlayers] = useState([])
  const [activeZone, setActiveZone]   = useState(null)
  const [completedZones, setCompletedZones] = useState([])
  const [score, setScore]             = useState(0)
  const [sessionId, setSessionId]     = useState(null)
  const [leaderboard, setLeaderboard] = useState([])
  const [startTime, setStartTime]     = useState(null)
  const [totalQ, setTotalQ]           = useState(0)
  const [correctQ, setCorrectQ]       = useState(0)
  const [notification, setNotification] = useState(null)

  const joystickRef    = useRef({ active: false, dx: 0, dy: 0 })
  const sessionIdRef   = useRef(null)
  const completedRef   = useRef([])
  const scoreRef       = useRef(0)
  const activeZoneRef  = useRef(null)
  const screenRef      = useRef('splash')
  const playerNameRef  = useRef('')
  const avatarIdxRef   = useRef(0)

  const animRef        = useRef(null)
  const lastPushRef    = useRef(0)
  const lastDispRef    = useRef(0)
  const notifTimerRef  = useRef(null)

  useEffect(() => { sessionIdRef.current  = sessionId      }, [sessionId])
  useEffect(() => { completedRef.current  = completedZones }, [completedZones])
  useEffect(() => { scoreRef.current      = score          }, [score])
  useEffect(() => { activeZoneRef.current = activeZone     }, [activeZone])
  useEffect(() => { screenRef.current     = screen         }, [screen])
  useEffect(() => { playerNameRef.current = playerName     }, [playerName])
  useEffect(() => { avatarIdxRef.current  = avatarIdx      }, [avatarIdx])

  const notify = useCallback((msg, type = 'info') => {
    setNotification({ msg, type })
    clearTimeout(notifTimerRef.current)
    notifTimerRef.current = setTimeout(() => setNotification(null), 2800)
  }, [])

  // ── REALTIME ─────────────────────────────────────────────────
  useEffect(() => {
    if (screen !== 'game') return

    const sub = supabase.channel('players_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'players' }, payload => {
        const p = payload.new
        if (!p || p.id === playerId) return
        setOtherPlayers(prev => {
          const filtered = prev.filter(x => x.id !== p.id)
          if (payload.eventType === 'DELETE') return filtered
          return [...filtered, { ...p, lastSeen: Date.now() }]
        })
      }).subscribe()

    const lbSub = supabase.channel('sessions_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'game_sessions' }, fetchLeaderboard)
      .subscribe()

    const pruner = setInterval(() => {
      setOtherPlayers(prev => prev.filter(p => Date.now() - p.lastSeen < PLAYER_TTL))
    }, 2000)

    return () => { sub.unsubscribe(); lbSub.unsubscribe(); clearInterval(pruner) }
  }, [screen, playerId])

  const fetchLeaderboard = useCallback(async () => {
    const { data } = await supabase.from('leaderboard').select('*').limit(20)
    if (data) setLeaderboard(data)
  }, [])

  useEffect(() => {
    if (screen === 'leaderboard' || screen === 'complete') fetchLeaderboard()
  }, [screen, fetchLeaderboard])

  // ── GAME LOOP ─────────────────────────────────────────────────
  useEffect(() => {
    if (screen !== 'game') return

    function loop() {
      const j = joystickRef.current
      if (j.active && (j.dx !== 0 || j.dy !== 0)) {
        const prev = posRef.current
        const nx = Math.max(2, Math.min(98, prev.x + j.dx * MOVE_SPEED))
        const ny = Math.max(2, Math.min(98, prev.y + j.dy * MOVE_SPEED))
        posRef.current = { x: nx, y: ny }

        const now = Date.now()

        // Update display at ~20fps to avoid flooding React renders
        if (now - lastDispRef.current > 50) {
          lastDispRef.current = now
          setDisplayPos({ x: nx, y: ny })
        }

        // Push to Supabase at ~10fps
        if (now - lastPushRef.current > PUSH_INTERVAL) {
          lastPushRef.current = now
          const zone = detectZone({ x: nx, y: ny })

          // Check zone entry (compare to current activeZoneRef)
          if (zone && zone.id !== activeZoneRef.current?.id && !completedRef.current.includes(zone.id)) {
            activeZoneRef.current = zone
            setActiveZone(zone)
          } else if (!zone && activeZoneRef.current) {
            activeZoneRef.current = null
            setActiveZone(null)
          }

          supabase.from('players').upsert({
            id: playerId,
            name: playerNameRef.current,
            avatar: String(avatarIdxRef.current),
            x: nx, y: ny,
            zone: zone?.id ?? null,
            updated_at: new Date().toISOString(),
          }).then(() => {})
        }
      }
      animRef.current = requestAnimationFrame(loop)
    }

    animRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(animRef.current)
  }, [screen, playerId])

  function detectZone(p) {
    return ZONES.find(z =>
      p.x >= z.x && p.x <= z.x + z.w &&
      p.y >= z.y && p.y <= z.y + z.h
    ) ?? null
  }

  // ── CLEANUP ───────────────────────────────────────────────────
  useEffect(() => {
    return () => { supabase.from('players').delete().eq('id', playerId) }
  }, [playerId])

  // ── START ─────────────────────────────────────────────────────
  const startGame = useCallback(async (name, avaIdx) => {
    setPlayerName(name)
    setAvatarIdx(avaIdx)
    playerNameRef.current = name
    avatarIdxRef.current  = avaIdx
    posRef.current = { x: 50, y: 50 }
    setDisplayPos({ x: 50, y: 50 })
    setCompletedZones([])
    completedRef.current = []
    setScore(0)
    scoreRef.current = 0
    setTotalQ(0)
    setCorrectQ(0)
    setActiveZone(null)
    activeZoneRef.current = null
    setStartTime(Date.now())

    // Reuse existing session for same player name, or create new
    const { data: existing } = await supabase
      .from('game_sessions').select('id')
      .eq('player_name', name).order('created_at', { ascending: false }).limit(1).single()

    let sid
    if (existing?.id) {
      await supabase.from('game_sessions').update({
        score: 0, zones_done: [], accuracy: 0, time_secs: 0,
        avatar: String(avaIdx), completed: false, finished_at: null,
        player_id: playerId,
      }).eq('id', existing.id)
      sid = existing.id
    } else {
      const { data: ns } = await supabase
        .from('game_sessions')
        .insert({ player_id: playerId, player_name: name, avatar: String(avaIdx), score: 0, zones_done: [] })
        .select('id').single()
      sid = ns?.id
    }
    if (sid) { setSessionId(sid); sessionIdRef.current = sid }

    await supabase.from('players').upsert({
      id: playerId, name, avatar: String(avaIdx), x: 50, y: 50, zone: null
    })
    setScreen('game')
  }, [playerId])

  // ── MINIGAME COMPLETE ─────────────────────────────────────────
  const onMinigameComplete = useCallback(async (zoneId, passed, pts, correct, total) => {
    setTotalQ(prev => prev + total)
    setCorrectQ(prev => prev + correct)

    if (!passed) {
      notify('¡Inténtalo de nuevo! Sal de la zona y vuelve a entrar 💪', 'error')
      setActiveZone(null)
      activeZoneRef.current = null
      return
    }

    const newScore     = scoreRef.current + pts
    const newCompleted = [...completedRef.current, zoneId]

    setScore(newScore)
    scoreRef.current = newScore
    setCompletedZones(newCompleted)
    completedRef.current = newCompleted
    setActiveZone(null)
    activeZoneRef.current = null
    notify(`+${pts} pts — ¡Zona desbloqueada! 🎉`, 'success')

    if (sessionIdRef.current) {
      const totalQNow  = totalQ + total
      const correctQNow = correctQ + correct
      await supabase.from('game_sessions').update({
        score: newScore,
        zones_done: newCompleted,
        completed: newCompleted.length === ZONES.length,
        accuracy: totalQNow > 0 ? Math.round(correctQNow / totalQNow * 100) : 100,
        time_secs: Math.round((Date.now() - startTime) / 1000),
        ...(newCompleted.length === ZONES.length ? { finished_at: new Date().toISOString() } : {}),
      }).eq('id', sessionIdRef.current)
    }

    if (newCompleted.length === ZONES.length) {
      setTimeout(() => setScreen('complete'), 900)
    }
  }, [totalQ, correctQ, startTime, notify])

  // ── JOYSTICK SETTER ───────────────────────────────────────────
  const setJoystickDir = useCallback((dx, dy, active) => {
    joystickRef.current = { active, dx, dy }
  }, [])

  return {
    screen, setScreen,
    playerName, playerId, avatarIdx,
    pos: displayPos,
    otherPlayers,
    activeZone, setActiveZone,
    completedZones, score,
    leaderboard, fetchLeaderboard,
    totalQ, correctQ, startTime,
    setJoystickDir,
    notification,
    startGame, onMinigameComplete,
  }
}