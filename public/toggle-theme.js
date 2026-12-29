const primaryColorScheme = "" // "light" | "dark"

const currentTheme = localStorage.getItem("theme")

function getPreferTheme() {
  if (currentTheme) return currentTheme

  if (primaryColorScheme) return primaryColorScheme

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

let themeValue = getPreferTheme()

function setPreference() {
  localStorage.setItem("theme", themeValue)
  reflectPreference()
}

function reflectPreference() {
  document.firstElementChild.setAttribute("data-theme", themeValue)

  document
    .querySelector("#theme-btn")
    ?.setAttribute("aria-pressed", String(themeValue === "dark"))

  const body = document.body

  if (body) {
    const computedStyles = window.getComputedStyle(body)

    const bgColor = computedStyles.backgroundColor

    document
      .querySelectorAll("meta[name='theme-color']")
      .forEach((meta) => meta.setAttribute("content", bgColor))
  }
}

// set early so no page flashes / CSS is made aware
reflectPreference()

window.onload = () => {
  function setThemeFeature() {
    // set on load so screen readers can get the latest value on the button
    reflectPreference()

    document.querySelector("#theme-btn")?.addEventListener("click", () => {
      themeValue = themeValue === "light" ? "dark" : "light"
      setPreference()
    })
  }

  setThemeFeature()

  document.addEventListener("astro:after-swap", setThemeFeature)
}

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", ({ matches: isDark }) => {
    themeValue = isDark ? "dark" : "light"
    setPreference()
  })
