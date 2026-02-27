import { useEffect, useState } from "react"

function Hero() {
  const roles = [
    "Python Developer",
    "AI/ML Engineer",
    "Cloud Enthusiast"
  ]

  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    if (charIndex < roles[index].length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + roles[index][charIndex])
        setCharIndex(charIndex + 1)
      }, 70)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setText("")
        setCharIndex(0)
        setIndex((prev) => (prev + 1) % roles.length)
      }, 1500)
      return () => clearTimeout(timeout)
    }
  }, [charIndex, index])

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-intro">Hi, I'm</p>

        <h1 className="hero-title">
          Ayush Majumder
        </h1>

        <div className="hero-typing">
          {text}
          <span className="cursor">|</span>
        </div>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work ↓
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
