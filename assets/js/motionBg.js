// Moving particle network background + gentle 3D orbit behind portrait

export function initParticleNetwork(canvas) {
  if (!canvas) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const ctx = canvas.getContext('2d')
  let width = 0
  let height = 0
  let nodes = []
  const mouse = { x: -9999, y: -9999 }

  function resize() {
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
    const count = Math.min(Math.floor((width * height) / 22000), 70)
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: 1.5 + Math.random() * 1.8
    }))
  }

  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX
    mouse.y = e.clientY
  })
  resize()

  function tick() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light'
    const dotColor = isLight ? 'rgba(2, 132, 199, 0.32)' : 'rgba(56, 189, 248, 0.48)'
    const lineRgb = isLight ? '2, 132, 199' : '56, 189, 248'
    const hoverRgb = isLight ? '79, 70, 229' : '129, 140, 248'

    ctx.clearRect(0, 0, width, height)

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]
      a.x += a.vx
      a.y += a.vy
      if (a.x < 0 || a.x > width) a.vx *= -1
      if (a.y < 0 || a.y > height) a.vy *= -1

      ctx.beginPath()
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
      ctx.fillStyle = dotColor
      ctx.fill()

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j]
        const dist = Math.hypot(a.x - b.x, a.y - b.y)
        if (dist < 150) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 150) * 0.18})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y)
      if (mDist < 175) {
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(mouse.x, mouse.y)
        ctx.strokeStyle = `rgba(${hoverRgb}, ${(1 - mDist / 175) * 0.32})`
        ctx.lineWidth = 1.2
        ctx.stroke()
      }
    }

    requestAnimationFrame(tick)
  }

  tick()
}

export function initPortraitOrbit(canvas) {
  if (!canvas) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const ctx = canvas.getContext('2d')
  const w = canvas.width
  const h = canvas.height
  const cx = w / 2
  const cy = h / 2

  const n = 32
  const points = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r })
  }

  let angleY = 0
  let angleX = 0.28

  function draw() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light'
    const lineRgb = isLight ? '2, 132, 199' : '56, 189, 248'
    const accentRgb = isLight ? '79, 70, 229' : '244, 114, 182'

    ctx.clearRect(0, 0, w, h)
    angleY += 0.007

    const cosY = Math.cos(angleY)
    const sinY = Math.sin(angleY)
    const cosX = Math.cos(angleX)
    const sinX = Math.sin(angleX)

    const proj = points.map((p) => {
      const x1 = p.x * cosY - p.z * sinY
      const z1 = p.z * cosY + p.x * sinY
      const y2 = p.y * cosX - z1 * sinX
      const z2 = z1 * cosX + p.y * sinX
      const scale = 155 / (2.5 - z2)
      return { sx: cx + x1 * scale * 1.4, sy: cy + y2 * scale * 1.4, z: z2 }
    })

    for (let i = 0; i < proj.length; i++) {
      for (let j = i + 1; j < proj.length; j++) {
        const d3 = Math.hypot(
          points[i].x - points[j].x,
          points[i].y - points[j].y,
          points[i].z - points[j].z
        )
        if (d3 < 0.85) {
          const alpha = Math.max(0.06, ((proj[i].z + proj[j].z) / 2 + 1) * 0.2)
          ctx.beginPath()
          ctx.moveTo(proj[i].sx, proj[i].sy)
          ctx.lineTo(proj[j].sx, proj[j].sy)
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`
          ctx.lineWidth = 1.1
          ctx.stroke()
        }
      }
    }

    proj.forEach((p, idx) => {
      const alpha = Math.max(0.2, (p.z + 1.2) / 2.3)
      const r = 2 + (p.z + 1) * 1.4
      ctx.beginPath()
      ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2)
      ctx.fillStyle = idx % 5 === 0 ? `rgba(${accentRgb}, ${alpha})` : `rgba(${lineRgb}, ${alpha})`
      ctx.fill()
    })

    requestAnimationFrame(draw)
  }

  draw()
}
