import { useEffect, useRef, useState } from 'react'
import './App.css'

/* =========================================
   01. BOTANICAL DATABASE
========================================= */

const flowers = [
  {
    name: 'ROSE',
    scientific: 'Rosa',
    family: 'Rosaceae',
    color: 'CRIMSON',
    season: 'SPRING — SUMMER',
    image: `${import.meta.env.BASE_URL}images/Rose_Blossom_Closeup.jpg`,
    message: 'I love you.',
  },
  {
    name: 'ORCHID',
    scientific: 'Orchidaceae',
    family: 'Orchidaceae',
    color: 'VIOLET',
    season: 'YEAR-ROUND',
    image: `${import.meta.env.BASE_URL}images/Ban_Ki-Moon_Orchid_Flower.jpg`,
    message: 'You are rare and refined.',
  },
  {
    name: 'DAISY',
    scientific: 'Bellis perennis',
    family: 'Asteraceae',
    color: 'WHITE',
    season: 'SPRING — AUTUMN',
    image: `${import.meta.env.BASE_URL}images/Pâquerette_(Bellis_perennis).jpg`,
    message: 'My intentions are sincere.',
  },
  {
    name: 'LOTUS',
    scientific: 'Nelumbo nucifera',
    family: 'Nelumbonaceae',
    color: 'PALE PINK',
    season: 'SUMMER',
    image: `${import.meta.env.BASE_URL}images/Nelumno_nucifera_open_flower.jpg`,
    message: 'Let the past be forgotten.',
  },
  {
    name: 'QUEEN OF THE NIGHT',
    scientific: 'Epiphyllum oxypetalum',
    family: 'Cactaceae',
    color: 'WHITE',
    season: 'SUMMER — AUTUMN',
    image: `${import.meta.env.BASE_URL}images/Flower_Queen_Of_The_Night__Epiphyllum_Oxypetalum_.jpg`,
    message: 'Hour.',
  },
  {
    name: 'CHERRY BLOSSOMS',
    scientific: 'Prunus serrulata',
    family: 'Rosaceae',
    color: 'PALE PINK',
    season: 'SPRING',
    image: `${import.meta.env.BASE_URL}images/Cherry_Blossoms_in_Helsinki_Finland_2026_02.jpg`,
    message: 'Let us meet.',
  },
  {
    name: 'GARDENIAS',
    scientific: 'Gardenia jasminoides',
    family: 'Rubiaceae',
    color: 'WHITE',
    season: 'SPRING — SUMMER',
    image: `${import.meta.env.BASE_URL}images/Gardenia_Jasminoides_Flower.jpg`,
    message: 'Garden.',
  },
  {
    name: 'NIGHT BLOOMING JASMINE',
    scientific: 'Cestrum nocturnum',
    family: 'Solanaceae',
    color: 'WHITE',
    season: 'SUMMER — AUTUMN',
    image: `${import.meta.env.BASE_URL}images/Night-blooming_jasmine_(Cestrum_nocturnum_).jpg`,
    message: 'Midnight.',
  },
]

/* =========================================
   02. MAIN APPLICATION
========================================= */

function App() {

  /* =====================================
     BOTANICAL SEARCH
  ===================================== */

  const [search, setSearch] = useState('')

  const filteredFlowers = flowers.filter((flower) =>
    `${flower.name} ${flower.scientific} ${flower.family}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  /* =====================================
     JSX
  ===================================== */

  return (
    <div className="site">

      {/* =====================================
          HEADER / NAVIGATION
      ===================================== */}

      <header className="header">

        <div className="header-left">

          <a href="#top" className="logo">
            221B
          </a>

          <span className="header-divider"></span>

          <span className="header-label">
            BOTANICAL ARCHIVE
          </span>

        </div>

        <nav
          className="header-nav"
          aria-label="Main navigation"
        >

          <a href="#archive">ARCHIVE</a>
          <a href="#about">ABOUT</a>

        </nav>

      </header>

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <main id="top">

        {/* =====================================
            01 / HERO
        ===================================== */}

        <section className="hero">

          <div className="hero-label">
            <span>221B / BOTANICAL ARCHIVE</span>
            <span>VOL. 001 — EST. 2026</span>
          </div>

          <h1>
            THE
            <br />
            <em>GARDEN.</em>
          </h1>

          <p className="hero-text">
            An archival collection documenting flowers,
            their botanical characteristics, histories,
            symbolism, and the messages they carry.
          </p>

          <div className="hero-line"></div>

          <div className="hero-meta">
            <span>ARCHIVE STATUS</span>
            <strong>ACTIVE</strong>
          </div>

          <div className="hero-meta">
            <span>BOTANICAL RECORDS</span>
            <strong>
              {String(flowers.length).padStart(3, '0')}
            </strong>
          </div>

        </section>

        {/* =====================================
            02 / BOTANICAL ARCHIVE
        ===================================== */}

        <section className="archive" id="archive">

          <div className="section-heading">
            <span>01 / BOTANICAL</span>
            <span>FIELD RECORDS</span>
          </div>

          {/* SEARCH */}

          <div className="search-box">

            <span>SEARCH /</span>

            <input
              type="search"
              aria-label="Search botanical records"
              placeholder="Enter flower, genus, or family..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

          {/* FLOWER RECORDS */}

          <div className="flower-grid">

            {filteredFlowers.map((flower) => (

              <article
                className="flower-card"
                key={flower.name}
              >

                {/* RECORD NUMBER */}

                <div className="card-number">
                  RECORD / {String(
                    flowers.indexOf(flower) + 1
                  ).padStart(3, '0')}
                </div>

                {/* FLOWER MAIN CONTENT */}

                <div className="card-main">

                  <img
                    className="flower-image"
                    src={flower.image}
                    alt={flower.name}
                    loading="lazy"
                  />

                  <div className="flower-title">

                    <h2>{flower.name}</h2>

                    <p className="scientific">
                      {flower.scientific}
                    </p>

                  </div>

                  {/* FLOWER MESSAGE */}

                  <div className="flower-message">

                    <span>INTENDED MESSAGE</span>

                    <p>
                      “{flower.message}”
                    </p>

                  </div>

                </div>

                {/* FLOWER DETAILS */}

                <div className="card-details">

                  <div>
                    <span>FAMILY</span>
                    <strong>{flower.family}</strong>
                  </div>

                  <div>
                    <span>COLOUR</span>
                    <strong>{flower.color}</strong>
                  </div>

                  <div>
                    <span>BLOOM</span>
                    <strong>{flower.season}</strong>
                  </div>

                </div>

                <div className="card-arrow">
                  ↗
                </div>

              </article>

            ))}

            {/* NO SEARCH RESULTS */}

            {filteredFlowers.length === 0 && (

              <div className="empty-results">
                NO MATCHING RECORDS FOUND.
              </div>

            )}

          </div>

        </section>

        {/* =====================================
            03 / ABOUT / METHOD
        ===================================== */}

        <section className="about" id="about">

          <div className="section-heading">
            <span>02 / METHOD</span>
            <span>FIELD NOTES</span>
          </div>

          <div className="about-content">

            <h2>
              Nothing is
              <br />
              merely ornamental.
            </h2>

            <p>
              The archive documents the details others overlook:
              structure, history, symbolism, classifications,
              and the hidden languages used to communicate.

              Every flower carries its own identity,
              history, and meaning.
            </p>

          </div>

        </section>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer>

        <span>221B BOTANICAL ARCHIVE</span>

        <span>EST. 2026</span>

      </footer>

    </div>
  )
}

export default App
