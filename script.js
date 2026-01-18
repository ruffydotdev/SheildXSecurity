const boxBorder = document.querySelectorAll('.box-border')
const intro = document.querySelector('.intro')
const hamburger = document.querySelector('.hamburger')
const mobileNav = document.querySelector('.mobile-nav')
const closeNav = document.querySelector('.close-icon ')

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('show')
})
// closeNav.addEventListener('click', () => {
//   mobileNav.classList.toggle('show')
// })

const businessTasks = [
  '',
  'Service Page Design',
  'Lead Generation Setup',
  'Cybersecurity Content',
  'Training Infrastructure',
  'Client Retention',
  '',
]

boxBorder.forEach((item) => {
  for (let i = 0; i < 4; i++) {
    const box = document.createElement('div')
    box.classList.add('box-design')
    let uniqueClass = `box-design-${i + 1}`
    box.classList.add(uniqueClass)
    item.appendChild(box)
  }
})
// Custom Cursor
const cursor = document.querySelector('.cursor')
const follower = document.querySelector('.cursor-follower')
let mouseX = 0,
  mouseY = 0
let followerX = 0,
  followerY = 0

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX
  mouseY = e.clientY
  cursor.style.left = mouseX + 'px'
  cursor.style.top = mouseY + 'px'
})

// Smooth follower animation
function animateFollower() {
  followerX += (mouseX - followerX) * 0.1
  followerY += (mouseY - followerY) * 0.1
  follower.style.left = followerX + 'px'
  follower.style.top = followerY + 'px'
  requestAnimationFrame(animateFollower)
}
animateFollower()

// Matrix Background Effect
function createMatrixRain() {
  const chars =
    '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
  const matrixBg = document.getElementById('matrixBg')

  for (let i = 0; i < 50; i++) {
    const span = document.createElement('span')
    span.className = 'matrix-char'
    span.textContent = chars[Math.floor(Math.random() * chars.length)]
    span.style.left = Math.random() * 100 + '%'
    span.style.animationDuration = Math.random() * 3 + 2 + 's'
    span.style.animationDelay = Math.random() * 2 + 's'
    matrixBg.appendChild(span)
  }
}
createMatrixRain()

// Terminal Loading Animation
function terminalLoad() {
  const loader = document.getElementById('terminalLoader')
  const texts = ['loadText1', 'loadText2', 'loadText3', 'loadText4']
  let currentText = 0

  function showNextText() {
    if (currentText > 0) {
      document.getElementById(texts[currentText - 1]).classList.remove('typing')
    }

    if (currentText < texts.length) {
      document.getElementById(texts[currentText]).style.display = 'block'
      document.getElementById(texts[currentText]).classList.add('typing')
      currentText++
      setTimeout(showNextText, 1500)
    } else {
      setTimeout(() => {
        loader.classList.add('loading-complete')

        // Enable scrolling after loader ends
        setTimeout(() => {
          document.body.classList.remove('no-scroll')
        }, 500)
      }, 1000)
    }
  }

  setTimeout(showNextText, 1000)
}
terminalLoad()

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  })
})

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  })
}, observerOptions)

document.querySelectorAll('.fade-in').forEach((el) => {
  observer.observe(el)
})

// Animated Counter for Statistics
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]')

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target
          const target = parseInt(counter.getAttribute('data-target'))
          const increment = target / 100
          let current = 0

          const updateCounter = () => {
            current += increment
            if (current < target) {
              counter.textContent = Math.ceil(current).toLocaleString()
              requestAnimationFrame(updateCounter)
            } else {
              counter.textContent = target.toLocaleString()
            }
          }

          updateCounter()
          countObserver.unobserve(counter)
        }
      })
    },
    { threshold: 0.5 }
  )

  counters.forEach((counter) => {
    countObserver.observe(counter)
  })
}
animateCounters()

// Enhanced Cursor Interactions
document
  .querySelectorAll('.neon-button, .course-card, .nav-links a')
  .forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)'
      cursor.style.borderColor = 'var(--accent-green)'
    })

    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)'
      cursor.style.borderColor = 'var(--primary-cyan)'
    })
  })

// Glitch Effect on Hover
const glitchText = document.querySelector('.glitch-text')
glitchText.addEventListener('mouseenter', () => {
  glitchText.style.animationDuration = '0.1s'
})
glitchText.addEventListener('mouseleave', () => {
  glitchText.style.animationDuration = '2s'
})

// Mobile responsiveness check
function checkMobile() {
  if (window.innerWidth <= 768) {
    // Disable some effects on mobile for performance
    document.querySelectorAll('.floating-cube').forEach((cube) => {
      cube.style.display = 'none'
    })
  }
}

window.addEventListener('resize', checkMobile)
checkMobile()

// document.addEventListener('DOMContentLoaded', () => {
//   createWhoWeAreTags()
// })

// function createWhoWeAreTags() {
//   businessTasks.forEach((item, index) => {
//     const ring = document.createElement('div')
//     ring.classList.add('ring')
//     let className = `ring-${index + 1}`
//     let size = (index + 1) * 200 + `px`
//     ring.style.setProperty(`--i`, size)
//     let delay = index * 4
//     console.log(delay)
//     ring.style.setProperty(`--delay`, delay)
//     ring.classList.add(className)
//     intro.appendChild(ring)

//     if (item) {
//       const box = document.createElement('div')
//       box.classList.add('box')
//       let className = `box-${index + 1}`
//       box.classList.add(className)
//       box.textContent = item
//       ring.appendChild(box)
//     }
//   })
// }
