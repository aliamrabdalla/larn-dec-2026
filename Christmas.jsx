import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './Christmas.css'

const artwork = `${import.meta.env.BASE_URL}art/christmas/`
const photos = [
  { file: 'honeybee-photo-1.png', width: 418, height: 628, alt: 'A honeybee earring worn above a handful of white daisies' },
  { file: 'honeybee-photo-2.png', width: 795, height: 531, alt: 'A side view of the honeybee stud with its gold wings spread' },
  { file: 'honeybee-photo-3.png', width: 618, height: 431, alt: 'Both honeybee earrings resting in a hand, showing their openwork wings' },
]

function PhotoGallery() {
  const [selected, setSelected] = useState(null)
  const [zoomed, setZoomed] = useState(false)
  const dialog = useRef(null)
  const scroller = useRef(null)
  const trigger = useRef(null)
  const drag = useRef(null)
  const photo = photos[selected]

  useEffect(() => {
    if (selected === null) return
    const viewer = dialog.current
    viewer.showModal()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = originalOverflow
      if (viewer.open) viewer.close()
      trigger.current?.focus({ preventScroll: true })
    }
  }, [selected])

  useLayoutEffect(() => {
    if (!scroller.current) return
    const area = scroller.current
    area.scrollLeft = zoomed ? (area.scrollWidth - area.clientWidth) / 2 : 0
    area.scrollTop = zoomed ? (area.scrollHeight - area.clientHeight) / 2 : 0
  }, [zoomed, selected])

  function beginPan(event) {
    if (!zoomed || event.pointerType !== 'mouse' || event.button !== 0 || event.target !== event.currentTarget.firstElementChild) return
    const area = event.currentTarget
    drag.current = { x: event.clientX, y: event.clientY, left: area.scrollLeft, top: area.scrollTop }
    area.setPointerCapture(event.pointerId)
  }

  return (
    <section className="winter-product-inner" aria-labelledby="winter-gallery-title">
      <h3 id="winter-gallery-title">Honeybee earrings</h3>
      <div className="winter-photos">
        {photos.map((entry, index) => (
          <button key={entry.file} type="button" className="winter-photo-card"
            aria-label={`Open photo ${index + 1} of ${photos.length}`}
            aria-haspopup="dialog"
            onClick={event => {
              trigger.current = event.currentTarget
              setZoomed(false)
              setSelected(index)
            }}>
            <img src={artwork + entry.file} alt={entry.alt} width={entry.width} height={entry.height} />
          </button>
        ))}
      </div>
      {photo && <dialog className="winter-viewer" ref={dialog} aria-labelledby="winter-photo-title"
        onClose={() => setSelected(null)} onClick={event => {
          if (event.target === event.currentTarget) dialog.current.close()
        }}>
        <div className="winter-viewer-layout">
          <header className="winter-viewer-bar">
            <h3 id="winter-photo-title">Honeybee earrings</h3>
            <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(v => !v)}>
              {zoomed ? 'Fit image' : 'Zoom in'}
            </button>
            <button type="button" onClick={() => dialog.current.close()} autoFocus>Close</button>
          </header>
          <div className={'winter-viewer-scroll' + (zoomed ? ' is-zoomed' : '')} ref={scroller}
            tabIndex={zoomed ? 0 : -1} role="region" aria-label="Photo detail"
            onPointerDown={beginPan} onPointerMove={event => {
              if (!drag.current) return
              const area = event.currentTarget
              area.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
              area.scrollTop = drag.current.top - (event.clientY - drag.current.y)
            }} onPointerUp={() => { drag.current = null }} onLostPointerCapture={() => { drag.current = null }}>
            <img className="winter-viewer-image" src={artwork + photo.file} alt={photo.alt}
              width={photo.width} height={photo.height} draggable="false"
              style={{ '--photo-ratio': photo.width / photo.height }}/>
          </div>
        </div>
      </dialog>}
    </section>
  )
}
const flightMilliseconds = 3700

export default function Christmas({ active = true }) {
  const [landed, setLanded] = useState(false)
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!active) {
      setLanded(false)
      return
    }
    if (still) {
      setLanded(true)
      return
    }
    // Also finish the reveal if a browser throttles CSS animation events.
    const timer = window.setTimeout(() => setLanded(true), flightMilliseconds + 90)
    return () => window.clearTimeout(timer)
  }, [active, still])

  const settled = active && (landed || still)

  return (
    <div className="winter-card" style={{'--bee-flight': `${flightMilliseconds}ms`}}>
      <figure className="winter-theater" aria-label="A moonlit paper forest with a little cabin and a honeybee earring">
        <img className="winter-landscape" src={artwork + 'winter-clearing.webp'} alt="" />
        <div className="winter-snowbank" aria-hidden="true">
          <img className="winter-landscape" src={artwork + 'winter-clearing.webp'} alt="" />
        </div>
        <div className={'winter-bee-path' + (active ? ' is-flying' : '')}
          onAnimationEnd={event => {
            if (event.animationName === 'winter-bee-flight' && active) setLanded(true)
          }}
        >
          <img src={artwork + 'honeybee.webp'} className="winter-bee" alt="" />
        </div>
        {settled && <span className="winter-ripple" aria-hidden="true" />}
      </figure>
      <div className="winter-product" aria-live="polite">
        {settled && <PhotoGallery />}
      </div>
    </div>
  )
}
