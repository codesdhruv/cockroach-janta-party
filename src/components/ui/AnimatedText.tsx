import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  charDelay?: number
  tag?: 'span' | 'p' | 'h2' | 'h3'
}

export default function AnimatedText({
  text,
  className = '',
  delay = 0,
  charDelay = 0.025,
  tag: Tag = 'span',
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  // Split preserving spaces as special tokens
  const words = text.split(' ')

  return (
    <Tag ref={ref as React.RefObject<HTMLElement & HTMLParagraphElement>} className={className}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
          {word.split('').map((char, ci) => {
            const idx = words.slice(0, wi).join(' ').length + (wi > 0 ? 1 : 0) + ci
            return (
              <motion.span
                key={ci}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{
                  duration: 0.4,
                  delay: delay + idx * charDelay,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                style={{ display: 'inline-block' }}
              >
                {char}
              </motion.span>
            )
          })}
          {wi < words.length - 1 && (
            <span style={{ display: 'inline-block' }}>&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  )
}
