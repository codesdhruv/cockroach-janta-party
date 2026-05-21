import { motion } from 'framer-motion'

interface PropagandaButtonProps {
  label?: string
  onClick?: () => void
  accentColor?: string
}

export default function PropagandaButton({
  label = 'VIEW PROPAGANDA',
  onClick,
  accentColor = '#A6FF00',
}: PropagandaButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      type="button"
      className="rounded-full px-6 py-2.5 font-medium uppercase tracking-widest text-sm text-[#E8E8E8] whitespace-nowrap"
      style={{
        background: 'transparent',
        border: `2px solid ${accentColor}`,
        fontFamily: "'Kanit', sans-serif",
        letterSpacing: '0.12em',
      }}
      whileHover={{
        background: `${accentColor}18`,
        boxShadow: `0 0 22px ${accentColor}40`,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.18 }}
    >
      {label}
    </motion.button>
  )
}
