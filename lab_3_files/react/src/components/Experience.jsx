import SectionTitle from './SectionTitle'
import ExperienceItem from './ExperienceItem'

const projects = [
  {
    title: 'Розробка документації КСЗІ для ISO/IEC 27001',
    period: 'Березень 2026 — Травень 2026',
    description:
      'Проведено оцінку ризиків та розроблено інвентаризацію інформаційних активів для комерційної системи.',
  },
  {
    title: 'Аналіз мережевої топології в Cisco Packet Tracer',
    period: 'Вересень 2026',
    description:
      'Налаштовано маршрутизацію, RADIUS-аутентифікацію та проаналізовано колізії пакетів у багатосегментній мережі.',
  },
]

function Experience() {
  return (
    <section id="experience">
      <SectionTitle>Досвід та проєкти</SectionTitle>
      <div className="space-y-4">
        {projects.map((project) => (
          <ExperienceItem
            key={project.title}
            title={project.title}
            period={project.period}
            description={project.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Experience
