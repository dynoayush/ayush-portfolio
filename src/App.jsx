import { useEffect, useState } from "react"
import { Routes, Route, useLocation } from "react-router-dom"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import TechStackPreview from "./components/TechStackPreview"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import FullTechStack from "./pages/FullTechStack"

const welcomeMessages = [
  "Welcome",
  "Namaste",
  "Hola",
  "Bonjour",
  "Ciao",
  "Konnichiwa",
  "Marhaba",
  "Salaam",
  "Hallo",
  "Ola",
]

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TechStackPreview />
      <About />
      <Projects />
      <Contact />
    </>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [welcomeIndex, setWelcomeIndex] = useState(0)

  useEffect(() => {
    let rafId = null

    const updateScroll = () => {
      if (rafId !== null) {
        return
      }

      rafId = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`)
        rafId = null
      })
    }

    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", updateScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  useEffect(() => {
    if (!showIntro) {
      return undefined
    }

    const rotationInterval = setInterval(() => {
      setWelcomeIndex((prev) => (prev + 1) % welcomeMessages.length)
    }, 350)

    const introTimeout = setTimeout(() => {
      setShowIntro(false)
    }, 3500)

    return () => {
      clearInterval(rotationInterval)
      clearTimeout(introTimeout)
    }
  }, [showIntro])

  if (showIntro) {
    return (
      <div className="portfolio-intro">
        <p key={welcomeIndex} className="portfolio-intro-text">
          {welcomeMessages[welcomeIndex]}
        </p>
        <button
          type="button"
          className="portfolio-intro-skip"
          onClick={() => setShowIntro(false)}
        >
          Skip
        </button>
      </div>
    )
  }

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/full-tech-stack" element={<FullTechStack />} />
      </Routes>
    </>
  )
}

export default App
