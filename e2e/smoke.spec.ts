import { test, expect } from "@playwright/test"
import speakingData from "../src/data/speakingData.json" with { type: "json" }
import { EMAIL, SITE } from "../src/config"

test("main page loads with selected writing and speaking", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle("Danielle Heberling")

  const selectedWriting = page.locator("#selected-writing")
  await expect(selectedWriting.locator(":scope > h2")).toHaveText(
    "Selected Writing",
  )
  await expect(selectedWriting.locator("li a").first()).toBeVisible()

  const selectedSpeaking = page.locator("#selected-speaking")
  await expect(selectedSpeaking.locator(":scope > h2")).toHaveText(
    "Selected Speaking",
  )
  await expect(selectedSpeaking.locator("li a").first()).toBeVisible()
  await expect(
    page.getByRole("link", { name: "All speaking" }),
  ).toHaveAttribute("href", "/talks/")
})

test("page head has its own description and canonical URL", async ({
  page,
}) => {
  await page.goto("/about/")
  await expect(page).toHaveTitle("About | Danielle Heberling")

  const url = new URL("/about/", SITE.website).href
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    url,
  )
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    url,
  )
  const description = page.locator('meta[name="description"]')
  const aboutDescription = await description.getAttribute("content")
  await page.goto("/")
  const homeDescription = await description.getAttribute("content")
  expect(aboutDescription).toBeTruthy()
  expect(homeDescription).toBeTruthy()
  expect(aboutDescription).not.toBe(homeDescription)
})

test("footer email address is only built on click", async ({ page }) => {
  const address = `${EMAIL.user}@${EMAIL.domain}`
  const html = await (await page.request.get("/")).text()
  expect(html).not.toContain(address)

  await page.goto("/")
  // Stop the mailto: navigation; this listener runs after the link's own handler
  await page.evaluate(() =>
    window.addEventListener("click", (e) => e.preventDefault()),
  )
  const email = page.locator("footer .email-link")
  await expect(email).toHaveAttribute("href", "#")
  await email.click()
  await expect(email).toHaveAttribute("href", `mailto:${address}`)
})

test("about page links to the AI page", async ({ page }) => {
  await page.goto("/about/")
  await expect(page.locator("main h1")).toHaveText("About")
  const activeLink = page.locator("nav a.active")
  await expect(activeLink).toHaveAttribute("href", "/about/")
  await page.locator('main a[href="/ai/"]').click()

  await expect(page).toHaveURL(/\/ai\/?$/)
  await expect(page).toHaveTitle(/\bAI\b/)
  await expect(page.locator('nav a[href="/about/"]')).toBeVisible()
  await expect(activeLink).toHaveCount(0)
})

test("dark/light mode toggle round-trip", async ({ page }) => {
  await page.goto("/")

  const html = page.locator("html")
  const themeBtn = page.locator("#theme-btn")

  const original = await html.getAttribute("data-theme")
  await themeBtn.click()

  const toggled = await html.getAttribute("data-theme")
  expect(toggled).not.toBe(original)
  await expect(themeBtn).toHaveAttribute(
    "aria-pressed",
    String(toggled === "dark"),
  )

  await themeBtn.click()
  await expect(html).toHaveAttribute("data-theme", original!)
})

test("theme button reports dark state on load for dark-mode visitors", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("/")

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expect(page.locator("#theme-btn")).toHaveAttribute(
    "aria-pressed",
    "true",
  )
})

test("search returns a result that opens a post", async ({ page }) => {
  await page.goto("/search/")

  const input = page.locator('input[name="search"]')
  await expect(input).toBeVisible()

  await input.fill("serverless")
  const result = page.locator('#main-content ul a[href^="/blog/"]').first()
  await expect(result).toBeVisible()
  const title = await result.innerText()
  await result.click()
  await expect(page).toHaveURL(/\/blog\/[^/]+\/?$/)
  await expect(page.locator("h1.post-title")).toHaveText(title)
  await expect(page.locator("article#article")).toBeVisible()
})

test("search uses text entered before its script loads", async ({ page }) => {
  const input = page.getByRole("textbox", { name: "Search writing" })
  await page.route(/\/Search(?:\.[^/]+\.js|\.tsx)(?:\?.*)?$/, async (route) => {
    await input.fill("serverless")
    await route.continue()
  })

  await page.goto("/search/")
  await expect(input).toHaveValue("serverless")
  await expect(
    page.locator('#main-content ul a[href^="/blog/"]').first(),
  ).toBeVisible()
  await expect(page).toHaveURL(/\?q=serverless$/)
})

test("homepage project link reaches its project section", async ({ page }) => {
  await page.goto("/")
  const project = page
    .locator('#featured-projects a[href^="/projects#"]')
    .first()
  await expect(project).toBeVisible()
  const title = await project.innerText()
  await project.click()
  await expect(page).toHaveURL(/\/projects\/?#.+$/)
  await expect(
    page.getByRole("heading", { name: "Projects", exact: true }),
  ).toBeVisible()
  await expect(page.locator("h2:target")).toHaveText(title)
})

test("mobile menu opens and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  const menu = page.getByRole("button", { name: "Open Menu", exact: true })
  const writing = page.locator("#menu-items").getByRole("link", {
    name: "Writing",
    exact: true,
  })
  await expect(writing).toBeHidden()
  await menu.click()
  await expect(
    page.getByRole("button", { name: "Close Menu", exact: true }),
  ).toHaveAttribute("aria-expanded", "true")
  await expect(writing).toBeVisible()
  await writing.click()
  await expect(page).toHaveURL(/\/blog\/?$/)
  await expect(
    page.getByRole("heading", { name: "Writing", exact: true }),
  ).toBeVisible()
})

test("blog post has content, tags and a working social image", async ({
  page,
}) => {
  await page.goto("/blog/")

  const firstLink = page.locator("#main-content ul li a").first()
  const href = await firstLink.getAttribute("href")
  expect(href).toBeTruthy()

  await page.goto(href!)

  const article = page.locator("article#article")
  await expect(article).toBeVisible()
  await expect(page.locator("h1.post-title")).toBeVisible()
  await expect(
    page.locator('#main-content a[href^="/tags/"]').first(),
  ).toBeVisible()
  await expect(page.locator("nav a.active")).toHaveAttribute("href", "/blog/")

  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content")
  expect(image).toBeTruthy()
  const response = await page.request.get(new URL(image!).pathname)
  expect(response.status()).toBe(200)
  expect(response.headers()["content-type"]).toMatch(/^image\//)
})

test("copy button copies code and announces it to screen readers", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/blog/routing-on-the-edge/")

  const block = page.locator("article pre").first()
  await block.locator(".copy-code").click()

  await expect(page.locator("#copy-status")).toHaveText("Code copied")
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  expect(copied).toBe(await block.locator("code").innerText())
})

test("RSS feed post content keeps external links and uses absolute URLs", async ({
  request,
  page,
}) => {
  const response = await request.get("/rss.xml")
  expect(response.status()).toBe(200)
  expect(response.headers()["content-type"]).toContain("xml")

  const body = await response.text()
  const { linkCount, brokenPosts, relativeUrls } = await page.evaluate(
    (xml) => {
      const feed = new DOMParser().parseFromString(xml, "application/xml")
      const template = document.createElement("template")
      const brokenPosts: string[] = []
      const relativeUrls: string[] = []
      let linkCount = 0

      for (const item of feed.querySelectorAll("rss > channel > item")) {
        const content = item.getElementsByTagName("content:encoded")[0]
        template.innerHTML = content?.textContent ?? ""
        const post = template.content
        post
          .querySelectorAll("pre, code")
          .forEach((example) => example.remove())

        for (const element of post.querySelectorAll("a[href], img[src]")) {
          const url =
            element.getAttribute("href") ?? element.getAttribute("src") ?? ""
          if (!URL.canParse(url)) relativeUrls.push(url)
        }

        const links = post.querySelectorAll<HTMLAnchorElement>(
          'a[href^="https://"][target="_blank"], a[href^="http://"][target="_blank"]',
        )
        linkCount += links.length
        const missingRel = Array.from(links).some(
          (link) =>
            !link.relList.contains("noopener") ||
            !link.relList.contains("noreferrer"),
        )
        const escapedAnchor = /<a\s+[^>]*href\s*=\s*["']https?:\/\//i.test(
          post.textContent ?? "",
        )
        if (escapedAnchor || missingRel) {
          brokenPosts.push(
            item.querySelector("link")?.textContent ?? "Unknown post",
          )
        }
      }
      return { linkCount, brokenPosts, relativeUrls }
    },
    body,
  )
  expect(brokenPosts).toEqual([])
  expect(relativeUrls).toEqual([])
  expect(linkCount).toBeGreaterThan(0)
})

test("blog pagination shows different posts per page", async ({ page }) => {
  await page.goto("/blog/")

  const getPostHrefs = () =>
    page
      .locator("#main-content ul li a")
      .evaluateAll((links: HTMLAnchorElement[]) =>
        links
          .map((a) => a.getAttribute("href"))
          .filter((h): h is string => h !== null),
      )

  const page1Hrefs = await getPostHrefs()
  expect(page1Hrefs.length).toBeGreaterThan(0)

  await page.getByRole("link", { name: /next/i }).click()
  await expect(page).toHaveURL(/\/blog\/2\/?/)

  const page2Hrefs = await getPostHrefs()
  expect(page2Hrefs.length).toBeGreaterThan(0)

  const overlap = page1Hrefs.filter((h) => page2Hrefs.includes(h))
  expect(overlap).toHaveLength(0)

  await page.getByRole("link", { name: /prev/i }).click()
  await expect(page).toHaveURL(/\/blog\/?$/)

  const page1Again = await getPostHrefs()
  expect(page1Again).toEqual(page1Hrefs)
})

test("speaking archive opens the newest populated year and toggles older years", async ({
  page,
}) => {
  await page.goto("/talks/")
  await expect(page).toHaveTitle(/Speaking/)

  const populatedYears = speakingData.filter(
    ({ content }) => content.length > 0,
  )
  const newestYear = populatedYears
    .map(({ year }) => year)
    .sort((a, b) => Number(b) - Number(a))[0]
  if (!newestYear) throw new Error("Speaking archive has no appearances")
  const years = page.locator("details")
  await expect(years.locator("summary")).toHaveText(
    populatedYears.map(({ year }) => year),
  )
  await expect(page.locator("details[open] summary")).toHaveText([newestYear])
  await expect(page.locator("details[open] li a").first()).toBeVisible()

  const olderYear = page.locator("details:not([open])").first()
  const olderYearLabel = await olderYear.locator("summary").innerText()
  const disclosure = years.filter({
    has: page.getByText(olderYearLabel, { exact: true }),
  })
  await expect(disclosure.locator("li a").first()).toBeHidden()
  await disclosure.locator("summary").click()
  await expect(disclosure.locator("li a").first()).toBeVisible()
  await disclosure.locator("summary").click()
  await expect(disclosure.locator("li a").first()).toBeHidden()
})

test("404 page", async ({ page }) => {
  await page.goto("/this-page-does-not-exist/")
  await expect(page.locator('[aria-label="404 Not Found"]')).toBeVisible()
  await expect(page.getByText("Page Not Found")).toBeVisible()
})

test("tags index links to a page of posts", async ({ page }) => {
  await page.goto("/tags/")
  await expect(page).toHaveTitle(/Tags/)

  const firstTag = page.locator('#main-content a[href*="/tags/"]').first()
  await firstTag.click()

  await expect(page).toHaveURL(/\/tags\/[^/]+\/?$/)
  await expect(page.locator("#main-content ul li").first()).toBeVisible()
})

test("navigation links", async ({ page }) => {
  await page.goto("/")

  await expect(
    page.locator("#menu-items").getByRole("link", { name: "Tags" }),
  ).toHaveCount(0)

  const navLinks = [
    { name: "Projects", url: /\/projects\/?$/ },
    { name: "Writing", url: /\/blog\/?$/ },
    { name: "Speaking", url: /\/talks\/?$/ },
    { name: "About", url: /\/about\/?$/ },
    { name: "Search writing", url: /\/search\/?$/ },
  ]

  for (const { name, url } of navLinks) {
    await page.goto("/")
    await page
      .locator("#menu-items")
      .getByRole("link", { name, exact: true })
      .click()
    await expect(page).toHaveURL(url)
  }
})
