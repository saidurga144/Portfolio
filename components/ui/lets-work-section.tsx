"use client"

import { useEffect, useState } from "react"

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="lets-work__icon">
      <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="lets-work__icon">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function LetsWorkTogether() {
  const [started, setStarted] = useState(false)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    if (!started) return
    const timer = window.setTimeout(() => setComplete(true), 420)
    return () => window.clearTimeout(timer)
  }, [started])

  return (
    <div className="contact-hero lets-work-hero">
      <div className="lets-work">
        <div
          className={`lets-work__intro${started ? " is-leaving" : ""}`}
          aria-hidden={started}
        >
          <div className="lets-work__availability">
            <span className="lets-work__availability-dot" aria-hidden="true" />
            Available for opportunities
          </div>

          <button
            className="lets-work__trigger"
            type="button"
            onClick={() => setStarted(true)}
            disabled={started}
            aria-label="Start a conversation with Sai Kumar"
          >
            <h2 className="lets-work__headline" id="contact-title">
              <span>Let’s work</span>
              <span className="lets-work__headline-muted">together</span>
            </h2>
            <span className="lets-work__orb" aria-hidden="true">
              <ArrowIcon diagonal />
            </span>
          </button>

          <p className="lets-work__description">
            Open to SOC Analyst, Cybersecurity, and Software Development opportunities.
          </p>
          <span className="lets-work__email">saikumard912@gmail.com</span>
        </div>

        <div
          className={`lets-work__success${complete ? " is-visible" : ""}`}
          aria-hidden={!complete}
          aria-live="polite"
        >
          <span className="lets-work__success-kicker">Perfect</span>
          <h2>Let’s talk.</h2>
          <p>Tell me what you’re building or the opportunity you have in mind.</p>
          <a
            className="lets-work__email-button"
            href="mailto:saikumard912@gmail.com?subject=Let%E2%80%99s%20work%20together"
            tabIndex={complete ? 0 : -1}
          >
            Send me an email
            <span className="lets-work__email-arrow"><ArrowIcon diagonal /></span>
          </a>
          <span className="lets-work__success-note">saikumard912@gmail.com</span>
        </div>
      </div>
    </div>
  )
}
