import { useEffect, useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Reviews from './components/Reviews'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'

const DAY_START_HOUR = 7
const NIGHT_START_HOUR = 21

function getThemeByTime(date = new Date()) {
  const hours = date.getHours()
  return hours >= DAY_START_HOUR && hours < NIGHT_START_HOUR ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState('light')

  // Автоматичний вибір теми за часом доби при початковому завантаженні
  useEffect(() => {
    setTheme(getThemeByTime())
  }, [])

  // Застосування CSS-класу до <body>
  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark')
  }, [theme])

  // Ручне перемикання
  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <div>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <About />
        <Education />
        <Experience />
        <Reviews />
        <Skills />
        <Contacts />
      </main>
      <Footer />
      <ContactForm />
    </div>
  )
}

export default App
