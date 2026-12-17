import React from 'react'
import { motion } from 'framer-motion'
import resumeUrl from '../GarethWiebeResume.pdf'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

export default function Hero(){
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  const buttonClass = "inline-block bg-gray-800 text-white px-5 py-3 rounded-md text-sm md:text-base transition-all duration-300 hover:bg-gray-700 hover:scale-105 hover:shadow-lg relative overflow-hidden"
  const spotlightStyle: React.CSSProperties = {
    background: 'radial-gradient(circle 80px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(6, 90, 90, 0.51), transparent), rgb(1, 31, 78)',
    position: 'relative',
  } as React.CSSProperties & { '--mouse-x'?: string; '--mouse-y'?: string }

  return (
    <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="pt-12 pb-12 text-center">
      <TypewriterHeading texts={["Hi, I'm Gareth, BSc", 'Software Developer']} />
      
      <motion.div variants={item} className="mt-6 flex items-center justify-center gap-3">
          <a href="https://github.com/GarethLW" target="_blank" rel="noopener noreferrer" className={buttonClass} onMouseMove={handleMouseMove} style={spotlightStyle as any}>GitHub</a>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={buttonClass} onMouseMove={handleMouseMove} style={spotlightStyle as any}>Resume</a>
          <button onClick={() => scrollTo('projects')} className={buttonClass} onMouseMove={handleMouseMove} style={spotlightStyle as any}>Projects</button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div variants={item} className="mt-10 flex flex-col items-center justify-center gap-1">
          <button onClick={() => scrollTo('about')} aria-label="Scroll to about" title="Scroll to about" className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-white/90 backdrop-blur-sm shadow-md hover:bg-white/30 transition-all duration-300 animate-bounce ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-down">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </button>
        </motion.div>
        <motion.div animate={isScrolled ? { opacity: 1, pointerEvents: 'auto' } : { opacity: 0, pointerEvents: 'none' }} transition={{ duration: 0.3 }} className="fixed bottom-8 right-8 z-50">
          <button onClick={() => scrollToTop()} aria-label="Scroll to top" title="Scroll to top" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-white/90 backdrop-blur-sm shadow-md hover:bg-white/30 transition-all duration-300 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-up">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </button>
        </motion.div>
    </motion.div>
  )
}

function TypewriterHeading({ texts, speed = 80, pause = 750, loop = true }: { texts: string[]; speed?: number; pause?: number; loop?: boolean }) {
  // texts: list of phrases to type in sequence. Behavior: type → pause → delete → next.
  // If `loop` is true (default) the sequence repeats indefinitely.
  const [index, setIndex] = React.useState(0)
  const [pos, setPos] = React.useState(0)
  const [phase, setPhase] = React.useState<'typing' | 'pausing' | 'deleting' | 'done'>('typing')

  // reset when texts change
  React.useEffect(() => {
    setIndex(0)
    setPos(0)
    setPhase('typing')
  }, [texts])

  React.useEffect(() => {
    const current = texts[index] || ''

    if (phase === 'typing') {
      if (pos < current.length) {
        const t = setTimeout(() => setPos((p: number) => p + 1), speed)
        return () => clearTimeout(t)
      } else {
        // finished typing this phrase
        if (index === texts.length - 1) {
          if (loop) setPhase('pausing')
          else setPhase('done')
        } else {
          setPhase('pausing')
        }
      }
    }

    if (phase === 'pausing') {
      const t = setTimeout(() => setPhase('deleting'), pause)
      return () => clearTimeout(t)
    }

    if (phase === 'deleting') {
      if (pos > 0) {
        const t = setTimeout(() => setPos((p: number) => p - 1), Math.max(30, Math.floor(speed / 1.5)))
        return () => clearTimeout(t)
      } else {
        // advance to next phrase (wrap to 0 if looping)
        setIndex((i) => {
          const next = i + 1
          if (next >= texts.length) return loop ? 0 : i
          return next
        })
        setPhase('typing')
      }
    }
  }, [phase, pos, index, texts, speed, pause])

  const visible = (texts[index] || '').slice(0, pos)

  return (
    <motion.h1 variants={item} className="text-5xl md:text-6xl lg:text-7xl font-extrabold typewriter leading-tight grid" aria-label={texts.join(' ')}>
      {/* Invisible full-length copies share one grid cell with the typed text, so the
          heading always reserves the height of the longest phrase and the page doesn't jump. */}
      {texts.map((t) => (
        <span key={t} aria-hidden="true" className="invisible [grid-area:1/1]">
          {t}<span className="cursor">_</span>
        </span>
      ))}
      <span aria-hidden="true" className="[grid-area:1/1]">
        {visible}<span className="cursor">_</span>
      </span>
    </motion.h1>
  )
}
