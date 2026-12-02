'use strict';

const storageKey = 'portfolio-tour.self-review.v1';
const checks = [...document.querySelectorAll('[data-review]')];
const note = document.getElementById('review-note');
const count = document.getElementById('review-count');
const error = document.getElementById('review-storage');

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved && typeof saved === 'object') {
    for (const check of checks) check.checked = saved.checks?.[check.dataset.review] === true;
    note.value = typeof saved.note === 'string' ? saved.note.slice(0, 1500) : '';
  }
} catch {
  error.textContent = '当前浏览器的存储不可用。';
}

function updateCount() {
  count.textContent = `已复跑 ${checks.filter(check => check.checked).length} / ${checks.length}`;
}

function save() {
  updateCount();
  try {
    const progress = Object.fromEntries(checks.map(check => [check.dataset.review, check.checked]));
    localStorage.setItem(storageKey, JSON.stringify({checks: progress, note: note.value}));
    error.textContent = '';
  } catch {
    error.textContent = '当前修改将在关闭页面后清除。';
  }
}

updateCount();
for (const check of checks) check.addEventListener('change', save);
note.addEventListener('input', save);
