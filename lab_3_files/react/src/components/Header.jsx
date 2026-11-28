const links = [
  { href: '#about', label: 'Про себе' },
  { href: '#education', label: 'Освіта' },
  { href: '#experience', label: 'Досвід' },
  { href: '#skills', label: 'Навички' },
  { href: '#contacts', label: 'Контакти' },
]

function Header({ name, position }) {
  return (
    <header className="border-b border-slate-700 pb-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {name}
      </h1>
      <p className="mt-2 text-lg font-semibold text-indigo-400">{position}</p>
      <nav>
        <ul className="mt-4 flex flex-wrap gap-4 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-slate-300 hover:text-white hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
