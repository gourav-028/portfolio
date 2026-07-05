import { useReveal } from '../hooks/useReveal'

/** Wraps children in a fade-and-slide-in-on-scroll container. */
export default function Reveal({ children, as: Tag = 'div', delay = 0, className = '', ...rest }) {
  const { ref, visible } = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
