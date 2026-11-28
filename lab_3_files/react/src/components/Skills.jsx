import SectionTitle from './SectionTitle'

const skillGroups = [
  {
    title: 'Технічні',
    items: ['Python, SQL (MySQL, SQLite)', 'FastAPI', 'HTML, CSS, основи React', 'Git, GitHub'],
  },
  {
    title: 'Стандарти та право',
    items: ['ISO/IEC 27001, NIST CSF, NIS2', 'Будапештська конвенція про кіберзлочинність'],
  },
  {
    title: 'Мови',
    items: ['Українська — рідна', 'Англійська — технічна документація'],
  },
]

function Skills() {
  return (
    <section id="skills">
      <SectionTitle>Навички</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-slate-600 bg-slate-700/40 p-4"
          >
            <h3 className="mb-2 font-semibold text-white">{group.title}</h3>
            <ul className="space-y-1 text-slate-300">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-indigo-400">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
