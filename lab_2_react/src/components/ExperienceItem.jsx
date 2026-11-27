function ExperienceItem({ title, stack, description }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>
        <strong>{stack}.</strong> {description}
      </p>
    </article>
  )
}

export default ExperienceItem
