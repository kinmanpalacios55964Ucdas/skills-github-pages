// 1. Web Component con <template> y Shadow DOM (Paso 4)
class SkillBadgeCard extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const template = document.getElementById('skill-card-template');
    const content = template.content.cloneNode(true);

    content.querySelector('.shadow-title').textContent = this.getAttribute('titulo');
    content.querySelector('.shadow-status').textContent = `Estado del curso web.dev: ${this.getAttribute('nivel')}`;
    shadow.appendChild(content);
  }
}
customElements.define('skill-badge-card', SkillBadgeCard);

document.addEventListener('DOMContentLoaded', () => {
  // 2. Modo Oscuro
  const themeToggleBtn = document.getElementById('theme-toggle');
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggleBtn.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro';
  });

  // 3. Filtrado de proyectos
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const match = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 4. API nativa de <dialog>
  const dialog = document.getElementById('cert-dialog');
  document.getElementById('open-modal-btn').addEventListener('click', () => dialog.showModal());
  document.getElementById('close-modal-btn').addEventListener('click', () => dialog.close());

  // 5. Envío del formulario validado
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.textContent = ' Mensaje validado correctamente con HTML5 y enviado.';
    form.reset();
  });
});
