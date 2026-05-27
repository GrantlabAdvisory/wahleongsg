import { Menu, Send, X } from 'lucide-react'
import { useState } from 'react'
import { company } from '../config/company'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Feedback', href: '#feedback' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#eadfca] bg-[#fffaf0]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex min-w-0 items-center gap-3 text-[#25170f]"
          onClick={closeMenu}
        >
          <img
            src={company.logoSrc}
            alt={`${company.name} logo`}
            className="h-14 w-14 shrink-0 rounded-md border border-[#eadfca] bg-white object-contain p-1"
          />
          <span className="max-w-[14rem] text-sm font-semibold leading-tight tracking-wide sm:max-w-none sm:text-base">
            {company.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4c3525] transition hover:text-[#9b712f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8872c]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#3c281a] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3c281a]/10 transition hover:bg-[#2d1d13] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8872c]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Enquire Now
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#eadfca] bg-white text-[#2d2017] shadow-sm lg:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-[#eadfca] bg-[#fffaf0] px-5 py-4 shadow-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm font-semibold text-[#3c281a] hover:bg-[#f3ead8]"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#3c281a] px-5 py-3 text-sm font-semibold text-white"
              onClick={closeMenu}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Enquire Now
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

export default Header
