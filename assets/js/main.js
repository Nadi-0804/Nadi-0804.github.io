import { BADGES, EXPERIENCES, I18N, PROJECTS, TECH_STACK } from './data.js?v=20270102'
import { initParticleNetwork, initPortraitOrbit } from './motionBg.js?v=20270102'

const projectsGrid = document.querySelector('#projects-grid')
const stackGrid = document.querySelector('#stack-grid')
const expertiseGrid = document.querySelector('#expertise-grid')
const timelineGrid = document.querySelector('#timeline-grid')
const badgesGrid = document.querySelector('#badges-grid')

const themeToggle = document.querySelector('#theme-toggle')
const langToggle = document.querySelector('#lang-toggle')
const menuToggle = document.querySelector('#menu-toggle')
const primaryNav = document.querySelector('#primary-nav')
const copyEmailBtn = document.querySelector('#copy-email')
const heroPdfLink = document.querySelector('#hero-pdf-link')
const contactPdfLink = document.querySelector('#contact-pdf-link')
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
let hasInitialized = false

function tVal(val) {
  return typeof val === 'string' ? val : val[currentLang]
}

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`
  observeReveals(document)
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
  { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
)

function observeReveals(root = document, immediate = false) {
  root.querySelectorAll('.reveal, .reveal-item').forEach((el, idx) => {
    if (el.classList.contains('is-visible')) return
    if (immediate) {
      el.style.transitionDelay = '0ms'
      el.classList.add('is-visible')
      revealObserver.unobserve(el)
      return
    }
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight + 220) {
      el.classList.add('is-visible')
      revealObserver.unobserve(el)
      return
    }
    if (el.classList.contains('reveal-item')) {
      el.style.transitionDelay = `${(idx % 4) * 55}ms`
    }
    revealObserver.observe(el)
  })
}

function revealTargetSection(hash, scroll = false) {
  if (!hash || hash === '#top') return
  const target = document.querySelector(hash)
  if (!target) return
  observeReveals(document, true)
  if (scroll) {
    requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }))
  }
}

window.addEventListener('hashchange', () => revealTargetSection(window.location.hash, true))
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href')
    revealTargetSection(href)
    closeMobileMenu()
  })
})

function closeMobileMenu() {
  if (!primaryNav || !menuToggle) return
  primaryNav.classList.remove('open')
  menuToggle.setAttribute('aria-expanded', 'false')
  menuToggle.textContent = '☰'
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open')
    menuToggle.setAttribute('aria-expanded', String(isOpen))
    menuToggle.textContent = isOpen ? '✕' : '☰'
  })
  document.addEventListener('click', (e) => {
    if (!primaryNav.classList.contains('open')) return
    if (!primaryNav.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMobileMenu()
    }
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
  const title = tVal(project.title)
  lightboxImg.src = project.image
  lightboxImg.alt = `Interface — ${title}`
  lightboxTitle.textContent = title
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
  if (e.key === 'Escape') {
    closeLightbox()
    closeMobileMenu()
  }
})

function renderExpertise(immediate = false) {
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
  observeReveals(expertiseGrid, immediate)
}

function renderExperiences(immediate = false) {
  timelineGrid.innerHTML = EXPERIENCES.map(
    (exp) => `
      <article class="card timeline-card reveal-item">
        <div class="timeline-head">
          <span class="project-tag">${exp.period[currentLang]}</span>
          <h3>${exp.role[currentLang]}</h3>
          <p class="timeline-org">${tVal(exp.org)}</p>
        </div>
        <ul class="timeline-list">
          ${exp.points[currentLang].map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </article>
    `
  ).join('')
  observeReveals(timelineGrid, immediate)
}

function badgeIconSvg(id) {
  if (id === 'bilingual') {
    return `
      <svg viewBox="0 0 40 40" width="28" height="28" fill="none" aria-hidden="true">
        <path d="M7 11a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4h-8l-6 5v-5h-4a4 4 0 0 1-4-4V11Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
        <text x="11.5" y="18.5" fill="currentColor" font-family="Outfit, sans-serif" font-size="8.2" font-weight="700">FR</text>
        <text x="17.5" y="25" fill="currentColor" font-family="Outfit, sans-serif" font-size="7.2" font-weight="700">EN</text>
      </svg>
    `
  }
  if (id === 'creativity') {
    return `
      <svg viewBox="0 0 40 40" width="28" height="28" fill="none" aria-hidden="true">
        <path d="M20 7c-5.8 0-10.5 4.5-10.5 10.2 0 3.7 2 6.9 5 8.7V29a2.5 2.5 0 0 0 2.5 2.5h6a2.5 2.5 0 0 0 2.5-2.5v-3.1c3-1.8 5-5 5-8.7C30.5 11.5 25.8 7 20 7Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="17.5" cy="16.5" r="2.8" stroke="currentColor" stroke-width="1.9"/>
        <circle cx="23.5" cy="20" r="2.2" stroke="currentColor" stroke-width="1.9"/>
        <path d="M16 34.5h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `
  }
  if (id === 'engagement') {
    return `
      <svg viewBox="0 0 40 40" width="28" height="28" fill="none" aria-hidden="true">
        <path d="M14.5 21V11.2a1.7 1.7 0 0 1 3.4 0V18m0-8.6a1.7 1.7 0 0 1 3.4 0V18m0-7.2a1.7 1.7 0 0 1 3.4 0V19m0-5.4a1.7 1.7 0 0 1 3.4 0v9.1c0 5.3-3.6 9.3-8.8 9.3h-1.2c-3.7 0-6.8-2.3-8.1-5.8l-2-5.4a1.8 1.8 0 0 1 3.2-1.6l3.3 3.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
  }
  return `
    <svg viewBox="0 0 40 40" width="28" height="28" fill="none" aria-hidden="true">
      <circle cx="20" cy="11.5" r="3.4" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="11" cy="15" r="2.6" stroke="currentColor" stroke-width="2"/>
      <circle cx="29" cy="15" r="2.6" stroke="currentColor" stroke-width="2"/>
      <path d="M14.2 31v-9.2a4.5 4.5 0 0 1 4.5-4.5h2.6a4.5 4.5 0 0 1 4.5 4.5V31" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M7.5 31v-6.8a3.2 3.2 0 0 1 3.2-3.2h1.3M32.5 31v-6.8a3.2 3.2 0 0 0-3.2-3.2H28" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `
}

function renderBadges(immediate = false) {
  if (!badgesGrid) return
  badgesGrid.innerHTML = BADGES.map(
    (b) => `
      <article class="card badge-card badge-${b.theme} reveal-item" style="--badge-color: ${b.color}">
        <div class="badge-top-bar" aria-hidden="true"></div>
        <div class="badge-header">
          <div class="badge-emblem">${badgeIconSvg(b.id)}</div>
          <div class="badge-meta">
            <span class="badge-level-pill">${b.level[currentLang]}</span>
            <h3>${b.title[currentLang]}</h3>
            <p class="badge-issuer">${b.issuer} · ${b.date[currentLang]}</p>
          </div>
        </div>
        <ul class="timeline-list badge-points">
          ${b.points[currentLang].map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </article>
    `
  ).join('')
  observeReveals(badgesGrid, immediate)
}

function buildProjectCard(project, t) {
  const card = document.createElement('article')
  card.className = 'project-card reveal-item'
  const title = tVal(project.title)
  const detailUrl = `./project.html?id=${encodeURIComponent(project.id)}`

  const links = [
    `<a href="${detailUrl}" class="btn-primary btn-sm">${t.storyBtn}</a>`
  ]
  if (project.repoUrl) {
    links.push(
      `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn-secondary btn-sm">${t.codeBtn}</a>`
    )
  }
  if (project.liveUrl) {
    links.push(
      `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn-secondary btn-sm">${t.siteBtn}</a>`
    )
  }

  const teamBadgeHtml = project.team
    ? `<p class="project-team-badge">👥 ${project.team[currentLang]}</p>`
    : ''

  card.innerHTML = `
    <button type="button" class="project-preview" aria-label="${t.enlargeHint} — ${title}">
      <img src="${project.image}" alt="${title}" loading="lazy" />
      <span class="preview-hint">${t.enlargeHint}</span>
    </button>
    <div class="project-body">
      <span class="project-tag">${project.tag[currentLang]}</span>
      <h3><a href="${detailUrl}" class="project-title-link">${title}</a></h3>
      ${teamBadgeHtml}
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
  const openBtn = card.querySelector('.project-open-preview')
  if (openBtn) {
    openBtn.addEventListener('click', () => openLightbox(project))
  }
  return card
}

function renderProjects(filter = currentFilter, immediate = false) {
  currentFilter = filter
  const t = I18N[currentLang]
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  const personal = list.filter((p) => p.scope !== 'team')
  const team = list.filter((p) => p.scope === 'team')
  projectsGrid.innerHTML = ''

  const groups = [
    {
      key: 'personal',
      title: t.personalProjectsTitle,
      subtitle: t.personalProjectsSub,
      items: personal
    },
    {
      key: 'team',
      title: t.teamProjectsTitle,
      subtitle: t.teamProjectsSub,
      items: team
    }
  ]

  groups.forEach((group) => {
    if (!group.items.length) return
    const wrapper = document.createElement('div')
    wrapper.className = `projects-group projects-group-${group.key}`
    wrapper.innerHTML = `
      <div class="projects-group-head reveal-item">
        <div class="projects-group-title-row">
          <h3>${group.title}</h3>
          <span class="projects-group-count">${group.items.length}</span>
        </div>
        <p>${group.subtitle}</p>
      </div>
      <div class="projects-grid"></div>
    `
    const gridEl = wrapper.querySelector('.projects-grid')
    group.items.forEach((project) => {
      gridEl.appendChild(buildProjectCard(project, t))
    })
    projectsGrid.appendChild(wrapper)
  })

  observeReveals(projectsGrid, immediate)
}

function renderStack(immediate = false) {
  stackGrid.innerHTML = TECH_STACK.map(
    (group) => `
      <article class="card reveal-item">
        <h3>${group.category[currentLang]}</h3>
        <div class="stack-pills">
          ${group.items.map((item) => `<span>${tVal(item)}</span>`).join('')}
        </div>
      </article>
    `
  ).join('')
  observeReveals(stackGrid, immediate)
}

function applyLanguage(lang) {
  currentLang = lang
  localStorage.setItem('nadia_portfolio_lang', lang)
  document.documentElement.lang = lang
  langToggle.textContent = lang === 'fr' ? 'EN' : 'FR'

  const dict = I18N[lang]
  if (dict.pageTitle) document.title = dict.pageTitle
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (dict[key]) el.textContent = dict[key]
  })
  rotatingRoleEl.textContent = dict.roles[roleIndex % dict.roles.length]

  if (heroPdfLink && dict.pdfUrl) heroPdfLink.href = dict.pdfUrl
  if (contactPdfLink && dict.pdfUrl) contactPdfLink.href = dict.pdfUrl

  const immediate = hasInitialized
  renderExpertise(immediate)
  renderExperiences(immediate)
  renderBadges(immediate)
  renderProjects(currentFilter, immediate)
  renderStack(immediate)
  if (immediate) {
    observeReveals(document, true)
  }
  hasInitialized = true
}

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'fr' ? 'en' : 'fr')
})

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    renderProjects(btn.dataset.filter, true)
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
  const email = 'nadiagouroubera40@gmail.com'
  try {
    await navigator.clipboard.writeText(email)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = email
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copyEmailBtn.textContent = I18N[currentLang].copiedEmail
  setTimeout(() => {
    copyEmailBtn.textContent = I18N[currentLang].copyEmail
  }, 1500)
})

setupProfilePhoto()
applyLanguage(currentLang)
observeReveals(document)
revealTargetSection(window.location.hash, true)
initParticleNetwork(document.querySelector('#motion-bg'))
initPortraitOrbit(document.querySelector('#portrait-orbit'))
