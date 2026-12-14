import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import GoaVillas from './pages/GoaVillas'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import StickyContact from './components/shared/StickyContact'
import ScrollToTop from './components/shared/ScrollToTop'

// The ad landing page has its own WhatsApp bar, so it skips the global Contact button.
function GlobalContact() {
  const { pathname } = useLocation()
  return pathname.startsWith('/goa-villas') ? null : <StickyContact />
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/goa-villas" element={<GoaVillas />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
      <GlobalContact />
    </BrowserRouter>
  )
}
