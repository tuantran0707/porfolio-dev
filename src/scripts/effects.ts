/**
 * Interactive effects for the portfolio.
 *
 * Every effect is opt-in through a data attribute, so components only need
 * markup. Effects re-initialise on each `astro:page-load` (View Transitions)
 * and tear down their listeners through a shared AbortController.
 *
 *   data-reveal            fade/slide in when scrolled into view
 *   data-reveal-delay="ms" optional stagger delay
 *   data-tilt              3D tilt + glare following the pointer
 *   data-spotlight         exposes --mx / --my for a cursor-following glow
 *   data-magnetic          element is gently pulled toward the pointer
 *   data-count="1000"      number counts up when visible (data-decimals="1" for 6.0)
 *   data-typewriter='[..]' cycles through a JSON array of words
 *   data-timeline          exposes --progress (0..1) while scrolling through
 *   data-parallax="0.1"    vertical parallax relative to the viewport centre
 *   data-scroll-progress   bar scaled to page scroll
 *   data-back-to-top       shown after scrolling, scrolls to top on click
 *   data-cursor            custom cursor follower ring
 *   data-cursor-glow       page-wide spotlight following the cursor
 */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const hasFinePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches

let controller: AbortController | null = null
const observers: IntersectionObserver[] = []
const timers: number[] = []

function cleanup() {
  controller?.abort()
  observers.splice(0).forEach((o) => o.disconnect())
  timers.splice(0).forEach((t) => clearTimeout(t))
}

/* ── Reveal on scroll ─────────────────────────────────────────────── */
function initReveal() {
  const elements = document.querySelectorAll<HTMLElement>("[data-reveal]")
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        const delay = el.dataset.revealDelay
        if (delay) el.style.transitionDelay = `${delay}ms`
        el.classList.add("is-visible")
        observer.unobserve(el)
      })
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  )
  elements.forEach((el) => observer.observe(el))
  observers.push(observer)
}

/* ── 3D tilt with glare ───────────────────────────────────────────── */
function initTilt(signal: AbortSignal) {
  if (prefersReducedMotion() || !hasFinePointer()) return

  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    const max = Number(el.dataset.tilt) || 8
    let frame = 0

    el.addEventListener(
      "pointermove",
      (e) => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width
          const y = (e.clientY - rect.top) / rect.height
          el.style.setProperty("--rx", `${(0.5 - y) * max}deg`)
          el.style.setProperty("--ry", `${(x - 0.5) * max}deg`)
          el.style.setProperty("--gx", `${x * 100}%`)
          el.style.setProperty("--gy", `${y * 100}%`)
          el.classList.add("is-tilting")
        })
      },
      { signal }
    )

    el.addEventListener(
      "pointerleave",
      () => {
        cancelAnimationFrame(frame)
        el.style.setProperty("--rx", "0deg")
        el.style.setProperty("--ry", "0deg")
        el.classList.remove("is-tilting")
      },
      { signal }
    )
  })
}

/* ── Spotlight (cursor-following glow inside an element) ──────────── */
function initSpotlight(signal: AbortSignal) {
  if (!hasFinePointer()) return

  document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
    el.addEventListener(
      "pointermove",
      (e) => {
        const rect = el.getBoundingClientRect()
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
        el.style.setProperty("--my", `${e.clientY - rect.top}px`)
      },
      { signal }
    )
  })
}

/* ── Magnetic buttons ─────────────────────────────────────────────── */
function initMagnetic(signal: AbortSignal) {
  if (prefersReducedMotion() || !hasFinePointer()) return

  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.3

    el.addEventListener(
      "pointermove",
      (e) => {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - (rect.left + rect.width / 2)
        const y = e.clientY - (rect.top + rect.height / 2)
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
      },
      { signal }
    )
    el.addEventListener(
      "pointerleave",
      () => {
        el.style.transform = ""
      },
      { signal }
    )
  })
}

/* ── Count up numbers ─────────────────────────────────────────────── */
function initCounters() {
  const elements = document.querySelectorAll<HTMLElement>("[data-count]")
  const format = (el: HTMLElement, n: number) => {
    const decimals = Number(el.dataset.decimals) || 0
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(n)
  }

  if (prefersReducedMotion()) {
    elements.forEach((el) => (el.textContent = format(el, Number(el.dataset.count))))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        observer.unobserve(el)

        const target = Number(el.dataset.count)
        const duration = 1600
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 4)
          el.textContent = format(el, target * eased)
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    },
    { threshold: 0.6 }
  )
  elements.forEach((el) => observer.observe(el))
  observers.push(observer)
}

/* ── Typewriter ───────────────────────────────────────────────────── */
function initTypewriter() {
  document.querySelectorAll<HTMLElement>("[data-typewriter]").forEach((el) => {
    let words: string[] = []
    try {
      words = JSON.parse(el.dataset.typewriter ?? "[]")
    } catch {
      return
    }
    if (words.length === 0) return

    if (prefersReducedMotion()) {
      el.textContent = words[0]
      return
    }

    let wordIndex = 0
    let charIndex = 0
    let deleting = false

    const step = () => {
      const word = words[wordIndex]
      charIndex += deleting ? -1 : 1
      el.textContent = word.slice(0, charIndex)

      let delay = deleting ? 40 : 85
      if (!deleting && charIndex === word.length) {
        delay = 2200
        deleting = true
      } else if (deleting && charIndex === 0) {
        deleting = false
        wordIndex = (wordIndex + 1) % words.length
        delay = 350
      }
      timers.push(window.setTimeout(step, delay))
    }
    el.textContent = ""
    timers.push(window.setTimeout(step, 900))
  })
}

/* ── Scroll-linked effects (progress bar, timeline, back-to-top) ──── */
function initScrollEffects(signal: AbortSignal) {
  const bar = document.querySelector<HTMLElement>("[data-scroll-progress]")
  const backToTop = document.querySelector<HTMLElement>("[data-back-to-top]")
  const timelines = document.querySelectorAll<HTMLElement>("[data-timeline]")
  const parallax = prefersReducedMotion()
    ? []
    : [...document.querySelectorAll<HTMLElement>("[data-parallax]")]

  let ticking = false
  const update = () => {
    ticking = false
    const scrollTop = window.scrollY
    const max = document.documentElement.scrollHeight - window.innerHeight
    const progress = max > 0 ? scrollTop / max : 0

    if (bar) bar.style.transform = `scaleX(${progress})`
    backToTop?.classList.toggle("is-visible", scrollTop > window.innerHeight * 0.8)

    // Uses the `translate` property so it composes with Tailwind `transform` utilities.
    parallax.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0
      const rect = el.getBoundingClientRect()
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2
      el.style.translate = `0 ${(offset * speed).toFixed(1)}px`
    })

    const anchor = window.innerHeight * 0.55
    timelines.forEach((timeline) => {
      const rect = timeline.getBoundingClientRect()
      const value = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1)
      timeline.style.setProperty("--progress", value.toFixed(4))

      timeline.querySelectorAll<HTMLElement>("[data-timeline-dot]").forEach((dot) => {
        dot.classList.toggle("is-active", dot.getBoundingClientRect().top < anchor)
      })
    })
  }

  const onScroll = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(update)
  }

  window.addEventListener("scroll", onScroll, { passive: true, signal })
  window.addEventListener("resize", onScroll, { passive: true, signal })
  update()

  backToTop?.addEventListener(
    "click",
    () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }),
    { signal }
  )
}

/* ── Cursor follower + page spotlight ─────────────────────────────── */
function initCursor(signal: AbortSignal) {
  const ring = document.querySelector<HTMLElement>("[data-cursor]")
  const glow = document.querySelector<HTMLElement>("[data-cursor-glow]")
  if (!hasFinePointer()) return

  const reduced = prefersReducedMotion()
  let mouseX = window.innerWidth / 2
  let mouseY = window.innerHeight / 3
  let ringX = mouseX
  let ringY = mouseY
  let frame = 0
  let visible = false

  const render = () => {
    // Ease the ring toward the pointer for a smooth trailing motion.
    ringX += (mouseX - ringX) * (reduced ? 1 : 0.18)
    ringY += (mouseY - ringY) * (reduced ? 1 : 0.18)
    if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
    if (glow) glow.style.setProperty("--cx", `${mouseX}px`)
    if (glow) glow.style.setProperty("--cy", `${mouseY}px`)

    if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
      frame = requestAnimationFrame(render)
    } else {
      frame = 0
    }
  }

  document.addEventListener(
    "pointermove",
    (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) {
        visible = true
        ring?.classList.add("is-visible")
        glow?.classList.add("is-visible")
      }
      const interactive = (e.target as Element | null)?.closest(
        "a, button, [role='button'], [data-cursor-hover]"
      )
      ring?.classList.toggle("is-hovering", Boolean(interactive))
      if (!frame) frame = requestAnimationFrame(render)
    },
    { passive: true, signal }
  )

  document.addEventListener(
    "pointerleave",
    () => {
      visible = false
      ring?.classList.remove("is-visible")
      glow?.classList.remove("is-visible")
    },
    { signal }
  )
  document.addEventListener("pointerdown", () => ring?.classList.add("is-pressed"), { signal })
  document.addEventListener("pointerup", () => ring?.classList.remove("is-pressed"), { signal })
  signal.addEventListener("abort", () => cancelAnimationFrame(frame))
}

/* ── Bootstrap ────────────────────────────────────────────────────── */
function init() {
  cleanup()
  controller = new AbortController()
  const { signal } = controller

  initReveal()
  initTilt(signal)
  initSpotlight(signal)
  initMagnetic(signal)
  initCounters()
  initTypewriter()
  initScrollEffects(signal)
  initCursor(signal)
}

document.addEventListener("astro:page-load", init)
document.addEventListener("astro:before-swap", cleanup)
// View Transitions replace <html> attributes; keep the JS marker used by reveal styles.
document.addEventListener("astro:after-swap", () => {
  document.documentElement.classList.add("js")
})
