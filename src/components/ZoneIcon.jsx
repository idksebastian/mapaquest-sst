// Centralizes all Lucide icon usage for zones and minigames
import {
  Trash2, Zap, Droplets, HardHat, Leaf, HeartPulse,
  Recycle, AlertTriangle, Eye, Hand, Footprints,
  Globe, Trophy, RotateCcw, ArrowLeft, CheckCircle2,
  Layers, MapPin, ShoppingBag, Bike, Trees, Brain,
  Shield, ClipboardList, Armchair
} from 'lucide-react'

const MAP = {
  Trash2, Zap, Droplets, HardHat, Leaf, HeartPulse,
  Recycle, AlertTriangle, Eye, Hand, Footprints,
  Globe, Trophy, RotateCcw, ArrowLeft, CheckCircle2,
  Layers, MapPin, ShoppingBag, Bike, Trees, Brain,
  Shield, ClipboardList, Armchair,
}

export function Icon({ name, size = 16, color, style = {} }) {
  const Comp = MAP[name]
  if (!Comp) return null
  return <Comp size={size} color={color} style={style} />
}

// SVG avatar rendered inline — silueta minimalista
export function Avatar({ shape, color, size = 40 }) {
  return (
    <div style={{
      width: size, height: size,
      color: color,
      flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}
      dangerouslySetInnerHTML={{ __html: shape }}
    />
  )
}