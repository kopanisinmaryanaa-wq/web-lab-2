import SectionTitle from './SectionTitle'
import ExperienceItem from './ExperienceItem'

const projects = [
  {
    title: 'Утиліта хешування та перевірки паролів',
    stack: 'Python, Git',
    description:
      'Реалізація хешування паролів алгоритмом SHA-224 із сіллю та перевірки мінімальної довжини пароля.',
  },
  {
    title: 'Вебзастосунок обліку часу опрацювання повідомлень',
    stack: 'Python, FastAPI, SQLite',
    description:
      'REST API з шаром доступу до даних, схемами валідації та початковим наповненням бази.',
  },
  {
    title: 'Реляційна база даних АЗС',
    stack: 'MySQL',
    description:
      'Проєктування схеми, створення таблиць та SQL-запитів для предметної області «автозаправна станція».',
  },
]

function Experience() {
  return (
    <section id="experience">
      <SectionTitle>Досвід</SectionTitle>
      <div className="space-y-4">
        {projects.map((project) => (
          <ExperienceItem
            key={project.title}
            title={project.title}
            stack={project.stack}
            description={project.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Experience
