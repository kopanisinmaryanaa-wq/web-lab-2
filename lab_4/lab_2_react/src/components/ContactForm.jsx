import { useEffect, useState } from 'react'

const MODAL_DELAY_MS = 60000 // 1 хвилина
const CLOSED_KEY = 'feedbackClosed'
const FORM_ACTION = 'https://formspree.io/f/ВАШ_ЕНДПОЙНТ'

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Не показуємо вікно повторно, якщо користувач уже закрив його в цій сесії
    if (sessionStorage.getItem(CLOSED_KEY)) {
      return
    }
    const timerId = setTimeout(() => setIsOpen(true), MODAL_DELAY_MS)
    return () => clearTimeout(timerId)
  }, [])

  const closeModal = () => {
    setIsOpen(false)
    sessionStorage.setItem(CLOSED_KEY, 'true')
  }

  useEffect(() => {
    if (!isOpen) {
      return
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <div className="modal">
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
      >
        <h2 id="feedback-title">Зворотний зв'язок</h2>
        <form action={FORM_ACTION} method="POST">
          <label htmlFor="fb-name">Ім'я</label>
          <input id="fb-name" name="name" type="text" required />

          <label htmlFor="fb-email">Email</label>
          <input id="fb-email" name="email" type="email" required />

          <label htmlFor="fb-phone">Номер телефону</label>
          <input id="fb-phone" name="phone" type="tel" placeholder="+380 ..." />

          <label htmlFor="fb-message">Повідомлення</label>
          <textarea id="fb-message" name="message" rows="5" required />

          <div className="modal-actions">
            <button type="submit">Надіслати</button>
            <button type="button" onClick={closeModal}>
              Закрити
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
