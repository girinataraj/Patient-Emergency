import './App.css'

function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero__content">
          <p className="hero__badge">Emergency Response</p>
          <h1 className="hero__title">Patient Emergency Page</h1>
          <p className="hero__subtitle">
            Tap a contact to call immediately. Use the alert button to reach the
            ambulance line.
          </p>
          <div className="hero__actions">
            <a className="cta" href="tel:9965413137">
              Alert Ambulence
            </a>
            <a className="secondary" href="#locations">
              View Locations
            </a>
          </div>
        </div>
        <div className="hero__panel">
          <div className="panel__title">Emergency Contact Numbers</div>
          <div className="contact-list">
            <a className="contact" href="tel:8072318162">
              <div className="contact__name">Yuvan</div>
              <div className="contact__number">8072318162</div>
              <div className="contact__hint">Tap to call</div>
            </a>
            <a className="contact" href="tel:6379988769">
              <div className="contact__name">Valarmathi</div>
              <div className="contact__number">6379988769</div>
              <div className="contact__hint">Tap to call</div>
            </a>
          </div>
        </div>
      </header>

        <section className="section" aria-labelledby="safety-video">
          <div className="section__header">
            <h2 className="section__title" id="safety-video">
              Emergency Guidance Video
            </h2>
            <p className="section__subtitle">
              Keep calm and follow these steps while help is on the way.
            </p>
          </div>
          <div className="video">
            <iframe
              src="https://www.youtube.com/embed/2PngCv7NjaI?loop=1&playlist=2PngCv7NjaI"
              title="Emergency guidance"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </section>

      <main className="content">
        <section className="section" aria-labelledby="locations" id="locations">
          <div className="section__header">
            <h2 className="section__title">Locations</h2>
            <p className="section__subtitle">
              Provide patient location quickly to responders. Update as needed.
            </p>
          </div>
          <div className="locations">
            <a
              className="location-card"
              href="https://maps.app.goo.gl/xXs3oVT5YVv5sc8H7"
              target="_blank"
              rel="noreferrer"
            >
              <h3 className="location-card__title">Home</h3>
              <p className="location-card__text">
                Nandha Engineering College, Erode, Tamil Nadu
              </p>
              <span className="location-card__link">Open in Maps</span>
            </a>
            <a
              className="location-card"
              href="https://www.google.com/maps/search/clinics+near+me"
              target="_blank"
              rel="noreferrer"
            >
              <h3 className="location-card__title">Nearest Clinic</h3>
              <p className="location-card__text">Search clinics near you.</p>
              <span className="location-card__link">Open in Maps</span>
            </a>
            <a
              className="location-card"
              href="https://maps.google.com/?q=LifeLine%20Hospital%20Chennai"
              target="_blank"
              rel="noreferrer"
            >
              <h3 className="location-card__title">Emergency Hospital</h3>
              <p className="location-card__text">
                LifeLine Hospital, 88 Health Avenue, Chennai
              </p>
              <span className="location-card__link">Open in Maps</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
