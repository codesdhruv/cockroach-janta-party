import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface MagnetProps {
  children: React.ReactNode
  strength?: number
  className?: string
}

export default function Magnet({ children, strength = 35, className = '' }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setPos({
      x: (e.clientX - cx) * (strength / 100),
      y: (e.clientY - cy) * (strength / 100),
    })
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => { setActive(false); setPos({ x: 0, y: 0 }) }}
      animate={{ x: pos.x, y: pos.y }}
      transition={{
        type: 'spring',
        stiffness: active ? 180 : 300,
        damping: active ? 18 : 28,
        mass: 0.6,
      }}
      style={{ willChange: 'transform', display: 'inline-block' }}
    >
      {children}
    </motion.div>
  )
}
