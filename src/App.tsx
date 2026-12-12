import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/site/Nav'
import Hero from './components/site/Hero'
import About from './components/site/About'
import Ai from './components/site/Ai'
import Fit from './components/site/Fit'
import ProjectsTeaser from './components/site/ProjectsTeaser'
import Experience from './components/site/Experience'
import Practice from './components/site/Practice'
import Contact from './components/site/Contact'
import Footer from './components/site/Footer'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'

// Homepage order: intro, the short pitch, how I use AI, the top three
// projects, the role picker, experience, my consulting practice, then contact.
// The AI work and the builds come first because that is what an AI-role
// recruiter is looking for. The detail lives on /about and /projects.
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Ai />
      <ProjectsTeaser />
      <Fit />
      <Experience />
      <Practice />
      <Contact />
    </>
  )
}

// Three pages share the same nav and footer: the homepage (/), the long
// About page (/about) and every project (/projects).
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
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  )
}
