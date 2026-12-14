import React from 'react'
import './Anniversary.css'

const art = `${import.meta.env.BASE_URL}art/anniversary/`

export default function Anniversary({ stage = 0 }) {
  if (stage === 1) {
    return (
      <div className="anniversary-scene" key="tagus">
        <figure className="anniversary-theater anniversary-theater--estuary">
          <img
            className="anniversary-estuary"
            src={import.meta.env.BASE_URL + "art/generated/tagus-estuary.webp"}
            alt="A small boat and wading birds in a cut-paper scene of the Tagus Estuary"
          />
          <div className="anniversary-reeds anniversary-reeds--left" aria-hidden="true" />
          <div className="anniversary-reeds anniversary-reeds--right" aria-hidden="true" />
        </figure>
        <div className="anniversary-details">
          <h3>Birdwatching in the Tagus Estuary</h3>
          <p>Private three-hour boat trip for two</p>
          <p><time dateTime="2027-02-07T10:00:00+00:00">February 7, 2027 · 10 AM Lisbon time</time></p>
          <p className="anniversary-tour-note">We’ll head into the reserve with Carlos Cera, a local guide who grew up along the Tagus, and see what birds are out that morning.</p>
          <a href="https://www.seabookings.com/experience/lisbon-birdwatching-boat-tour-on-tagus-natural-reserve/" target="_blank" rel="noreferrer">
            View the birding trip <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    )
  }

  if (stage === 2) {
    return (
      <div className="anniversary-scene" key="dinner">
        <figure className="anniversary-theater anniversary-theater--dinner">
          <img
            className="anniversary-dinner-art"
            src={`${art}lisbon-dinner.webp`}
            alt="A candlelit table set for two, framed by a paper arch looking onto Lisbon at night"
          />
          <div className="anniversary-window-edge anniversary-window-edge--left" aria-hidden="true" />
          <div className="anniversary-window-edge anniversary-window-edge--right" aria-hidden="true" />
        </figure>
        <div className="anniversary-details">
          <h3>Bistro 100 Maneiras</h3>
          <p>Dinner for two in Lisbon</p>
          <p><time dateTime="2027-02-07T20:00:00+00:00">February 7, 2027 · 8 PM Lisbon time</time></p>
          <a href="https://100maneiras.com/en/bistro/" target="_blank" rel="noreferrer">
            Visit the bistro <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="anniversary-scene" key="bouquet">
      <div className="anniversary-theater anniversary-theater--bouquet">
        <div className="anniversary-paper" aria-hidden="true" />
        <h3 className="anniversary-greeting">Happy two years,<br /><em>Lauren</em></h3>
        <img
          className="anniversary-bouquet"
          src={`${art}anniversary-bouquet.webp`}
          alt="Red roses and carnations in a clear vase tied with a red ribbon"
          width="295"
          height="344"
        />
        <div className="anniversary-petal anniversary-petal--one" aria-hidden="true" />
        <div className="anniversary-petal anniversary-petal--two" aria-hidden="true" />
        <div className="anniversary-petal anniversary-petal--three" aria-hidden="true" />
      </div>
    </div>
  )
}
