import { useEffect, useState } from 'react'
import { QuoteContext } from './quote.js'
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import FoxitPage from './pages/FoxitPage.jsx'
import MekkoPage from './pages/MekkoPage.jsx'
import EfficientElementsPage from './pages/EfficientElementsPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import PartnerPage from './pages/PartnerPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { PRODUCTS } from './products.js'
import NotFound from './pages/NotFound.jsx'
import useReveal from './useReveal.js'
import useSpotlight from './useSpotlight.js'
import { LangProvider, useLang, usePageMeta } from './i18n.jsx'
import { LANGS, localize } from './seo.js'


// Scrolls to #section after navigation (also across pages), otherwise to the top.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // The target may not be rendered yet right after a page change: retry briefly.
    let tries = 0
    let timer
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: tries ? 'auto' : 'smooth' })
      else if (tries++ < 20) timer = setTimeout(go, 50)
    }
    go()
    return () => clearTimeout(timer)
  }, [pathname, hash])
  return null
}

// Email links (mailto:) open the mail app, which can take a few seconds to appear — and every
// extra click meanwhile opens another new message. Ignore repeat clicks for 3 seconds.
function useMailtoGuard() {
  useEffect(() => {
    let last = 0
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="mailto:"]')
      if (!a) return
      const now = Date.now()
      if (now - last < 3000) e.preventDefault()
      else last = now
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
}

function Layout() {
  useMailtoGuard()
  useReveal()
  useSpotlight()
  usePageMeta()
  const lang = useLang()
  const navigate = useNavigate()
  const [quote, setQuote] = useState({ items: {}, perpetual: false })

  const addToQuote = (products, opts = {}) => {
    setQuote((q) => {
      const items = { ...q.items }
      products.forEach((p) => {
        if (!items[p]) items[p] = 1
      })
      const perpetual = opts.perpetual === undefined ? q.perpetual : opts.perpetual
      return { ...q, items, perpetual }
    })
    navigate(localize('/contact', lang) + '#quote')
  }

  return (
    <QuoteContext.Provider value={{ quote, setQuote, addToQuote }}>
      <ScrollManager />
      <Header />
      <main id="main">
        <Routes>
          {LANGS.filter((l) => l !== 'en').map((l) => (
            <Route key={l} path={`/${l}/*`} element={<PageRoutes />} />
          ))}
          <Route path="/*" element={<PageRoutes />} />
        </Routes>
      </main>
      <Footer />
    </QuoteContext.Provider>
  )
}

// Same pages under / (English) and /de, /fr, /es, /nl, /it, /pl (see LANGS in seo.js). The layout stays mounted when the
// language changes, so a quote in progress is kept.
function PageRoutes() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="foxit" element={<FoxitPage />} />
      <Route path="mekko-graphics" element={<MekkoPage />} />
      <Route path="efficient-elements" element={<EfficientElementsPage />} />
      <Route path="products" element={<ProductsPage />} />
      {PRODUCTS.map((p) => (
        <Route key={p.slug} path={p.slug} element={<ProductPage key={p.slug} slug={p.slug} />} />
      ))}
      <Route path="about" element={<AboutPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="partners" element={<PartnerPage />} />
      <Route path="privacy-policy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <Layout />
      </LangProvider>
    </BrowserRouter>
  )
}
