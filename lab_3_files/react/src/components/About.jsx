import SectionTitle from './SectionTitle'

function About() {
  return (
    <section id="about">
      <SectionTitle>Про себе</SectionTitle>
      <p className="rounded-xl border border-slate-600 bg-slate-700/30 p-4 text-slate-200">
        Студентка спеціальності «Кібербезпека». Цікавлюся безпечною розробкою,
        базами даних та нормативно-правовим забезпеченням кібербезпеки. Маю
        практичний досвід у Python, SQL та системі контролю версій Git.
      </p>
    </section>
  )
}

export default About
