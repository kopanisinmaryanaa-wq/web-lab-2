import SectionTitle from './SectionTitle'

function About() {
  return (
    <section id="about">
      <SectionTitle>Про себе</SectionTitle>
      <p className="rounded-xl border border-slate-600 bg-slate-700/30 p-4 text-slate-200">
        Студентка спеціальності «Кібербезпека та захист інформації». Займаюся
        аналізом мережевого трафіку, аудитом безпеки системи та розробкою
        захищеного програмного забезпечення на Python і C#.
      </p>
    </section>
  )
}

export default About
