import SectionTitle from './SectionTitle'

const courses = [
  'Програмування скриптовими мовами',
  'Бази даних та знань',
  'Нормативно-правове забезпечення та міжнародні стандарти кібербезпеки',
]

function Education() {
  return (
    <section id="education">
      <SectionTitle>Освіта</SectionTitle>
      <article className="rounded-xl border border-slate-600 bg-slate-700/30 p-4">
        <h3 className="text-lg font-semibold text-white">
          Кібербезпека (бакалаврський рівень)
        </h3>
        <p className="mt-1 text-indigo-300">
          Національний університет «Львівська політехніка»
        </p>
        <p className="mt-3 text-slate-300">Основні дисципліни:</p>
        <ul className="mt-1 list-disc space-y-1 pl-6 text-slate-300">
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </article>
    </section>
  )
}

export default Education
