const header = document.getElementById("header")

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }
})

const hamburger = document.getElementById("hamburger")
const nav = document.getElementById("nav")

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active")
  hamburger.classList.toggle("active")
})

const navLinks = document.querySelectorAll(".nav-link, .btn-cta, .btn-nav-cta")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active")
    hamburger.classList.remove("active")
  })
})

const typewriterText = document.getElementById("typewriterText")
const cursor = document.getElementById("cursor")
const fullText = "Inteligência que Transforma Redes de Telecom e Processos Corporativos"
let charIndex = 0

function typeWriter() {
  if (charIndex < fullText.length) {
    typewriterText.textContent += fullText.charAt(charIndex)
    charIndex++
    const delay = fullText.charAt(charIndex - 1) === " " ? 40 : Math.random() * 80 + 50
    setTimeout(typeWriter, delay)
  } else {
    setTimeout(() => {
      if (cursor) {
        cursor.classList.add("hidden")
      }
    }, 2000)
  }
}

window.addEventListener("load", () => {
  setTimeout(typeWriter, 1000)
})

const solutionsCarousel = document.getElementById("solutionsCarousel")
const prevBtn = document.getElementById("solutionsPrev")
const nextBtn = document.getElementById("solutionsNext")

function updateCarouselFocus() {
  const cards = solutionsCarousel.querySelectorAll(".solution-card")
  const carouselRect = solutionsCarousel.getBoundingClientRect()
  const carouselCenter = carouselRect.left + carouselRect.width / 2

  cards.forEach((card) => {
    const cardRect = card.getBoundingClientRect()
    const cardCenter = cardRect.left + cardRect.width / 2
    const distance = Math.abs(carouselCenter - cardCenter)

    if (distance < cardRect.width / 2) {
      card.classList.add("centered")
    } else {
      card.classList.remove("centered")
    }
  })
}

if (prevBtn && nextBtn && solutionsCarousel) {
  setTimeout(updateCarouselFocus, 100)
  solutionsCarousel.addEventListener("scroll", updateCarouselFocus)

  prevBtn.addEventListener("click", () => {
    const cardWidth = 320 + 32
    const currentScroll = solutionsCarousel.scrollLeft

    if (currentScroll <= 0) {
      solutionsCarousel.scrollTo({
        left: solutionsCarousel.scrollWidth,
        behavior: "smooth",
      })
    } else {
      solutionsCarousel.scrollBy({
        left: -cardWidth,
        behavior: "smooth",
      })
    }
    setTimeout(updateCarouselFocus, 400)
  })

  nextBtn.addEventListener("click", () => {
    const cardWidth = 320 + 32
    const currentScroll = solutionsCarousel.scrollLeft
    const maxScroll = solutionsCarousel.scrollWidth - solutionsCarousel.clientWidth

    if (currentScroll >= maxScroll - 10) {
      solutionsCarousel.scrollTo({
        left: 0,
        behavior: "smooth",
      })
    } else {
      solutionsCarousel.scrollBy({
        left: cardWidth,
        behavior: "smooth",
      })
    }
    setTimeout(updateCarouselFocus, 400)
  })

  window.addEventListener("resize", updateCarouselFocus)
}

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -80px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (
      entry.target.classList.contains("platform-img") ||
      entry.target.classList.contains("platform-img-wrapper") ||
      entry.target.closest(".platform-img-wrapper")
    ) {
      return
    }

    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0
      setTimeout(() => {
        entry.target.classList.add("visible")

        const rect = entry.target.getBoundingClientRect()
        if (rect.left < window.innerWidth / 3) {
          entry.target.classList.add("animate-fade-in-left")
        } else if (rect.left > (window.innerWidth * 2) / 3) {
          entry.target.classList.add("animate-fade-in-right")
        } else {
          entry.target.classList.add("animate-fade-in-up")
        }
      }, delay)
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".animate-on-scroll").forEach((el) => {
  observer.observe(el)
})

const animateNumber = (element, target) => {
  let current = 0
  const duration = 2000
  const startTime = performance.now()

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    const easeOutCubic = 1 - Math.pow(1 - progress, 3)
    current = Math.floor(target * easeOutCubic)

    const suffix = element.dataset.suffix || ""
    element.textContent = current + suffix

    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      element.textContent = target + suffix
    }
  }

  requestAnimationFrame(animate)
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number")
        statNumbers.forEach((stat) => {
          const text = stat.textContent.trim()
          const number = Number.parseInt(text)
          if (!isNaN(number)) {
            if (text.includes("%")) {
              stat.dataset.suffix = "%"
            } else if (text.includes("h")) {
              stat.dataset.suffix = "h"
            }
            stat.textContent = "0" + (stat.dataset.suffix || "")
            animateNumber(stat, number)
          }
        })
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const statsGrid = document.querySelector(".stats-grid")
if (statsGrid) {
  statsObserver.observe(statsGrid)
}

const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  const message = `Olá! Vim do site da Easytron.

*Nome:* ${data.name}
*Empresa:* ${data.company}
*E-mail:* ${data.email}
*Telefone:* ${data.phone}

*Mensagem:*
${data.message}`

  const whatsappURL = `https://wa.me/5511947109567?text=${encodeURIComponent(message)}`
  window.open(whatsappURL, "_blank")

  contactForm.reset()

  alert("Redirecionando para o WhatsApp!")
})

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = header.offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallax = document.querySelector(".hero-bg-img")
  if (parallax && window.innerWidth > 768) {
    const speed = 0.5
    parallax.style.transform = `translateY(${scrolled * speed}px) scale(1.1)`
  }
})