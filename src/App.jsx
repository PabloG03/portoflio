import PageWipe from './components/PageWipe'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Work from './sections/Work'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import Experience from './sections/Experience'

export default function App() {
  return (
    <>
      <PageWipe />
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>Pablo García Pérez <i>—</i> Creative developer</span>
        <span>© 2026 · Designed with rhythm</span>
      </footer>
    </>
  )
}
