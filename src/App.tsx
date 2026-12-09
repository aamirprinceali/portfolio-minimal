import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/site/Nav'
import Hero from './components/site/Hero'
import About from './components/site/About'
import Work from './components/site/Work'
import Projects from './components/site/Projects'
import Agents from './components/site/Agents'
import Experience from './components/site/Experience'
import Practice from './components/site/Practice'
import Contact from './components/site/Contact'
import Footer from './components/site/Footer'
import AboutPage from './pages/AboutPage'

// Homepage order: intro, about, experience, the featured builds, the
// compact project and agent lists, the consulting practice, then contact.
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Work />
      <Projects />
      <Agents />
      <Practice />
      <Contact />
    </>
  )
}

// Two pages share the same nav and footer: the homepage (/) and the long
// "More about me" page (/about).
// Native browser scrolling only; no smooth-scroll library or progress bar.
export default function App() {
  // A link like /#experience arrives before the page has drawn that section,
  // so jump to it once after the first render.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  )
}
