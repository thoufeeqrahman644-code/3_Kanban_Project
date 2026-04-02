import { test, expect } from '@playwright/test'

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('loads with 5 columns and dummy data', async ({ page }) => {
    const columns = page.getByTestId('board-column')
    await expect(columns).toHaveCount(5)

    const cards = page.getByTestId('kanban-card')
    const count = await cards.count()
    expect(count).toBeGreaterThan(0)
  })

  test('renames a column', async ({ page }) => {
    const firstColumnTitle = page.getByTestId('column-title').first()
    await firstColumnTitle.click()

    const input = page.getByTestId('column-title-input').first()
    await input.clear()
    await input.fill('Renamed Column')
    await input.press('Enter')

    await expect(page.getByTestId('column-title').first()).toHaveText('Renamed Column')
  })

  test('adds a card to a column', async ({ page }) => {
    const addBtn = page.getByTestId('add-card-btn').first()
    await addBtn.click()

    const modal = page.getByTestId('add-card-modal')
    await expect(modal).toBeVisible()

    await page.getByTestId('card-title-input').fill('E2E Test Card')
    await page.getByTestId('card-details-input').fill('Added via Playwright')
    await page.getByTestId('submit-card-btn').click()

    await expect(modal).not.toBeVisible()
    await expect(page.getByText('E2E Test Card')).toBeVisible()
  })

  test('does not add card with empty title', async ({ page }) => {
    await page.getByTestId('add-card-btn').first().click()
    await page.getByTestId('submit-card-btn').click()

    await expect(page.getByTestId('add-card-modal')).toBeVisible()
    await expect(page.getByText('Title is required.')).toBeVisible()
  })

  test('deletes a card', async ({ page }) => {
    const firstCard = page.getByTestId('kanban-card').first()
    const cardTitle = await firstCard.locator('p').first().textContent()

    await firstCard.hover()
    await firstCard.getByTestId('delete-card-btn').click()

    if (cardTitle) {
      await expect(page.getByText(cardTitle)).not.toBeVisible()
    }
  })

  test('drags a card between columns', async ({ page }) => {
    const columns = page.getByTestId('board-column')
    const sourceCol = columns.nth(0)
    const destCol = columns.nth(1)

    const sourceCard = sourceCol.getByTestId('kanban-card').first()
    const cardTitle = await sourceCard.locator('p').first().textContent()

    const sourceBox = await sourceCard.boundingBox()
    const destBox = await destCol.boundingBox()

    if (sourceBox && destBox) {
      await page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2)
      await page.mouse.down()
      await page.mouse.move(destBox.x + destBox.width / 2, destBox.y + 100, { steps: 20 })
      await page.mouse.up()
    }

    if (cardTitle) {
      await expect(destCol.getByText(cardTitle)).toBeVisible()
    }
  })
})
