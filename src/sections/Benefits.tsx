import type { CSSProperties } from 'react'
import { FadeUp } from '../components/Reveal'
import { Scribble } from '../components/Scribble'
import { benefits } from '../data/profile'

/** The reader's problem first, then what I do about it, then the proof. */
export function Benefits() {
  return (
    <section className="benefits wrap" id="benefits" data-section="about">
      <div className="sec-head">
        <h2 className="hand">what I can fix for you</h2>
        <Scribble />
      </div>
      <FadeUp>
        <ul className="benefit-list">
          {benefits.map((b) => (
            <li key={b.problem} style={{ '--c': b.color } as CSSProperties}>
              <p className="b-problem">“{b.problem}”</p>
              <p className="b-fix">{b.fix}</p>
              <p className="b-proof">{b.proof}</p>
            </li>
          ))}
        </ul>
      </FadeUp>
    </section>
  )
}
