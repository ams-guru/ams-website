
import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'

const subjects = [
  {
    number: '01',
    name: 'Mathematics',
    description: 'Building strong foundations and developing advanced problem-solving skills.',
    grades: 'Grades 8–12',
  },
  {
    number: '02',
    name: 'Physical Sciences',
    description: 'Developing scientific understanding through clear explanations and practical application.',
    grades: 'Grades 8–12',
  },
  {
    number: '03',
    name: 'Life Sciences',
    description: 'Making biological concepts easier to understand through structured learning.',
    grades: 'Grades 8–12',
  },
  {
    number: '04',
    name: 'Economics',
    description: 'Strengthening analytical thinking and understanding economic principles.',
    grades: 'Grades 10–12',
  },
  {
    number: '05',
    name: 'Business Studies',
    description: 'Building knowledge of business operations, management and the world of commerce.',
    grades: 'Grades 10–12',
  },
  {
    number: '06',
    name: 'Accounting',
    description: 'Developing financial literacy, accuracy and confidence in accounting principles.',
    grades: 'Grades 10–12',
  },
]

function ArrowIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 19L19 5M8 5H19V16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  const navigation = [
    { number: '01', label: 'Home', path: '/' },
    { number: '02', label: 'About AMS', path: '/about' },
    { number: '03', label: 'Our Programmes', path: '/programmes' },
    { number: '04', label: 'Beyond Academics', path: '/beyond-academics' },
    { number: '05', label: 'Get in Touch', path: '/contact' },
  ]

  return (
    <nav className={`navbar ${menuOpen ? 'menu-is-open' : ''}`}>
      <Link to="/" className="logo" onClick={closeMenu}>
        <img
          src="/ams-logo.png"
          alt="Amalgamated Minds of Science"
          className="logo-image"
        />
        <span className="logo-name">
          AMALGAMATED MINDS OF SCIENCE
        </span>
      </Link>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        className={`nav-menu ${menuOpen ? 'nav-menu-open' : ''}`}
        id="main-navigation"
      >
        <div className="nav-links">
          {navigation.map((item) => (
            <Link
              key={item.number}
              to={item.path}
              onClick={closeMenu}
              className={location.pathname === item.path ? 'active-link' : ''}
            >
              <span className="nav-number">{item.number}</span>
              {item.label}
            </Link>
          ))}
        </div>

        <Link to="/contact" className="nav-button" onClick={closeMenu}>
          Enquire Now
          <ArrowIcon className="button-arrow" />
        </Link>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="logo footer-logo">
        <img
          src="/ams-logo.png"
          alt="Amalgamated Minds of Science"
          className="logo-image"
        />

        <span className="logo-name">
          AMALGAMATED MINDS OF SCIENCE
        </span>
      </Link>

      <p>Empowering minds. Building futures.</p>

      <span>
        © {new Date().getFullYear()} AMS. All rights reserved.
      </span>
    </footer>
  )
}

// HOME PAGE
function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-dot"></span>
            LEARNING WITH PURPOSE. GROWING WITH CONFIDENCE.
          </span>

          <h1>
            Unlocking potential.
            <br />
            <span>Building futures.</span>
          </h1>

          <p className="hero-description">
            At AMS, we believe every learner has the potential to excel.
            Through personalised tutoring, dedicated educators and a
            commitment to excellence, we make meaningful learning possible.
          </p>

          <div className="hero-actions">
            <Link to="/programmes" className="primary-button">
              Explore our programmes
              <ArrowIcon className="button-arrow" />
            </Link>

            <Link to="/about" className="secondary-button">
              Discover AMS
              <ArrowIcon className="button-arrow" />
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-line"></span>
            EMPOWERING THE NEXT GENERATION THROUGH EDUCATION.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-center">
            <img
              src="/ams-logo.png"
              alt="AMS scientific brain and atom logo"
              className="hero-logo"
            />
            <p className="hero-tagline">EST. 2025</p>
          </div>
        </div>
      </section>
    </main>
  )
}

// OUR PROGRAMMES PAGE
function Programmes() {
  return (
    <main>
      <section className="subjects-section">
        <div className="subjects-heading">
          <div>
            <span className="section-label">01 — WHAT WE OFFER</span>
            <h2>Knowledge across disciplines.</h2>
          </div>

          <p>
            We provide structured academic tutoring across a range of
            disciplines, helping learners strengthen their understanding
            and develop the confidence to excel.
          </p>
        </div>

        <div className="offer-subheading">
          <h3>Academic Tutoring</h3>
          <p>Six disciplines. One commitment to academic excellence.</p>
        </div>

        <div className="subject-grid">
          {subjects.map((subject) => (
            <article className="subject-card" key={subject.number}>
              <div className="subject-number">
                {subject.number}
              </div>

              <div>
                <span className="subject-grade">
                  {subject.grades}
                </span>

                <h3>{subject.name}</h3>

                <p>{subject.description}</p>
              </div>

              <Link
                to="/contact"
                className="subject-link"
                aria-label={`Enquire about ${subject.name}`}
              >
                <ArrowIcon className="card-arrow" />
              </Link>
            </article>
          ))}
        </div>

        <div className="additional-services">
          <div className="offer-subheading">
            <h3>Looking beyond the classroom?</h3>
            <p>
              We also provide guidance to help learners make informed
              decisions about their future.
            </p>
          </div>

          <Link to="/beyond-academics" className="text-link">
            Explore Beyond Academics
            <ArrowIcon className="button-arrow" />
          </Link>
        </div>
      </section>
    </main>
  )
}

// ABOUT AMS PAGE
function About() {
  return (
    <main>
      <section className="about-section">
        <div className="section-heading">
          <span className="section-label">02 — WHO WE ARE</span>

          <h2>
            We don't teach to the limits.
            <span> We teach beyond them.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            Amalgamated Minds of Science is a tutoring initiative committed
            to helping learners develop the knowledge, confidence and
            academic discipline needed to reach their potential.
          </p>

          <p>
            We bring together dedicated tutors and structured learning
            experiences to make quality academic support more accessible.
          </p>
        </div>
      </section>

      <StatementStrip />

      <section className="team-section">
        <div className="team-heading">
          <span className="section-label">03 — LEADERSHIP & OPERATIONS</span>

          <h2>
            The people behind
            <br />
            <span>the AMS vision.</span>
          </h2>

          <p>
            Our leadership team brings together academic direction,
            operational coordination and a shared commitment to
            delivering meaningful educational support.
          </p>
        </div>

        <div className="team-grid">
          <article className="team-card">
            <span className="team-number"> LEADERSHIP</span>

            <div className="team-card-content">
              <h3>Lebohang Koetle</h3>

              <span className="team-role">
                Co-founder & Managing Tutor
              </span>

              <p>
                Oversees the overall direction and management of AMS,
                including academic planning, programme development
                and teaching. Leads Mathematics, Physical Sciences
                and Economics, while ensuring that our academic
                standards and educational vision are upheld.
              </p>
            </div>
          </article>

          <article className="team-card">
            <span className="team-number"> LEADERSHIP</span>

            <div className="team-card-content">
              <h3>Nkosinathi Kgotleng</h3>

              <span className="team-role">
                Co-founder & Senior Tutor
              </span>

              <p>
                Oversees senior tutoring and contributes to academic
                planning, subject delivery and learner development.
                Leads Mathematics and Life Sciences, supporting
                effective teaching practices and maintaining
                high standards of academic instruction.
              </p>
            </div>
          </article>

          <article className="team-card">
            <span className="team-number">OPERATIONS</span>

            <div className="team-card-content">
              <h3>Buhle Dintsi</h3>

              <span className="team-role">
                Academic Operations Coordinator
              </span>

              <p>
                Coordinates the day-to-day academic operations of AMS,
                including tutor and learner communication, scheduling,
                class coordination and administrative support.
                Helps ensure that learning activities run smoothly
                and that learners receive organised academic support.
              </p>
            </div>
          </article>
        </div>

        <div className="team-footer">
          <span className="team-number">
            OUR WIDER TUTORING NETWORK
          </span>

          <h3>Many minds. One shared purpose.</h3>

          <p>
            Beyond our leadership and operations team, AMS works with
            a wide range of dedicated tutors across different academic
            disciplines. Together, they bring diverse knowledge,
            teaching experience and a shared passion for helping
            learners achieve academic excellence.
          </p>
        </div>
      </section>
    </main>
  )
}

// BEYOND ACADEMICS PAGE
function BeyondAcademics() {
  return (
    <main>
      <section className="subjects-section">
        <div className="subjects-heading">
          <div>
            <span className="section-label">04 — BEYOND THE CLASSROOM</span>
            <h2>Preparing learners for what comes next.</h2>
          </div>

          <p>
            Education extends beyond academic performance.
            We help learners think about their future, explore
            opportunities and make informed decisions.
          </p>
        </div>

        <div className="offer-subheading">
          <h3>Guidance and Support</h3>
          <p>
            Practical guidance for the decisions that shape a learner's future.
          </p>
        </div>

        <div className="support-grid">
          <article className="support-card">
            <div className="support-number">01</div>

            <div>
              <h3>Career Guidance</h3>

              <p>
                We help learners explore career interests, understand
                available career pathways and identify opportunities
                aligned with their strengths, interests and aspirations.
              </p>
            </div>

            <Link
              to="/contact"
              className="support-link"
              aria-label="Enquire about career guidance"
            >
              <ArrowIcon className="card-arrow" />
            </Link>
          </article>

          <article className="support-card">
            <div className="support-number">02</div>

            <div>
              <h3>University Application Assistance</h3>

              <p>
                We guide prospective students through the university
                application process, including identifying suitable
                institutions and programmes, understanding admission
                requirements and preparing applications.
              </p>
            </div>

            <Link
              to="/contact"
              className="support-link"
              aria-label="Enquire about university application assistance"
            >
              <ArrowIcon className="card-arrow" />
            </Link>
          </article>
        </div>
      </section>
    </main>
  )
}

// CONTACT PAGE
function Contact() {
  return (
    <main>
      <section className="contact-section">
        <span className="section-label">05 — GET IN TOUCH</span>

        <h2>
          Your academic journey
          <br />
          starts <span>here.</span>
        </h2>

        <p>
          Have a question or ready to get started?
          We'd love to hear from you.
        </p>

        <div className="contact-options-wrapper">
          <details className="contact-dropdown">
            <summary className="primary-button">
              Get in Touch
              <span className="contact-plus">＋</span>
            </summary>

            <div className="contact-options">
              <a href="mailto:amalgamatedmindsofsceince@gmaiil.com">
                <span className="contact-option-number">01</span>

                <span>
                  <strong>Email Us</strong>
                  <small>Send us an email</small>
                </span>

                <ArrowIcon className="contact-arrow" />
              </a>

              <a
                href="https://wa.me/27683133007"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-option-number">02</span>

                <span>
                  <strong>WhatsApp Us</strong>
                  <small>Chat with our team</small>
                </span>

                <ArrowIcon className="contact-arrow" />
              </a>

              <a href="tel:+27683133007">
                <span className="contact-option-number">03</span>

                <span>
                  <strong>Call Us</strong>
                  <small>Speak to our team</small>
                </span>

                <ArrowIcon className="contact-arrow" />
              </a>
            </div>
          </details>
        </div>
      </section>
    </main>
  )
}

// STATEMENT STRIP — USED ON ABOUT AMS ONLY
function StatementStrip() {
  return (
    <section className="intro-strip">
      <p>
        MORE THAN TUTORING. <strong>A FOUNDATION FOR EXCELLENCE.</strong>
      </p>
      <span>EDUCATION WITH DIRECTION</span>
    </section>
  )
}

// MAIN WEBSITE
function App() {
  return (
    <BrowserRouter>
      <div className="website">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/about" element={<About />} />
          <Route path="/beyond-academics" element={<BeyondAcademics />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
