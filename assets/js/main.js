import { PROJECTS, TECH_STACK } from './data.js'
import { initParticleNetwork, initPortraitOrbit } from './motionBg.js'

const projectsGrid = document.querySelector('#projects-grid')
const stackGrid = document.querySelector('#stack-grid')
const themeToggle = document.querySelector('#theme-toggle')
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

// Top reading progress bar
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`
})

// Smooth rotating role in hero
const ROLES = [
  'Intelligence Artificielle',
  'Vision par ordinateur',
  'Deep Learning & PyTorch',
  'Applications Web'
]
let roleIndex = 0
setInterval(() => {
  roleIndex = (roleIndex + 1) % ROLES.length
  rotatingRoleEl.classList.add('switching')
  setTimeout(() => {
    rotatingRoleEl.textContent = ROLES[roleIndex]
    rotatingRoleEl.classList.remove('switching')
  }, 300)
}, 2800)

// Scroll reveal observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12 }
)

function observeReveals(root = document) {
  root.querySelectorAll('.reveal, .reveal-item').forEach((el, idx) => {
    if (el.classList.contains('reveal-item')) {
      el.style.transitionDelay = `${(idx % 4) * 70}ms`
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
  lightboxImg.src = project.image
  lightboxImg.alt = `Interface de ${project.title}`
  lightboxTitle.textContent = project.title
  if (project.repoUrl) {
    lightboxLink.href = project.repoUrl
    lightboxLink.textContent = 'Voir le code sur GitHub ↗'
    lightboxLink.classList.remove('hidden')
  } else if (project.liveUrl) {
    lightboxLink.href = project.liveUrl
    lightboxLink.textContent = 'Ouvrir le site ↗'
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

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  projectsGrid.innerHTML = ''

  list.forEach((project) => {
    const card = document.createElement('article')
    card.className = 'project-card reveal-item'

    const links = []
    if (project.repoUrl) {
      links.push(
        `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn-secondary btn-sm">Code GitHub ↗</a>`
      )
    }
    if (project.liveUrl) {
      links.push(
        `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn-primary btn-sm">Visiter le site ↗</a>`
      )
    }

    card.innerHTML = `
      <button type="button" class="project-preview" aria-label="Agrandir l'interface de ${project.title}">
        <img src="${project.image}" alt="Aperçu de l'interface ${project.title}" loading="lazy" />
        <span class="preview-hint">Agrandir l’interface</span>
      </button>
      <div class="project-body">
        <span class="project-tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p class="project-summary">${project.summary}</p>
        <div class="project-tech">
          ${project.tech.map((t) => `<span>${t}</span>`).join('')}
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
        <h3>${group.category}</h3>
        <div class="stack-pills">
          ${group.items.map((item) => `<span>${item}</span>`).join('')}
        </div>
      </article>
    `
  ).join('')
  observeReveals(stackGrid)
}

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
  copyEmailBtn.textContent = '✓ Adresse copiée'
  setTimeout(() => {
    copyEmailBtn.textContent = 'Copier l’adresse courriel'
  }, 1500)
})

setupProfilePhoto()
renderProjects('all')
renderStack()
observeReveals(document)
initParticleNetwork(document.querySelector('#motion-bg'))
initPortraitOrbit(document.querySelector('#portrait-orbit'))
