import React, { useEffect, useRef, useState } from 'react'
import './Birthday.css'

const artwork = `${import.meta.env.BASE_URL}art/`

function EarringCard({ character, drawing, mockup, side, autoFlipDelay }) {
  const [showMockup, setShowMockup] = useState(false)
  const flipTimer = useRef(null)

  useEffect(() => {
    flipTimer.current = window.setTimeout(() => setShowMockup(true), autoFlipDelay)
    return () => window.clearTimeout(flipTimer.current)
  }, [autoFlipDelay])

  function flip() {
    window.clearTimeout(flipTimer.current)
    setShowMockup(visible => !visible)
  }

  return (
    <button
      className={'birthday-earring-card birthday-earring-card--' + side}
      type="button"
      aria-label={'Silver earring mockup for the ' + character}
      aria-pressed={showMockup}
      onClick={flip}
    >
      <span className="birthday-earring-turn" aria-hidden="true">
        <span className="birthday-earring-face birthday-earring-face--drawing">
          <span className="birthday-earring-hook" />
          <img src={artwork + 'birthday/' + drawing} alt="" />
        </span>
        <span className="birthday-earring-face birthday-earring-face--mockup">
          <img src={artwork + 'birthday/' + mockup} alt="" />
        </span>
      </span>
      <span className="birthday-earring-flip-icon" aria-hidden="true">&#8635;</span>
    </button>
  )
}

export default function Birthday({ stage = 0 }) {
  if (stage === 2) {
    return (
      <div className="birthday-scene" key="tagus">
        <figure className="birthday-theater birthday-theater--estuary">
          <img
            className="birthday-estuary"
            src={`${artwork}generated/tagus-estuary.webp`}
            alt="A small boat and wading birds in a cut-paper scene of the Tagus Estuary"
          />
          <div className="birthday-reeds birthday-reeds--left" aria-hidden="true" />
          <div className="birthday-reeds birthday-reeds--right" aria-hidden="true" />
        </figure>
        <div className="birthday-details">
          <h3>Birdwatching in the Tagus Estuary</h3>
          <p>Private boat trip for two</p>
          <p><time dateTime="2027-02-07T10:00:00+00:00">February 7, 2027 · 10 AM Lisbon time</time></p>
          <a href="https://www.airbnb.com/experiences/6888827" target="_blank" rel="noreferrer">
            View the birding trip <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    )
  }

  if (stage === 1) {
    return (
      <div className="birthday-scene" key="earrings">
        <figure className="birthday-theater birthday-theater--earrings">
          <EarringCard
            character="smiling blueberry"
            drawing="blueberry-smiling.webp"
            mockup="blueberry-smiling-silver.webp"
            side="left"
            autoFlipDelay={2900}
          />
          <EarringCard
            character="flower-holding blueberry"
            drawing="blueberry-flower.webp"
            mockup="blueberry-flower-silver.webp"
            side="right"
            autoFlipDelay={3050}
          />
        </figure>
        <div className="birthday-details">
          <h3>Custom blueberry earrings</h3>
        </div>
      </div>
    )
  }

  return (
    <div className="birthday-scene" key="blueberries">
      <figure className="birthday-theater birthday-theater--blueberries">
        <div className="birthday-paper-hill birthday-paper-hill--back" aria-hidden="true" />
        <div className="birthday-paper-hill birthday-paper-hill--front" aria-hidden="true" />
        <img
          className="birthday-pair"
          src={`${artwork}birthday/blueberry-pair.webp`}
          alt="The original artwork of two blueberries, one with closed smiling eyes and one holding a white flower"
          width="353"
          height="221"
        />
        <div className="birthday-sprig birthday-sprig--left" aria-hidden="true"><i /><i /><i /></div>
        <div className="birthday-sprig birthday-sprig--right" aria-hidden="true"><i /><i /><i /></div>
      </figure>
    </div>
  )
}
