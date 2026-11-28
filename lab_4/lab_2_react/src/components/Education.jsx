const courses = [
  'Програмування скриптовими мовами',
  'Бази даних та знань',
  'Нормативно-правове забезпечення та міжнародні стандарти кібербезпеки',
]

function Education() {
  return (
    <section id="education">
      <h2>Освіта</h2>
      <article>
        <h3>Кібербезпека (бакалаврський рівень)</h3>
        <p>Заклад вищої освіти, м. Львів</p>
        <p>Основні дисципліни:</p>
        <ul>
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </article>
    </section>
  )
}

export default Education
