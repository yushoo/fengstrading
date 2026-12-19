import { useState, useEffect } from 'react'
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

const BANNER_HEIGHT = 36

function App() {
  const [bannerVisible, setBannerVisible] = useState(true)
  const headerHeight = 80 + (bannerVisible ? BANNER_HEIGHT : 0)

  return (
    <Router>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}>
        {bannerVisible && (
          <div style={{
            background: 'var(--amber-light, #fef3cd)',
            borderBottom: '1.5px solid var(--amber, #e8a840)',
            color: 'var(--sienna, #7a3a1a)',
            textAlign: 'center',
            padding: '0.55rem 1rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: `${BANNER_HEIGHT}px`,
            position: 'relative',
          }} className="site-banner">
            <span className="site-banner-text site-banner-full">🌱 Small family business since 2000. We&apos;re building this website ourselves, one piece at a time. (Updated {__LAST_UPDATED__})</span>
            <span className="site-banner-text site-banner-short">🌱 Small family business, growing online</span>
            <button
              onClick={() => setBannerVisible(false)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
                color: 'var(--sienna, #7a3a1a)',
                lineHeight: 1,
                padding: '0 0.25rem',
                position: 'absolute',
                right: '1rem',
              }}
              aria-label="Dismiss"
            >✕</button>
          </div>
        )}
        <Navbar />
      </div>
      <ScrollToTop />
      <PageTitle />
      <main className="page" style={{ paddingTop: `${headerHeight}px` }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery headerHeight={headerHeight} />} />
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
