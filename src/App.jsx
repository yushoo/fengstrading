import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// The first page's title is already in its HTML (see vite.config.js); this keeps
// it right as visitors move between pages.
function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = PAGES[pathname.replace(/\/+$/, '') || '/']
    if (page) document.title = page.title
  }, [pathname])
  return null
}
import './App.css'
import { PAGES } from './pageMeta'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Builder from './pages/Builder'
import NewsEvents from './pages/NewsEvents'
import Shop from './pages/Shop'

const HEADER_HEIGHT = 80

function App() {
  return (
    <Router>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}>
        <Navbar />
      </div>
      <ScrollToTop />
      <PageTitle />
      <main className="page" style={{ paddingTop: `${HEADER_HEIGHT}px` }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery headerHeight={HEADER_HEIGHT} />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/news" element={<NewsEvents />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/builder" element={<Builder />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

export default App
