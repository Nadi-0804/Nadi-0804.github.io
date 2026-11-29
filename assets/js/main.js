import { EXPERIENCES, I18N, PROJECTS, TECH_STACK } from './data.js'
import { initParticleNetwork, initPortraitOrbit } from './motionBg.js'

const projectsGrid = document.querySelector('#projects-grid')
const stackGrid = document.querySelector('#stack-grid')
const expertiseGrid = document.querySelector('#expertise-grid')
const timelineGrid = document.querySelector('#timeline-grid')

const themeToggle = document.querySelector('#theme-toggle')
const langToggle = document.querySelector('#lang-toggle')
const copyEmailBtn = document.querySelector('#copy-email')
const scrollProgress = document.querySelector('#scroll-progress')
const rotatingRoleEl = document.querySelector('#rotating-role')

const profilePhoto = document.querySelector('#profile-photo')
const photoFallback = document.querySelector('#photo-fallback')

const lightbox = document.querySelector('#lightbox')
const lightboxImg = document.querySelector('#lightbox-img')
const lightboxTitle = document.querySelector('#lightbox-title')
const lightboxLink = document.querySelector('#lightbox-link')
const lightboxClose = document.querySelector('#lightbox-close')
const lightboxBackdrop = document.querySelector('#lightbox-backdrop')

let currentLang = localStorage.getItem('nadia_portfolio_lang') || 'fr'
let currentFilter = 'all'
let roleIndex = 0

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`
})

setInterval(() => {
  const roles = I18N[currentLang].roles
  roleIndex = (roleIndex + 1) % roles.length
  rotatingRoleEl.classList.add('switching')
  setTimeout(() => {
    rotatingRoleEl.textContent = roles[roleIndex]
    rotatingRoleEl.classList.remove('switching')
  }, 280)
}, 2800)

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.1 }
)

function observeReveals(root = document) {
  root.querySelectorAll('.reveal, .reveal-item').forEach((el, idx) => {
    if (el.classList.contains('reveal-item')) {
      el.style.transitionDelay = `${(idx % 4) * 65}ms`
    }
    revealObserver.observe(el)
  })
}

function setupProfilePhoto() {
  if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
    photoFallback.style.display = 'none'
    profilePhoto.style.display = 'block'
  } else {
    profilePhoto.style.display = 'none'
    photoFallback.style.display = 'flex'
  }
  profilePhoto.addEventListener('load', () => {
    photoFallback.style.display = 'none'
    profilePhoto.style.display = 'block'
  })
  profilePhoto.addEventListener('error', () => {
    profilePhoto.style.display = 'none'
    photoFallback.style.display = 'flex'
  })
}

function openLightbox(project) {
  const t = I18N[currentLang]
  lightboxImg.src = project.image
  lightboxImg.alt = `Interface — ${project.title}`
  lightboxTitle.textContent = project.title
  if (project.repoUrl) {
    lightboxLink.href = project.repoUrl
    lightboxLink.textContent = t.codeBtn
    lightboxLink.classList.remove('hidden')
  } else if (project.liveUrl) {
    lightboxLink.href = project.liveUrl
    lightboxLink.textContent = t.siteBtn
    lightboxLink.classList.remove('hidden')
  } else {
    lightboxLink.classList.add('hidden')
  }
  lightbox.classList.remove('hidden')
}

function closeLightbox() {
  lightbox.classList.add('hidden')
}

lightboxClose.addEventListener('click', closeLightbox)
lightboxBackdrop.addEventListener('click', closeLightbox)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox()
})

function renderExpertise() {
  const cards = I18N[currentLang].aboutCards
  expertiseGrid.innerHTML = cards
    .map(
      (c) => `
      <article class="card reveal-item">
        <h3>${c.title}</h3>
        <p>${c.text}</p>
      </article>
    `
    )
    .join('')
  observeReveals(expertiseGrid)
}

function renderExperiences() {
  timelineGrid.innerHTML = EXPERIENCES.map(
    (exp) => `
      <article class="card timeline-card reveal-item">
        <div class="timeline-head">
          <span class="project-tag">${exp.period[currentLang]}</span>
          <h3>${exp.role[currentLang]}</h3>
          <p class="timeline-org">${exp.org}</p>
        </div>
        <ul class="timeline-list">
          ${exp.points[currentLang].map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </article>
    `
  ).join('')
  observeReveals(timelineGrid)
}

function renderProjects(filter = currentFilter) {
  currentFilter = filter
  const t = I18N[currentLang]
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  projectsGrid.innerHTML = ''

  list.forEach((project) => {
    const card = document.createElement('article')
    card.className = 'project-card reveal-item'

    const links = []
    if (project.repoUrl) {
      links.push(
        `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn-secondary btn-sm">${t.codeBtn}</a>`
      )
    }
    if (project.liveUrl) {
      links.push(
        `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn-primary btn-sm">${t.siteBtn}</a>`
      )
    }

    card.innerHTML = `
      <button type="button" class="project-preview" aria-label="${t.enlargeHint} — ${project.title}">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
        <span class="preview-hint">${t.enlargeHint}</span>
      </button>
      <div class="project-body">
        <span class="project-tag">${project.tag[currentLang]}</span>
        <h3>${project.title}</h3>
        <p class="project-summary">${project.summary[currentLang]}</p>
        <div class="project-tech">
          ${project.tech.map((tech) => `<span>${tech}</span>`).join('')}
        </div>
        <div class="project-links">
          ${links.join('')}
        </div>
      </div>
    `

    card.querySelector('.project-preview').addEventListener('click', () => openLightbox(project))
    projectsGrid.appendChild(card)
  })

  observeReveals(projectsGrid)
}

function renderStack() {
  stackGrid.innerHTML = TECH_STACK.map(
    (group) => `
      <article class="card reveal-item">
        <h3>${group.category[currentLang]}</h3>
        <div class="stack-pills">
          ${group.items.map((item) => `<span>${item}</span>`).join('')}
        </div>
      </article>
    `
  ).join('')
  observeReveals(stackGrid)
}

function applyLanguage(lang) {
  currentLang = lang
  localStorage.setItem('nadia_portfolio_lang', lang)
  document.documentElement.lang = lang
  langToggle.textContent = lang === 'fr' ? 'EN' : 'FR'

  const dict = I18N[lang]
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (dict[key]) el.textContent = dict[key]
  })
  rotatingRoleEl.textContent = dict.roles[roleIndex % dict.roles.length]

  renderExpertise()
  renderExperiences()
  renderProjects(currentFilter)
  renderStack()
}

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'fr' ? 'en' : 'fr')
})

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    renderProjects(btn.dataset.filter)
  })
})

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

copyEmailBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText('nadiagouroubera40@gmail.com')
  copyEmailBtn.textContent = I18N[currentLang].copiedEmail
  setTimeout(() => {
    copyEmailBtn.textContent = I18N[currentLang].copyEmail
  }, 1500)
})

setupProfilePhoto()
applyLanguage(currentLang)
observeReveals(document)
initParticleNetwork(document.querySelector('#motion-bg'))
initPortraitOrbit(document.querySelector('#portrait-orbit'))
