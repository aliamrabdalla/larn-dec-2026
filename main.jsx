import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Envelope, Opening, impressionFor } from './Envelopes.jsx'
import Birthday from './Birthday.jsx'
import Anniversary from './Anniversary.jsx'
import Christmas from './Christmas.jsx'
import birthdayLetter from './letters/birthday.txt?raw'
import anniversaryLetter from './letters/anniversary.txt?raw'
import christmasLetter from './letters/christmas.txt?raw'
import { countdown, occasions } from './schedule.js'
import './page.css'

const letters = {
  birthday: { Scene: Birthday, text: birthdayLetter, steps: ['Turn the leaf'] },
  anniversary: { Scene: Anniversary, text: anniversaryLetter, steps: ['Unfold our morning on the Tagus', 'See our dinner plans'] },
  christmas: { Scene: Christmas, text: christmasLetter, steps: ['Open your Christmas gift'] },
}
const preview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  && ['all', 'birthday'].includes(new URLSearchParams(location.search).get('preview'))

function canOpen(item, now) {
  return preview || now >= Date.parse(item.unlock)
}

function Desk({ onOpen, previous }) {
  const [now, setNow] = useState(Date.now)
  const collection = useRef(null)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const timer = setInterval(tick, 200)
    window.addEventListener('focus', tick)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', tick)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])
  useEffect(() => {
    if (previous) collection.current?.querySelector('[data-letter="'+previous+'"] button')?.focus()
  }, [previous])
  return <>
    <div className="home-heading"><h1>Letters <em>for Lauren</em></h1>
      <p>{preview ? 'Press a wax seal to open a letter.' : 'Press a wax seal when its letter is ready.'}</p></div>
    <div className="collection" ref={collection}>{occasions.map(item => {
      const remaining = countdown(item.unlock, now)
      return <section className="slot" key={item.id} data-letter={item.id} aria-label={item.title}>
        <div className="slot-heading"><h2>{item.title}</h2>
          {now < Date.parse(item.unlock)
            ? <div className="clock" role="timer" aria-label={remaining.map((n,i)=>n+' '+['days','hours','minutes','seconds'][i]).join(', ')}>
                {remaining.map((n,i)=><span key={i} aria-hidden="true"><strong>{String(n).padStart(2,'0')}</strong> {['days','hrs','min','sec'][i]}</span>)}
              </div>
            : <p className="ready"><span aria-hidden="true">✧</span> Ready to open</p>}
        </div>
        <Envelope occasion={item.id} locked={!canOpen(item, now)} onOpen={e=>onOpen(item, e.currentTarget.getBoundingClientRect())} opening={false}/>
        <p className="postmark"><time dateTime={item.unlock}>{item.date} <span>·</span> {item.hour}</time></p>
      </section>
    })}</div>
  </>
}

function App() {
  const [item, setItem] = useState(null)
  const [opening, setOpening] = useState(false)
  const [stage, setStage] = useState(0)
  const previous = useRef(null)
  const lastAdvance = useRef(-Infinity)
  const sceneFocus = useRef(null)
  const paperRef = useRef(null)
  const originRect = useRef(null)
  const openingDone = useCallback(() => setOpening(false), [])
  useEffect(() => {
    if (item && !opening) sceneFocus.current?.focus({preventScroll:true})
  }, [item, opening])
  function openLetter(next, rect) {
    if (item || !canOpen(next, Date.now())) return
    originRect.current = rect
    previous.current = next.id
    lastAdvance.current = -Infinity
    setStage(0)
    setOpening(true)
    setItem(next)
    window.scrollTo(0, 0)
  }
  function reseal() {
    setItem(null)
    setOpening(false)
    window.scrollTo(0, 0)
  }
  function goBack() {
    if (stage === 0) {
      reseal()
      return
    }
    lastAdvance.current = -Infinity
    setStage(stage - 1)
    window.scrollTo(0, 0)
    sceneFocus.current?.focus({preventScroll:true})
  }
  function nextStage() {
    const time = performance.now()
    if (opening || time - lastAdvance.current < 500) return
    lastAdvance.current = time
    setStage(s => Math.min(letters[item.id].steps.length, s + 1))
    window.scrollTo(0, 0)
    sceneFocus.current?.focus({preventScroll:true})
  }
  const letter = item && letters[item.id]
  const Scene = letter?.Scene
  return <main className={'desk ' + (item ? 'reading' : 'home')}>
    <header className="mast"><span className="sender">A <i aria-hidden="true">/</i> L</span></header>
    {!item ? <Desk onOpen={openLetter} previous={previous.current}/> : <>
      <article className="reader" data-occasion={item.id} aria-label={item.title+' letter'} inert={opening} aria-hidden={opening || undefined}>
        <div className="reader-nav">
          <button type="button" onClick={goBack}>
            <span aria-hidden="true">← </span>{stage === 0 ? 'Reseal letter' : stage === 1 ? 'Back to letter' : 'Back to birding'}
          </button>
        </div>
        <div className="paper" ref={paperRef}>
          <div className="paper-face">
            <div className="scene" tabIndex="-1" ref={sceneFocus} aria-label={item.title+' popup'}>
              <Scene stage={stage} active={!opening && (item.id !== 'christmas' || stage > 0)}/>
            </div>
            {(item.id !== 'christmas' || stage === 0) && <div className="letter-bottom">
              {stage < letter.steps.length && <button className="paper-tab" type="button" onClick={nextStage}>{letter.steps[stage]} <span aria-hidden="true">→</span></button>}
              {stage === 0 ? <div className="letter-copy">{letter.text.trim().split(/\r?\n\s*\r?\n/).map((p,i)=><p key={i}>{item.id === 'anniversary'
                  ? p.split(/(\*[^*\n]+\*)/).map((part, index) => part.startsWith('*') && part.endsWith('*')
                    ? <em className="letter-aside" key={index}>{part.slice(1, -1)}</em> : part)
                  : p}</p>)}</div> : <div className="gift-copy">
                {item.id === 'birthday' && <p>I had your blueberries made into silver earrings for you. Tap either one to see the drawing again.</p>}
                {item.id === 'anniversary' && <p>{stage === 1
                  ? 'We’ll head into the reserve with Carlos Cera, a local guide who grew up along the Tagus, and see what birds are out that morning. Keep an eye out for spoonbills in the shallows!'
                  : 'After a morning of birding, we have a table for two in Lisbon. I can’t wait to take you to dinner.'}</p>}
              </div>}
              <img className="paper-imprint" src={impressionFor(item.id)} alt=""/>
            </div>}
          </div>
        </div>
      </article>
      {opening && <Opening occasion={item.id} readerRef={paperRef} originRect={originRect.current} onComplete={openingDone}/>}
    </>}
  </main>
}
createRoot(document.getElementById('root')).render(<App/>)
