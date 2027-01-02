import { PROJECTS } from './data.js?v=20270102'
import { PROJECT_DETAILS } from './projectDetails.js?v=20270102'

const root = document.querySelector('#project-detail-root')
const langToggle = document.querySelector('#lang-toggle')
const themeToggle = document.querySelector('#theme-toggle')
const backBtn = document.querySelector('#back-projects-btn')
const navCvBtn = document.querySelector('#nav-cv-btn')

const UI = {
  fr: {
    back: '← Tous les projets',
    navCv: 'Mon CV',
    codeBtn: 'Voir le code sur GitHub ↗',
    siteBtn: 'Visiter le site en ligne ↗',
    purposeTitle: 'Dans quel but cette application a été créée ?',
    problemTitle: 'Quel problème réel elle résout ?',
    audienceTitle: 'Pour qui a-t-elle été pensée ?',
    howTitle: 'Comment elle a été conçue (expliqué simplement)',
    highlightsTitle: 'Ce qu’elle apporte concrètement',
    stackTitle: 'Technologies & outils utilisés',
    signatureLabel: 'Conçu et développé par',
    signatureRole: 'Développeuse en Intelligence Artificielle & Web · Ottawa, Ontario',
    contactCta: 'Me contacter',
    cvCta: 'Consulter mon CV ↗',
    prevProject: '← Projet précédent',
    nextProject: 'Projet suivant →',
    personalBadge: 'Projet personnel',
    teamBadge: 'Projet en équipe',
    notFoundTitle: 'Projet introuvable',
    notFoundText: 'Ce projet n’existe pas ou le lien est incomplet.'
  },
  en: {
    back: '← All projects',
    navCv: 'Resume / CV',
    codeBtn: 'View Code on GitHub ↗',
    siteBtn: 'Visit Live Site ↗',
    purposeTitle: 'Why was this application created?',
    problemTitle: 'What real-world problem does it solve?',
    audienceTitle: 'Who was it built for?',
    howTitle: 'How it was built (in plain language)',
    highlightsTitle: 'What it delivers in practice',
    stackTitle: 'Technologies & tools used',
    signatureLabel: 'Designed and built by',
    signatureRole: 'Applied AI & Full-Stack Developer · Ottawa, Ontario',
    contactCta: 'Contact me',
    cvCta: 'View Resume ↗',
    prevProject: '← Previous project',
    nextProject: 'Next project →',
    personalBadge: 'Personal project',
    teamBadge: 'Team project',
    notFoundTitle: 'Project not found',
    notFoundText: 'This project could not be found or the link is incomplete.'
  }
}

let currentLang = localStorage.getItem('nadia_portfolio_lang') || 'fr'
const savedTheme = localStorage.getItem('nadia_portfolio_theme') || 'dark'
applyTheme(savedTheme)

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('nadia_portfolio_theme', theme)
  themeToggle.textContent = theme === 'dark' ? '☀' : '☾'
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
  applyTheme(next)
})

function tVal(val) {
  return typeof val === 'string' ? val : val[currentLang]
}

function getProjectFromUrl() {
  const id = new URLSearchParams(window.location.search).get('id')
  const index = PROJECTS.findIndex((p) => p.id === id)
  return index >= 0 ? { project: PROJECTS[index], index } : { project: PROJECTS[0], index: 0 }
}

function render() {
  const ui = UI[currentLang]
  document.documentElement.lang = currentLang
  langToggle.textContent = currentLang === 'fr' ? 'EN' : 'FR'
  backBtn.textContent = ui.back
  navCvBtn.textContent = ui.navCv

  const { project, index } = getProjectFromUrl()
  const details = PROJECT_DETAILS[project.id]?.[currentLang]
  const title = tVal(project.title)
  document.title = `${title} — Nadia Rachelle Gouroubera`

  const prevProj = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProj = PROJECTS[(index + 1) % PROJECTS.length]

  const actions = []
  if (project.repoUrl) {
    actions.push(
      `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn-primary">${ui.codeBtn}</a>`
    )
  }
  if (project.liveUrl) {
    actions.push(
      `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn-secondary">${ui.siteBtn}</a>`
    )
  }

  const scopeLabel = project.scope === 'team' ? ui.teamBadge : ui.personalBadge
  const teamLine = project.team
    ? `<p class="detail-team-line">👥 ${project.team[currentLang]}</p>`
    : ''

  root.innerHTML = `
    <article class="detail-article">
      <header class="detail-hero">
        <div class="detail-meta-row">
          <span class="project-tag">${project.tag[currentLang]}</span>
          <span class="detail-scope-pill">${scopeLabel}</span>
        </div>
        <h1>${title}</h1>
        ${teamLine}
        <p class="detail-lead">${project.summary[currentLang]}</p>
        ${actions.length ? `<div class="detail-actions">${actions.join('')}</div>` : ''}
      </header>

      <figure class="detail-media">
        <img src="${project.image}" alt="${title}" />
      </figure>

      ${
        details
          ? `
      <section class="detail-grid">
        <div class="detail-card">
          <div class="detail-card-icon">🎯</div>
          <h2>${ui.purposeTitle}</h2>
          <p>${details.purpose}</p>
        </div>

        <div class="detail-card">
          <div class="detail-card-icon">🧩</div>
          <h2>${ui.problemTitle}</h2>
          <p>${details.problem}</p>
        </div>

        <div class="detail-card">
          <div class="detail-card-icon">👥</div>
          <h2>${ui.audienceTitle}</h2>
          <p>${details.audience}</p>
        </div>

        <div class="detail-card">
          <div class="detail-card-icon">⚙️</div>
          <h2>${ui.howTitle}</h2>
          <p>${details.howBuilt}</p>
        </div>
      </section>

      <section class="detail-highlights card">
        <h2>✨ ${ui.highlightsTitle}</h2>
        <ul class="detail-highlights-list">
          ${details.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </section>
      `
          : ''
      }

      <section class="detail-stack card">
        <h2>🛠️ ${ui.stackTitle}</h2>
        <div class="stack-pills">
          ${project.tech.map((tech) => `<span>${tech}</span>`).join('')}
        </div>
      </section>

      <footer class="author-signature-box">
        <div class="author-signature-left">
          <span class="signature-label">${ui.signatureLabel}</span>
          <div class="signature-script">Nadia Rachelle Gouroubera</div>
          <p class="signature-role">${ui.signatureRole}</p>
        </div>
        <div class="author-signature-actions">
          <a href="./cv.html" target="_blank" rel="noopener" class="btn-secondary btn-sm">${ui.cvCta}</a>
          <a href="./index.html#contact" class="btn-primary btn-sm">${ui.contactCta}</a>
        </div>
      </footer>

      <nav class="detail-pager" aria-label="Navigation entre projets">
        <a href="./project.html?id=${encodeURIComponent(prevProj.id)}" class="detail-pager-link">
          <small>${ui.prevProject}</small>
          <strong>${tVal(prevProj.title)}</strong>
        </a>
        <a href="./project.html?id=${encodeURIComponent(nextProj.id)}" class="detail-pager-link detail-pager-next">
          <small>${ui.nextProject}</small>
          <strong>${tVal(nextProj.title)}</strong>
        </a>
      </nav>
    </article>
  `
}

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'fr' ? 'en' : 'fr'
  localStorage.setItem('nadia_portfolio_lang', currentLang)
  render()
})

render()
