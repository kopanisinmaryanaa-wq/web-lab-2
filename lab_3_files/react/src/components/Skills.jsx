import SectionTitle from './SectionTitle'

const skills = [
  'Аналіз мережевих протоколів (Wireshark, Cisco Packet Tracer)',
  'Криптографічні алгоритми (RSA, AES, SHA-256)',
  'Розробка скриптів автоматизації (Python, C#)',
  'Аудит відповідності стандарту ISO/IEC 27001',
]

function Skills() {
  return (
    <section id="skills">
      <SectionTitle>Ключові навички</SectionTitle>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="flex items-start gap-2 rounded-xl border border-slate-600 bg-slate-700/40 p-3 text-slate-200"
          >
            <span className="text-indigo-400">✓</span>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
