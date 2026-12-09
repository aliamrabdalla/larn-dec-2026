import React, { useEffect, useState } from 'react'
import './Christmas.css'

const artwork = `${import.meta.env.BASE_URL}art/christmas/`
const productUrl = 'https://www.etsy.com/listing/1000844571/honey-bee-earrings'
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
        {settled && <div className="winter-product-inner">
          <img className="winter-portrait" src={artwork + 'earring-photo.webp'} alt="The gold-and-black honeybee earring worn on an ear" />
          <div>
            <h3>Honeybee earrings</h3>
            <a href={productUrl} target="_blank" rel="noreferrer">
              See them on Etsy <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>}
      </div>
    </div>
  )
}
