# Kanban Project — Execution Plan

## Phase 1: Project Scaffolding ✅ COMPLETE
**Success criteria:** Repository structure exists, Next.js app boots, lint passes, .gitignore in place.

- [x] 1.1 Create `.gitignore` in project root (node_modules, .next, .env*, coverage, playwright-report)
- [x] 1.2 Scaffold Next.js app in `frontend/` using `create-next-app` with TypeScript, Tailwind CSS, App Router, ESLint
- [x] 1.3 Remove boilerplate (default page content, unused assets)
- [x] 1.4 Install dependencies:
  - `@hello-pangea/dnd` — drag and drop (maintained fork of react-beautiful-dnd)
  - `uuid` + `@types/uuid` — unique card IDs
- [x] 1.5 Install dev dependencies:
  - `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/user-event`, `jsdom` — unit testing
  - `@playwright/test` — integration testing
- [x] 1.6 Configure Vitest (`vitest.config.ts`) with jsdom environment
- [x] 1.7 Configure Playwright (`playwright.config.ts`) targeting localhost:3000
- [x] 1.8 Add npm scripts: `dev`, `build`, `test`, `test:e2e`
- [x] 1.9 Set up Tailwind with the project color scheme as CSS variables / Tailwind theme tokens
- [x] 1.10 Verify: `npm run dev` starts without errors

---

## Phase 2: Data Model & State ✅ COMPLETE
**Success criteria:** Board state initializes with dummy data; columns and cards are typed correctly.

- [x] 2.1 Define TypeScript types in `frontend/app/types/kanban.ts`:
  - `Card { id, title, details }`
  - `Column { id, title, cards: Card[] }`
  - `Board { columns: Column[] }`
- [x] 2.2 Create dummy data in `frontend/app/data/initialBoard.ts` — 5 columns, each with 2-4 sample cards
- [x] 2.3 Create `useBoardState` hook in `frontend/app/hooks/useBoardState.ts` managing:
  - `board` state (initialized from dummy data)
  - `renameColumn(columnId, newTitle)`
  - `addCard(columnId, title, details)`
  - `deleteCard(columnId, cardId)`
  - `moveCard(sourceColId, destColId, sourceIndex, destIndex)` — called on drag-end
- [x] 2.4 Unit tests for `useBoardState` hook covering all state transitions (6 tests, all passing)

---

## Phase 3: UI Components ✅ COMPLETE
**Success criteria:** All components render correctly in isolation; color scheme applied; no placeholder UI.

- [x] 3.1 `BoardColumn` component — column title (inline editable), droppable zone, add card button, accent yellow top border
- [x] 3.2 `KanbanCard` component — title, truncated details, drag handle, delete on hover
- [x] 3.3 `AddCardModal` component — title (required) + details fields, submit (purple) + cancel buttons, validation
- [x] 3.4 `Board` component — 5 `BoardColumn` components, `DragDropContext`, handles `onDragEnd`
- [x] 3.5 `AppHeader` component — dark navy bar with accent yellow stripe and app name
- [x] 3.6 Unit tests for `KanbanCard` (render, delete) and `AddCardModal` (validation, submit, cancel) — 6 tests, all passing

---

## Phase 4: Page Assembly & Styling ✅ COMPLETE
**Success criteria:** App renders a complete, polished board at `/`; all color tokens applied; responsive layout.

- [x] 4.1 Assemble root page `frontend/app/page.tsx` using `Board` and `AppHeader`
- [x] 4.2 Apply global styles in `globals.css` with full color token scheme
- [x] 4.3 Horizontal scrollable board for narrow viewports (overflow-x-auto on Board wrapper)
- [x] 4.4 Smooth drag animations via `@hello-pangea/dnd` built-in
- [x] 4.5 Column title inline edit UX (click to edit, blur/Enter to save, Escape to cancel)
- [x] 4.6 Verify dummy data populates on first load — confirmed via build and e2e

---

## Phase 5: Unit Testing ✅ COMPLETE
**Success criteria:** All unit tests pass (`npm test`); coverage of all state logic and key components.

- [x] 5.1 Tests for `useBoardState`: add card, delete card, rename column, move card (same/different column)
- [x] 5.2 Tests for `KanbanCard`: renders title/details, delete button, fires onDelete
- [x] 5.3 Tests for `AddCardModal`: form validation, submit fires callback, cancel closes
- [x] 5.4 Vitest configured to exclude `e2e/` to prevent Playwright test file conflicts
- [x] 5.5 All 12 unit tests green

---

## Phase 6: Integration Testing (Playwright) ✅ COMPLETE
**Success criteria:** All e2e scenarios pass against running dev server; no regressions.

- [x] 6.1 Test: Page loads with dummy data — 5 columns visible, cards present
- [x] 6.2 Test: Rename a column — click title, type new name, press Enter, verify update
- [x] 6.3 Test: Add a card — click "Add card", fill title + details, submit, card appears in column
- [x] 6.4 Test: Add card validation — submit with empty title, modal stays open, error shown
- [x] 6.5 Test: Delete a card — hover card, click delete, card removed
- [x] 6.6 Test: Drag card between columns — mouse drag from column 1 to column 2, verify move
- [x] 6.7 All 6 e2e tests pass (25s run time)

---

## Phase 7: Final Review & Handoff ✅ COMPLETE
**Success criteria:** Dev server running, all tests green, code clean, README minimal.

- [x] 7.1 `npm run build` — clean production build, no errors
- [x] 7.2 `npm test` — 12/12 unit tests green
- [x] 7.3 `npm run test:e2e` — 6/6 e2e tests green
- [x] 7.4 Code reviewed — no over-engineering, simple and direct
- [x] 7.5 Minimal `frontend/README.md` written (install + dev command only, no emojis)
- [x] 7.6 Dev server ready — run `npm run dev` in `frontend/` to start at http://localhost:3000
