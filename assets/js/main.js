import { PROJECTS, TECH_STACK } from './data.js'
import { initHeroCore, initNeuralBackground } from './neuralCanvas.js'

const projectsGrid = document.querySelector('#projects-grid')
const stackGrid = document.querySelector('#stack-grid')
const themeToggle = document.querySelector('#theme-toggle')
const copyEmailBtn = document.querySelector('#copy-email')

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  projectsGrid.innerHTML = ''

  list.forEach((project) => {
    const card = document.createElement('article')
    card.className = `project-card${project.featured ? ' featured' : ''}`

    const linksHtml = [
      project.liveUrl
        ? `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn-primary btn-sm">Voir en ligne ↗</a>`
        : '',
      project.repoUrl
        ? `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn-secondary btn-sm">Code GitHub ↗</a>`
        : ''
    ]
      .filter(Boolean)
      .join('')

    card.innerHTML = `
      <div class="project-top">
        <span class="project-badge">${project.badge}</span>
      </div>
      <h3>${project.title}</h3>
      <p class="project-summary">${project.summary}</p>
      <ul class="project-highlights">
        ${project.highlights.map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <div class="project-tags">
        ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
      </div>
      <div class="project-links">
        ${linksHtml}
      </div>
    `
    projectsGrid.appendChild(card)
  })
}

function renderStack() {
  stackGrid.innerHTML = TECH_STACK.map(
    (group) => `
      <article class="glass-card">
        <h3>${group.category}</h3>
        <div class="stack-pills">
          ${group.items.map((item) => `<span>${item}</span>`).join('')}
        </div>
      </article>
    `
  ).join('')
}

// Project Filter Tabs
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    renderProjects(btn.dataset.filter)
  })
})

// Light/Dark Theme Persistence
const savedTheme = localStorage.getItem('nadia_portfolio_theme') || 'dark'
document.documentElement.setAttribute('data-theme', savedTheme)
themeToggle.textContent = savedTheme === 'dark' ? '☀' : '☾'

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme')
  const next = current === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  localStorage.setItem('nadia_portfolio_theme', next)
  themeToggle.textContent = next === 'dark' ? '☀' : '☾'
})

// Copy Email Action
copyEmailBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText('nadiagouroubera40@gmail.com')
  copyEmailBtn.textContent = '✓ Adresse copiée'
  setTimeout(() => {
    copyEmailBtn.textContent = 'Copier l’adresse e-mail'
  }, 1500)
})

// Boot
renderProjects('all')
renderStack()
initNeuralBackground(document.querySelector('#neural-bg'))
initHeroCore(document.querySelector('#hero-core'))
