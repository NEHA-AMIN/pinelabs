/**
 * Agentic Commerce Copilot — Content Script
 * Injects floating trigger button and dialog panel on Blinkit pages
 */

(function () {
  'use strict';

  // Prevent double injection
  if (document.getElementById('copilot-trigger-btn')) return;

  // ============= CREATE TRIGGER BUTTON =============
  const triggerBtn = document.createElement('button');
  triggerBtn.id = 'copilot-trigger-btn';
  triggerBtn.title = 'Open Commerce Copilot';
  triggerBtn.innerHTML = `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  `;
  document.body.appendChild(triggerBtn);

  // ============= CREATE DIALOG =============
  const dialog = createCopilotDialog(); // from dialog.js
  document.body.appendChild(dialog);

  // ============= EVENT HANDLERS =============

  // Toggle dialog
  triggerBtn.addEventListener('click', () => {
    dialog.classList.toggle('open');
    if (dialog.classList.contains('open')) {
      triggerBtn.style.display = 'none';
      // Focus input on open
      setTimeout(() => {
        document.getElementById('copilot-intent')?.focus();
      }, 400);
      // Bind input events
      bindInputEvents();
    }
  });

  // Close dialog
  document.getElementById('copilot-close')?.addEventListener('click', () => {
    dialog.classList.remove('open');
    triggerBtn.style.display = 'flex';
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dialog.classList.contains('open')) {
      dialog.classList.remove('open');
      triggerBtn.style.display = 'flex';
    }
  });

  console.log('🧠 Agentic Commerce Copilot loaded on', window.location.hostname);
})();
