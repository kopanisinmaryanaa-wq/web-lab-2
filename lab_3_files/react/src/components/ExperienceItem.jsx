function ExperienceItem({ title, stack, description }) {
  return (
    <article className="rounded-xl border border-slate-600 bg-slate-700/30 p-4">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm font-semibold text-indigo-300">{stack}</p>
      <p className="mt-2 text-slate-300">{description}</p>
    </article>
  )
}

export default ExperienceItem
