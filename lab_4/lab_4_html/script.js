'use strict';

const VARIANT = 9;               // номер у журналі групи
const MODAL_DELAY_MS = 60000;    // 1 хвилина
const DAY_START_HOUR = 7;        // денна тема: 07:00–21:00
const NIGHT_START_HOUR = 21;
const MODAL_CLOSED_KEY = 'feedbackClosed'; // зберігається в sessionStorage

/* ---------- 1. Інформація про ОС та браузер у localStorage ---------- */

function saveSystemInfo() {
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
  };
  try {
    Object.entries(info).forEach(([key, value]) => {
      localStorage.setItem(key, String(value));
    });
  } catch (error) {
    console.error('localStorage недоступний:', error);
  }
}

function renderStorageInfo() {
  const list = document.getElementById('storage-info');
  list.textContent = '';
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    keys.push(localStorage.key(i));
  }
  keys.sort().forEach((key) => {
    const item = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = `${key}: `;
    item.append(name, document.createTextNode(localStorage.getItem(key)));
    list.appendChild(item);
  });
}

/* ---------- 2. Коментарі з JSONPlaceholder ---------- */

async function loadReviews() {
  const status = document.getElementById('reviews-status');
  const container = document.getElementById('reviews-list');
  const url = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const comments = await response.json();

    comments.forEach((comment) => {          // порядок отримання збережено
      const card = document.createElement('article');
      card.className = 'review-card';

      const title = document.createElement('h3');
      title.textContent = comment.name;

      const email = document.createElement('p');
      email.className = 'review-email';
      email.textContent = comment.email;

      const body = document.createElement('p');
      body.textContent = comment.body;

      card.append(title, email, body);
      container.appendChild(card);
    });
    status.hidden = true;
  } catch (error) {
    status.textContent = 'Не вдалося завантажити відгуки.';
    console.error('Помилка завантаження відгуків:', error);
  }
}

/* ---------- 3. Модальне вікно із формою через 1 хвилину ---------- */

function setupFeedbackModal() {
  const modal = document.getElementById('feedback-modal');

  const closeModal = () => {
    modal.hidden = true;
    sessionStorage.setItem(MODAL_CLOSED_KEY, 'true'); // більше не показуємо в цій сесії
  };

  document.getElementById('feedback-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  if (sessionStorage.getItem(MODAL_CLOSED_KEY)) {
    return;
  }
  setTimeout(() => {
    modal.hidden = false;
  }, MODAL_DELAY_MS);
}

/* ---------- 4. Денна / нічна тема ---------- */

function isDayTime(date = new Date()) {
  const hours = date.getHours();
  return hours >= DAY_START_HOUR && hours < NIGHT_START_HOUR;
}

function applyTheme(theme) {
  const button = document.getElementById('theme-toggle');
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  button.setAttribute('aria-pressed', String(isDark));
  button.textContent = isDark ? 'Світла тема' : 'Темна тема';
}

function setupTheme() {
  let lastPeriodIsDay = isDayTime();
  applyTheme(lastPeriodIsDay ? 'light' : 'dark');          // автоперемикання при завантаженні

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    applyTheme(isDark ? 'light' : 'dark');                 // ручне перемикання
  });

  setInterval(() => {                                      // зміна пори доби під час роботи
    const isDay = isDayTime();
    if (isDay !== lastPeriodIsDay) {
      lastPeriodIsDay = isDay;
      applyTheme(isDay ? 'light' : 'dark');
    }
  }, 60000);
}

/* ---------- Ініціалізація ---------- */

document.addEventListener('DOMContentLoaded', () => {
  saveSystemInfo();
  renderStorageInfo();
  loadReviews();
  setupFeedbackModal();
  setupTheme();
});
