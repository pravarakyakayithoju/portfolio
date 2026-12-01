import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

const fill = { rest: { scaleY: 0 }, hover: { scaleY: 1 } }
const icon = { rest: { x: 0, y: 0, rotate: 0 }, hover: { x: 3, y: -3, rotate: 0 } }
const iconDown = { rest: { y: 0 }, hover: { y: 3 } }

/**
 * Editorial pill button. Framer Motion owns every interaction state here
 * (hover fill, icon nudge, tap press) — GSAP never touches these elements.
 */
export default function Button({
  href,
  children,
  variant = 'solid',
  arrow = 'up-right',
  size,
  external,
  onClick,
  type,
  className = '',
  ...props
}) {
  const Comp = href ? motion.a : motion.button
  const linkProps = href
    ? { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
    : { type: type || 'button' }

  return (
    <Comp
      className={`btn btn--${variant} ${size ? `btn--${size}` : ''} ${className}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.45, ease }}
      onClick={onClick}
      {...linkProps}
      {...props}
    >
      <motion.span className="btn__fill" variants={fill} transition={{ duration: 0.5, ease }} aria-hidden="true" />
      <span className="btn__label">{children}</span>
      {arrow && (
        <motion.span
          className="btn__icon"
          variants={arrow === 'down' ? iconDown : icon}
          transition={{ duration: 0.45, ease }}
          aria-hidden="true"
        >
          {arrow === 'down' ? (
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 2v12M3 9l5 5 5-5" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12L12 4M5 4h7v7" /></svg>
          )}
        </motion.span>
      )}
    </Comp>
  )
}
