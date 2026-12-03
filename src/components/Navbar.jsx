import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Button from './ui/Button.jsx'

const links = [
  { to: '/tricks', label: 'Maths' },
  { to: '/science', label: 'Science' },
  { to: '/cheatsheets', label: 'Cheatsheets' },
  { to: '/handwritten-pdfs', label: 'Handwritten PDFs' },
  { to: '/blog', label: 'Blog' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/purchase', label: 'Purchase' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <header className="relative z-20 max-w-5xl mx-auto w-full px-4 sm:px-6 py-5 sm:py-6 lg:flex lg:items-center lg:gap-4">
      <div className="flex items-center justify-between gap-4 lg:flex-1">
      <NavLink to="/" className="flex min-w-0 shrink-0 items-center gap-3">
        <span
          className="grid place-items-center h-11 w-11 rotate-3 border-2 border-pencil rounded-wobbly-sm bg-postit font-heading text-xl"
          aria-hidden="true"
        >
          ∑
        </span>
        <span className="font-heading text-xl sm:text-2xl">Learn Beyond Books</span>
      </NavLink>

      <button
        type="button"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-wobbly-sm border-2 border-pencil bg-white lg:hidden"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="site-navigation"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
      </div>

      <nav
        id="site-navigation"
        className={`${isOpen ? 'flex' : 'hidden'} mt-4 flex-col gap-3 border-t-2 border-dashed border-pencil/30 pt-4 text-lg lg:flex lg:mt-0 lg:shrink-0 lg:border-0 lg:pt-0 lg:flex-row lg:items-center lg:justify-end lg:gap-x-4 xl:gap-x-8 lg:text-base xl:text-lg`}
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={closeMenu}
            className={({ isActive }) =>
              `font-body underline decoration-wavy decoration-2 underline-offset-4 py-1 ${
                isActive ? 'decoration-marker text-marker' : 'decoration-transparent hover:decoration-pencil'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}

        <Button to="/quiz" variant="primary" onClick={closeMenu} className="h-10 px-4 text-base sm:inline-flex">
          Practice now
        </Button>
      </nav>
    </header>
  )
}
