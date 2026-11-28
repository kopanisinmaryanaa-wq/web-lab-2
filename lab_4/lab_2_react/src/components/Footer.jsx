import { useEffect, useState } from 'react'

function readStorage() {
  const entries = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    entries.push([key, localStorage.getItem(key)])
  }
  return entries.sort(([a], [b]) => a.localeCompare(b))
}

function Footer() {
  const [storageInfo, setStorageInfo] = useState([])

  useEffect(() => {
    // Зчитуємо дані про ОС та браузер і зберігаємо в localStorage
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      languages: (navigator.languages || []).join(', '),
      vendor: navigator.vendor,
      cookieEnabled: navigator.cookieEnabled,
      onLine: navigator.onLine,
      hardwareConcurrency: navigator.hardwareConcurrency,
      screen: `${screen.width}x${screen.height}`,
      colorDepth: screen.colorDepth,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }
    Object.entries(info).forEach(([key, value]) => {
      localStorage.setItem(key, String(value))
    })

    // Отримуємо дані з localStorage для відображення
    setStorageInfo(readStorage())
  }, [])

  return (
    <footer>
      <p>&copy; 2026 Копанишин Мар'яна Романівна</p>
      <h2>Інформація про систему (localStorage)</h2>
      <ul id="storage-info">
        {storageInfo.map(([key, value]) => (
          <li key={key}>
            <strong>{key}: </strong>
            {value}
          </li>
        ))}
      </ul>
    </footer>
  )
}

export default Footer
