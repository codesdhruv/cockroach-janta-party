import { motion } from 'framer-motion'

interface JoinButtonProps {
  label?: string
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
}

export default function JoinButton({ label = 'JOIN THE SWARM', onClick, size = 'md' }: JoinButtonProps) {
  const padding = size === 'sm' ? 'px-5 py-2.5' : size === 'lg' ? 'px-10 py-5' : 'px-7 py-3.5'
  const fontSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'

  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      type="button"
      className={`rounded-full ${padding} ${fontSize} font-bold uppercase tracking-widest text-black whitespace-nowrap`}
      style={{
        background: 'linear-gradient(120deg, #A6FF00 0%, #5AFF15 50%, #FFD84D 100%)',
        fontFamily: "'Kanit', sans-serif",
        letterSpacing: '0.15em',
      }}
      whileHover={{
        scale: 1.06,
        rotate: 0.8,
        boxShadow: '0 0 35px rgba(166,255,0,0.55), 0 0 70px rgba(166,255,0,0.2)',
      }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    >
      {label}
    </motion.button>
  )
}
