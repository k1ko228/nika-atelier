const modal = document.getElementById("booking")
const form = document.getElementById("booking-form")
const note = document.getElementById("form-note")

function openBooking() {
  modal.hidden = false
  document.body.style.overflow = "hidden"
}

function closeBooking() {
  modal.hidden = true
  document.body.style.overflow = ""
}

document.querySelectorAll("[data-open-booking]").forEach((btn) => {
  btn.addEventListener("click", openBooking)
})

document.querySelectorAll("[data-close-booking]").forEach((btn) => {
  btn.addEventListener("click", closeBooking)
})

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeBooking()
})

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeBooking()
})

form.addEventListener("submit", (event) => {
  event.preventDefault()
  form.hidden = true
  note.hidden = false
})

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in")
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.18 },
)

document.querySelectorAll(".fade").forEach((el) => observer.observe(el))
