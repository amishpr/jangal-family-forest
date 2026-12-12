import { expect, test } from '@playwright/test'

// The site (PLAN 9 "Site and speed", 10.1 to 10.4, TODO.md F6 and F7): the app at "/", the about,
// privacy and 404 pages, and "/app/" sending old links to "/". The landing page is /about/ (LANDING.md).

test('the app at / has its search and preview tags, and says what Jangal is without JavaScript', async ({ page, request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('<meta name="robots" content="index, follow')
  expect(html).toMatch(/<link rel="canonical" href="https?:\/\/[^/"]+\/"/)
  expect(html).toMatch(/<meta property="og:image" content="https?:\/\/.+\/og\/jangal-og-[0-9a-f]{8}\.png"/)
  // The start screen's words are in the page itself, for search engines and anyone without JavaScript
  expect(html).toMatch(/<noscript>[\s\S]*About Jangal[\s\S]*How are we related\?[\s\S]*<\/noscript>/)
  await page.goto('/')
  await expect(page).toHaveTitle(/Free family tree maker/)
  expect((await page.title()).length).toBeLessThanOrEqual(60)
  expect((await page.locator('meta[name="description"]').getAttribute('content'))!.length).toBeLessThanOrEqual(160)
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
  expect(ld['@graph'].map((x: { '@type': string }) => x['@type'])).toEqual(['WebSite', 'WebApplication'])
  expect(ld['@graph'][1]).toMatchObject({ applicationCategory: 'LifestyleApplication', isAccessibleForFree: true, offers: { price: '0' } })
})

test('the start screen: the name, then the ways in, then a short word about Jangal (TODO.md F6)', async ({ page }) => {
  await page.goto('/')
  const h1 = page.locator('h1.empty-title')
  await expect(h1).toContainText('The Family Forest')
  await expect(page.getByRole('button', { name: /Start with you/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Import a file' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Explore a sample family' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'About Jangal' })).toBeVisible()
  await expect(page.locator('.start-points li')).toHaveCount(6)
  await expect(page.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy/')
  // One way to the about page, under the short word about Jangal
  await expect(page.locator('a[href="/about/"]')).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'Read more about Jangal' })).toBeVisible()
  // "The Family Forest" sits under the wordmark, not beside it
  const [mark, sub] = await Promise.all([h1.locator('.wm').boundingBox(), h1.locator('.sub').boundingBox()])
  expect(sub!.y).toBeGreaterThan(mark!.y + mark!.height - 4)
})

test('with a tree open, About shows the start page, with the way back to the tree first', async ({ page }) => {
  await page.goto('/?sample')
  const ranbir = page.locator('.tile[data-id="ranbir"]')
  await expect(ranbir).toBeVisible()
  const startPage = async () => {
    await page.getByRole('button', { name: 'About', exact: true }).click()
    await page.getByRole('button', { name: 'See the start page' }).click()
  }

  await startPage()
  const back = page.getByRole('button', { name: /Back to your tree/ })
  await expect(back).toBeFocused()
  await expect(back).toContainText(/The Kapoor Family\s*88 people/)
  await expect(page.getByRole('button', { name: /Start with you/ })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Start a new tree' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Explore a sample family' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'About Jangal' })).toBeVisible()
  await expect(page.locator('.tile')).toHaveCount(0)
  // The tree's shortcuts wait until it's back
  await page.keyboard.press('2')
  await expect(page.locator('.empty-start')).toBeVisible()
  await back.click()
  await expect(ranbir).toBeVisible()

  // Esc goes back too
  await startPage()
  await page.keyboard.press('Escape')
  await expect(ranbir).toBeVisible()

  // Import opens over the tree
  await startPage()
  await page.getByRole('button', { name: 'Import a file' }).click()
  await expect(page.locator('.sheet input[type=file]')).toBeAttached()
  await expect(ranbir).toBeVisible()
  await page.keyboard.press('Escape')

  // A new tree starts with you, and the sample family stays saved
  await startPage()
  await page.getByRole('button', { name: 'Start a new tree' }).click()
  await expect(page.locator('.empty-start')).toHaveCount(0)
  await expect(page.locator('.nm-in')).toBeFocused()
})

test('the about page is written for search: its tags, one heading, its structured data, and no JavaScript bundle (LANDING.md)', async ({ page }) => {
  await page.goto('/about/')
  await expect(page).toHaveTitle(/^Free Family Tree Maker/)
  expect((await page.title()).length).toBeLessThanOrEqual(60)
  const meta = (sel: string, attr = 'content') => page.locator(sel).first().getAttribute(attr)
  expect((await meta('meta[name="description"]'))!.length).toBeLessThanOrEqual(160)
  expect(await meta('link[rel="canonical"]', 'href')).toMatch(/^https?:\/\/[^/]+\/about\/$/)
  expect(await meta('meta[name="robots"]')).toContain('index, follow')
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('h1')).toHaveText('A free family tree maker that stays on your device')
  // The app's own fonts, not the system's, so it looks like the app
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(2)
  expect(await page.evaluate(() => document.fonts.check('800 56px "Source Sans 3 Variable"'))).toBe(true)
  expect(await page.locator('script[src]').count()).toBe(0)
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
  expect(ld['@graph'].map((x: { '@type': string }) => x['@type'])).toEqual(['AboutPage', 'WebSite', 'WebApplication'])
  expect(ld['@graph'][0].url).toMatch(/\/about\/$/)
  // Every picture says what it shows, and keeps its space while it loads
  for (const img of await page.locator('main img').all()) {
    expect((await img.getAttribute('alt'))!.length).toBeGreaterThan(20)
    expect(await img.getAttribute('width')).toBeTruthy()
  }
  await expect(page.locator('header').getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
  await expect(page.getByRole('link', { name: 'Start your tree' }).first()).toHaveAttribute('href', '/')
  await expect(page.getByRole('link', { name: 'Explore a sample family' }).first()).toHaveAttribute('href', '/?sample')
  await expect(page.locator('main').getByRole('link', { name: 'Read the privacy page' })).toHaveAttribute('href', '/privacy/')
  // The comparison is a real table, Jangal first
  await expect(page.locator('table.cmp thead th')).toHaveText(['Jangal', 'Ancestry', 'MyHeritage', 'FamilySearch'])
  // Family titles aren't only Gujarati and Hindi
  await expect(page.getByRole('heading', { name: "Your family's own words, in any language" })).toBeVisible()
})

test('the about page starts light even when the system is dark, and its theme button switches and remembers', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/about/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  const toggle = page.getByRole('button', { name: 'Dark theme' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('old /app/ links open the app at /, query and all', async ({ page, request }) => {
  await page.goto('/app/?sample')
  await expect(page).toHaveURL(/\/\?sample$|\/$/)
  await expect(page.locator('.tile[data-id="ranbir"]')).toBeVisible()
  expect(new URL(page.url()).pathname).toBe('/')
  const html = await (await request.get('/app/')).text()
  expect(html).toContain('<meta name="robots" content="noindex, follow"')
})

test('the privacy page has its search and preview tags, and no JavaScript bundle', async ({ page }) => {
  await page.goto('/privacy/')
  await expect(page).toHaveTitle('Privacy | Jangal (જંગલ)')
  const meta = (sel: string, attr = 'content') => page.locator(sel).first().getAttribute(attr)
  expect((await meta('meta[name="description"]'))!.length).toBeLessThanOrEqual(160)
  expect(await meta('link[rel="canonical"]', 'href')).toMatch(/^https?:\/\/[^/]+\/privacy\/$/)
  expect(await meta('meta[name="robots"]')).toContain('index, follow')
  expect(await meta('meta[property="og:image"]')).toMatch(/^https?:\/\/.+\/og\/jangal-og-[0-9a-f]{8}\.png$/)
  expect(await page.locator('html').getAttribute('lang')).toBe('en')
  expect(await page.locator('h1').count()).toBe(1)
  expect(await page.locator('script[src]').count()).toBe(0)
  await page.getByRole('link', { name: 'Open the app' }).first().click()
  await expect(page.getByRole('button', { name: /Start with you/ })).toBeVisible()
})

test('the preview image is 1200 by 630 and under 300 KB (PLAN W-3)', async ({ page, request }) => {
  await page.goto('/privacy/')
  const url = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!)
  const res = await request.get(url.pathname)
  expect(res.status()).toBe(200)
  const body = await res.body()
  expect(body.length).toBeLessThan(300 * 1024)
  // PNG width and height live at bytes 16 to 24
  expect([body.readUInt32BE(16), body.readUInt32BE(20)]).toEqual([1200, 630])
})

test('robots.txt and the sitemap list the app, the about page and the privacy page (PLAN 10.4)', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Allow: /')
  expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)).toEqual(['/', '/about/', '/privacy/'])
})

test('a missing page is a real 404 with a way home', async ({ page }) => {
  const res = await page.goto('/no-such-page/')
  expect(res?.status()).toBe(404)
  // The hosts answer any missing address with 404.html; the local preview server doesn't
  await page.goto('/404.html')
  await expect(page.getByRole('heading', { name: "This page isn't here" })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Open your tree' })).toHaveAttribute('href', '/')
})

test('the backup schema is published (PLAN 8.10)', async ({ request }) => {
  const schema = await (await request.get('/schema/v1.json')).json()
  expect(schema.title).toBe('Jangal family tree backup')
  expect(schema.properties.people).toBeTruthy()
})
