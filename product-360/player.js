// SPDX-License-Identifier: MIT
// Copyright (c) 2026 QiaoKit
(() => {
  if (typeof window === 'undefined' || customElements.get('qiao-spin')) return

  class ProductSpin extends HTMLElement {
    static observedAttributes = ['src', 'columns', 'rows', 'frames', 'label', 'autoplay', 'interval']

    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }

    connectedCallback() { this.mount() }
    disconnectedCallback() { this.controller?.abort() }
    attributeChangedCallback(key, before, after) {
      if (this.isConnected && before !== after) this.mount()
    }

    async mount() {
      this.controller?.abort()
      this.controller = new AbortController()
      const { signal } = this.controller
      const root = this.shadowRoot
      root.innerHTML = `
        <style>
          :host {display:block;position:relative;isolation:isolate;font:500 14px system-ui;color:#242321}
          canvas {display:block;width:100%;height:auto;touch-action:pan-y pinch-zoom;cursor:grab;outline-offset:-4px}
          canvas:active {cursor:grabbing}
          [hidden] {display:none}
          footer {position:absolute;inset:auto 4% 5%;display:flex;align-items:center;justify-content:space-between;gap:12px;pointer-events:none}
          strong {font-size:12px;letter-spacing:.12em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--spin-label,#252321)}
          nav {display:flex;border-radius:30px;background:rgba(255,255,255,.9);pointer-events:auto}
          button {border:0;background:none;cursor:pointer;font:inherit;color:#242321;min-width:44px;height:44px;border-radius:30px}
          button:hover {background:#08061210}
          button:first-child,button:last-child {font-size:22px}
          output {display:block;padding:20px}
        </style>
        <output>Loading views…</output>
        <canvas hidden tabindex="0" role="slider" aria-valuemin="0"></canvas>
        <footer hidden><strong></strong><nav aria-label="Rotation">
          <button type="button" aria-label="Previous view">‹</button>
          <button type="button"></button>
          <button type="button" aria-label="Next view">›</button>
        </nav></footer>`
      const attr = key => this.getAttribute(key)
      const status = root.querySelector('output')
      const canvas = root.querySelector('canvas')
      const label = attr('label') || 'Product'
      const [prev, toggle, next] = root.querySelectorAll('button')
      const sequence = this.hasAttribute('frames')
      const cols = sequence ? 1 : Number(attr('columns') ?? 6)
      const rows = sequence ? 1 : Number(attr('rows') ?? 6)
      const delay = Number(attr('interval') ?? 120)
      let images, count
      try {
        const files = sequence ? JSON.parse(attr('frames')) : [attr('src')]
        if (!Array.isArray(files) || !files.length || files.some(s => typeof s !== 'string' || !s.trim()))
          throw Error('Provide a sprite or an ordered list of images.')
        count = sequence ? files.length : cols * rows
        if (![rows, cols, count].every(v => Number.isSafeInteger(v) && v > 0) || count < 2)
          throw Error('Provide at least two views and a valid grid.')
        images = await Promise.all(files.map(async src => {
          const image = new Image()
          image.src = src
          try { await image.decode() } catch { throw Error('A product image could not be loaded.') }
          return image
        }))
        if (signal.aborted) return
        const { naturalWidth: w, naturalHeight: h } = images[0]
        if (w % cols || h % rows || images.some(i => i.naturalWidth !== w || i.naturalHeight !== h))
          throw Error('Use equal-sized views and check the sprite grid.')
        canvas.width = w / cols
        canvas.height = h / rows
      } catch (err) {
        status.textContent = err.message
        return
      }

      const context = canvas.getContext('2d')
      const { width, height } = canvas
      status.hidden = true
      canvas.hidden = root.querySelector('footer').hidden = false
      root.querySelector('strong').textContent = label
      canvas.setAttribute('aria-label', label + ' rotation')
      canvas.setAttribute('aria-valuemax', count - 1)
      let index = 0, drag = null, timer, visible = false
      const motion = matchMedia('(prefers-reduced-motion: reduce)')
      let playing = attr('autoplay') !== 'false' && !motion.matches

      function show(frame) {
        index = (frame % count + count) % count
        context.clearRect(0, 0, width, height)
        const x = sequence ? 0 : index % cols
        const y = sequence ? 0 : Math.floor(index / cols)
        context.drawImage(sequence ? images[index] : images[0],
          x * width, y * height, width, height, 0, 0, width, height)
        canvas.setAttribute('aria-valuenow', index)
        canvas.setAttribute('aria-valuetext', Math.round(index * 360 / count) + '°')
      }

      function sync() {
        clearInterval(timer)
        toggle.textContent = playing ? 'Pause' : 'Play'
        if (playing && !drag && visible && !document.hidden && !signal.aborted)
          timer = setInterval(() => show(index + 1), Math.max(32, delay || 120))
      }

      function select(frame) {
        playing = false
        show(frame)
        sync()
      }

      const on = (el, event, fn) => el.addEventListener(event, fn, { signal })
      on(prev, 'click', () => select(index - 1))
      on(next, 'click', () => select(index + 1))
      on(toggle, 'click', () => { playing = !playing; sync() })
      on(canvas, 'keydown', e => {
        const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 }
        if (!Object.hasOwn(keys, e.key)) return
        e.preventDefault()
        select(keys[e.key])
      })
      on(canvas, 'pointerdown', e => {
        if (!e.isPrimary || e.button !== 0) return
        canvas.setPointerCapture(e.pointerId)
        drag = { id: e.pointerId, x: e.clientX, index }
        sync()
      })
      on(canvas, 'pointermove', e => {
        if (drag?.id === e.pointerId && canvas.clientWidth)
          show(drag.index + Math.round((e.clientX - drag.x) * count / canvas.clientWidth))
      })
      for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
        on(canvas, event, e => {
          if (drag?.id === e.pointerId) { drag = null; sync() }
        })
      on(document, 'visibilitychange', sync)
      on(motion, 'change', () => { if (motion.matches) { playing = false; sync() } })
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
      observer.observe(canvas)
      signal.addEventListener('abort', () => { observer.disconnect(); clearInterval(timer) })
      show(0)
      sync()
    }
  }

  customElements.define('qiao-spin', ProductSpin)
})()
