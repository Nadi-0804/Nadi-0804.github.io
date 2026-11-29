// Interactive Neural Network Backdrop + 3D Holographic Core Visualizer

export function initNeuralBackground(canvas) {
  const ctx = canvas.getContext('2d')
  let width = 0
  let height = 0
  let nodes = []
  const mouse = { x: -9999, y: -9999 }

  function resize() {
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
    const count = Math.min(Math.floor((width * height) / 24000), 65)
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.5 + Math.random() * 1.5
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
    const nodeColor = isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(0, 245, 212, 0.45)'
    const lineRgb = isLight ? '2, 132, 199' : '56, 189, 248'

    ctx.clearRect(0, 0, width, height)

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]
      a.x += a.vx
      a.y += a.vy
      if (a.x < 0 || a.x > width) a.vx *= -1
      if (a.y < 0 || a.y > height) a.vy *= -1

      ctx.beginPath()
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
      ctx.fillStyle = nodeColor
      ctx.fill()

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j]
        const dist = Math.hypot(a.x - b.x, a.y - b.y)
        if (dist < 145) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 145) * 0.16})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y)
      if (mDist < 170) {
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(mouse.x, mouse.y)
        ctx.strokeStyle = `rgba(0, 245, 212, ${(1 - mDist / 170) * 0.28})`
        ctx.lineWidth = 1.1
        ctx.stroke()
      }
    }

    requestAnimationFrame(tick)
  }

  tick()
}

export function initHeroCore(canvas) {
  const ctx = canvas.getContext('2d')
  const w = canvas.width
  const h = canvas.height
  const cx = w / 2
  const cy = h / 2

  // Fibonacci sphere lattice points for a holographic 3D AI core
  const n = 34
  const points = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i
    points.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius
    })
  }

  let angleY = 0
  let angleX = 0.25
  let targetOffsetX = 0
  let targetOffsetY = 0

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect()
    targetOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8
    targetOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8
  })

  function draw() {
    ctx.clearRect(0, 0, w, h)
    angleY += 0.008 + targetOffsetX * 0.015
    angleX += (0.25 + targetOffsetY * 0.4 - angleX) * 0.05

    const cosY = Math.cos(angleY)
    const sinY = Math.sin(angleY)
    const cosX = Math.cos(angleX)
    const sinX = Math.sin(angleX)

    const projected = points.map((p) => {
      const x1 = p.x * cosY - p.z * sinY
      const z1 = p.z * cosY + p.x * sinY
      const y2 = p.y * cosX - z1 * sinX
      const z2 = z1 * cosX + p.y * sinX
      const scale = 72 / (2.5 - z2)
      return {
        sx: cx + x1 * scale * 1.45,
        sy: cy + y2 * scale * 1.45,
        z: z2
      }
    })

    // Connect nearby 3D points
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const d3 = Math.hypot(
          points[i].x - points[j].x,
          points[i].y - points[j].y,
          points[i].z - points[j].z
        )
        if (d3 < 0.82) {
          const depthAlpha = Math.max(0.08, ((projected[i].z + projected[j].z) / 2 + 1) * 0.24)
          ctx.beginPath()
          ctx.moveTo(projected[i].sx, projected[i].sy)
          ctx.lineTo(projected[j].sx, projected[j].sy)
          ctx.strokeStyle = `rgba(56, 189, 248, ${depthAlpha})`
          ctx.lineWidth = 1.1
          ctx.stroke()
        }
      }
    }

    // Draw nodes sorted back-to-front
    projected
      .slice()
      .sort((a, b) => a.z - b.z)
      .forEach((p, idx) => {
        const alpha = Math.max(0.25, (p.z + 1.2) / 2.2)
        const r = 2 + (p.z + 1) * 1.3
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2)
        ctx.fillStyle = idx % 5 === 0 ? `rgba(244, 114, 182, ${alpha})` : `rgba(0, 245, 212, ${alpha})`
        ctx.fill()
      })

    requestAnimationFrame(draw)
  }

  draw()
}
