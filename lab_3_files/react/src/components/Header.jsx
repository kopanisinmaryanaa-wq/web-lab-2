function Header({ name, position, email, github }) {
  return (
    <header className="border-b border-slate-700 pb-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {name}
      </h1>
      <p className="mt-2 text-lg font-semibold text-indigo-400">{position}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
        <span>
          Email:{' '}
          <a href={`mailto:${email}`} className="text-indigo-400 hover:underline">
            {email}
          </a>
        </span>
        <span>
          GitHub:{' '}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
          >
            {github.replace('https://', '')}
          </a>
        </span>
      </div>
    </header>
  )
}

export default Header
