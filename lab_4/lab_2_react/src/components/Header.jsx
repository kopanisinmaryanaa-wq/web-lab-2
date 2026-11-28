function Header({ theme, onToggleTheme }) {
  return (
    <header>
      <h1>Копанишин Мар'яна Романівна</h1>
      <p>Студентка спеціальності «Кібербезпека»</p>
      <nav>
        <ul>
          <li><a href="#about">Про себе</a></li>
          <li><a href="#education">Освіта</a></li>
          <li><a href="#experience">Досвід</a></li>
          <li><a href="#reviews">Відгуки</a></li>
          <li><a href="#skills">Навички</a></li>
          <li><a href="#contacts">Контакти</a></li>
          <li>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
