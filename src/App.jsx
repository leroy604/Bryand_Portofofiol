import { useState, useEffect } from "react"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Certifications from "./components/Certifications"
import Footer from "./components/Footer"

function App() {

  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {

    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

  }, [darkMode])

  return (
    <div className={`${darkMode ? "dark bg-black text-white" : "bg-slate-50 text-slate-900"} min-h-screen transition duration-500`}>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Hero />

      <About darkMode={darkMode} />

      <Projects darkMode={darkMode} />

      <Certifications />

      <Contact darkMode={darkMode} />
      <Footer />
    </div>
  )
}

export default App