const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Learnings', href: '#learnings' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 bg-[#1b1b1b] border-b border-[#2a2a2a] md:px-12">
      <a href="#home" className="text-xl font-bold uppercase tracking-tight text-[#FDBA1E]">
        AG
      </a>
      <nav className="flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm text-white/90 hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
