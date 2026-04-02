import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useBoardState } from '../app/hooks/useBoardState'

describe('useBoardState', () => {
  it('initializes with 5 columns and dummy data', () => {
    const { result } = renderHook(() => useBoardState())
    expect(result.current.board.columns).toHaveLength(5)
    expect(result.current.board.columns[0].cards.length).toBeGreaterThan(0)
  })

  it('renames a column', () => {
    const { result } = renderHook(() => useBoardState())
    const colId = result.current.board.columns[0].id
    act(() => {
      result.current.renameColumn(colId, 'New Title')
    })
    expect(result.current.board.columns[0].title).toBe('New Title')
  })

  it('adds a card to a column', () => {
    const { result } = renderHook(() => useBoardState())
    const colId = result.current.board.columns[0].id
    const initialCount = result.current.board.columns[0].cards.length
    act(() => {
      result.current.addCard(colId, 'New Card', 'Some details')
    })
    const cards = result.current.board.columns[0].cards
    expect(cards).toHaveLength(initialCount + 1)
    expect(cards[cards.length - 1].title).toBe('New Card')
    expect(cards[cards.length - 1].details).toBe('Some details')
  })

  it('deletes a card from a column', () => {
    const { result } = renderHook(() => useBoardState())
    const col = result.current.board.columns[0]
    const cardId = col.cards[0].id
    const initialCount = col.cards.length
    act(() => {
      result.current.deleteCard(col.id, cardId)
    })
    expect(result.current.board.columns[0].cards).toHaveLength(initialCount - 1)
    expect(result.current.board.columns[0].cards.find(c => c.id === cardId)).toBeUndefined()
  })

  it('moves a card within the same column', () => {
    const { result } = renderHook(() => useBoardState())
    const col = result.current.board.columns[0]
    const firstCardId = col.cards[0].id
    act(() => {
      result.current.moveCard(col.id, col.id, 0, 1)
    })
    expect(result.current.board.columns[0].cards[1].id).toBe(firstCardId)
  })

  it('moves a card to a different column', () => {
    const { result } = renderHook(() => useBoardState())
    const sourceCol = result.current.board.columns[0]
    const destCol = result.current.board.columns[1]
    const cardToMove = sourceCol.cards[0]
    const sourceInitialCount = sourceCol.cards.length
    const destInitialCount = destCol.cards.length
    act(() => {
      result.current.moveCard(sourceCol.id, destCol.id, 0, 0)
    })
    expect(result.current.board.columns[0].cards).toHaveLength(sourceInitialCount - 1)
    expect(result.current.board.columns[1].cards).toHaveLength(destInitialCount + 1)
    expect(result.current.board.columns[1].cards[0].id).toBe(cardToMove.id)
  })
})
