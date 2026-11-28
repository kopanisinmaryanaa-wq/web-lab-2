import SectionTitle from './SectionTitle'

function Contacts({ email, github, city }) {
  return (
    <section id="contacts">
      <SectionTitle>Контакти</SectionTitle>
      <div className="space-y-1 text-slate-300">
        <p>
          Електронна пошта:{' '}
          <a href={`mailto:${email}`} className="text-indigo-400 hover:underline">
            {email}
          </a>
        </p>
        <p>
          GitHub:{' '}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
          >
            {github.replace('https://', '')}
          </a>
        </p>
        <p>Місто: {city}</p>
      </div>
    </section>
  )
}

export default Contacts
