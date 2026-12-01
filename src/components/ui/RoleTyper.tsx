import { useEffect, useState } from 'react'

const WORDS = ['UX/UI Designer', 'Product Designer']
const ROLE_FOR_READERS = 'Product Designer'

/** Cargo digitado e apagado em loop. Leitores de tela recebem só "Product Designer". */
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function RoleTyper() {
  const [text, setText] = useState(() => (prefersReducedMotion() ? WORDS[0] : ''))

  useEffect(() => {
    if (prefersReducedMotion()) return
    let word = 0
    let count = 0
    let deleting = false
    let timer: number

    const step = () => {
      const current = WORDS[word]
      let delay: number
      if (!deleting) {
        count++
        if (count >= current.length) {
          deleting = true
          delay = 2200
        } else {
          delay = 90
        }
      } else {
        count--
        if (count <= 0) {
          deleting = false
          word = (word + 1) % WORDS.length
          delay = 450
        } else {
          delay = 45
        }
      }
      setText(current.slice(0, count))
      timer = window.setTimeout(step, delay)
    }

    timer = window.setTimeout(step, 500)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <span className="sr-only">{ROLE_FOR_READERS}</span>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="role-caret" />
    </>
  )
}
