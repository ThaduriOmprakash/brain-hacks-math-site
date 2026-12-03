import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Tricks from './pages/Tricks.jsx'
import Cheatsheets from './pages/Cheatsheets.jsx'
import HandwrittenPdfs from './pages/HandwrittenPdfs.jsx'
import TrickDetail from './pages/TrickDetail.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Quiz from './pages/Quiz.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import Science from './pages/Science.jsx'
import Purchase from './pages/Purchase.jsx'
import ProductDetail from './pages/ProductDetail.jsx'

export default function App() {
  useEffect(() => {
    const blockBrowserActions = (event) => {
      const key = event.key.toLowerCase()
      const modified = event.ctrlKey || event.metaKey

      if (
        event.type === 'contextmenu' ||
        event.type === 'copy' ||
        event.type === 'cut' ||
        event.type === 'dragstart' ||
        event.key === 'PrintScreen' ||
        (modified && ['c', 's', 'u', 'p'].includes(key))
      ) {
        event.preventDefault()
      }
    }

    document.addEventListener('contextmenu', blockBrowserActions)
    document.addEventListener('copy', blockBrowserActions)
    document.addEventListener('cut', blockBrowserActions)
    document.addEventListener('dragstart', blockBrowserActions)
    document.addEventListener('keydown', blockBrowserActions)

    return () => {
      document.removeEventListener('contextmenu', blockBrowserActions)
      document.removeEventListener('copy', blockBrowserActions)
      document.removeEventListener('cut', blockBrowserActions)
      document.removeEventListener('dragstart', blockBrowserActions)
      document.removeEventListener('keydown', blockBrowserActions)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col content-protected">
      <Navbar />
      <ScrollReveal>
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tricks" element={<Tricks />} />
            <Route path="/cheatsheets" element={<Cheatsheets />} />
            <Route path="/handwritten-pdfs" element={<HandwrittenPdfs />} />
            <Route path="/tricks/:category/:trick" element={<TrickDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/science" element={<Science />} />
            <Route path="/purchase" element={<Purchase />} />
            <Route path="/purchase/:slug" element={<ProductDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </ScrollReveal>
      <Footer />
    </div>
  )
}
