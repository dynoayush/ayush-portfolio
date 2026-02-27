import { useEffect, useState } from "react"

function Navbar() {
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const sectionIds = ["home", "tech-stack", "about", "projects", "contact"]

    const handleScroll = () => {
      const offset = 160
      const scrollY = window.scrollY

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(sectionIds[i])
        if (!section) {
          continue
        }

        const sectionTop = section.offsetTop - offset
        const sectionBottom = section.offsetTop + section.offsetHeight - offset

        if (scrollY >= sectionTop && scrollY < sectionBottom) {
          setActiveSection(sectionIds[i])
          return
        }
      }

      setActiveSection("home")
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="navbar">
      <div className="logo">~$ whoami</div>
      <div className="nav-links">
        <a href="#home" className={activeSection === "home" ? "active" : ""}>
          Home
        </a>
        <a href="#tech-stack" className={activeSection === "tech-stack" ? "active" : ""}>
          Tech Stack
        </a>
        <a href="#about" className={activeSection === "about" ? "active" : ""}>
          About
        </a>
        <a href="#projects" className={activeSection === "projects" ? "active" : ""}>
          Projects
        </a>
        <a href="#contact" className={activeSection === "contact" ? "active" : ""}>
          Contact
        </a>
      </div>
    </nav>
  )
}

export default Navbar
