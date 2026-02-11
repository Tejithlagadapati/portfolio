import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About title="About Me" description="I am a B.Tech CSE student passionate about building clean and simple web applications using modern technologies like React." />
      <Skills />
      <Projects />
      <Contact />
      <Footer/>
    </div>


  )
}

export default App
