'use client'

import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Board } from '../types/kanban'
import initialBoard from '../data/initialBoard'

export function useBoardState() {
  const [board, setBoard] = useState<Board>(initialBoard)

  function renameColumn(columnId: string, newTitle: string) {
    setBoard(prev => ({
      columns: prev.columns.map(col =>
        col.id === columnId ? { ...col, title: newTitle } : col
      ),
    }))
  }

  function addCard(columnId: string, title: string, details: string) {
    const newCard = { id: uuidv4(), title, details }
    setBoard(prev => ({
      columns: prev.columns.map(col =>
        col.id === columnId
          ? { ...col, cards: [...col.cards, newCard] }
          : col
      ),
    }))
  }

  function deleteCard(columnId: string, cardId: string) {
    setBoard(prev => ({
      columns: prev.columns.map(col =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter(c => c.id !== cardId) }
          : col
      ),
    }))
  }

  function moveCard(
    sourceColId: string,
    destColId: string,
    sourceIndex: number,
    destIndex: number
  ) {
    setBoard(prev => {
      const columns = prev.columns.map(col => ({ ...col, cards: [...col.cards] }))
      const sourceCol = columns.find(c => c.id === sourceColId)!
      const destCol = columns.find(c => c.id === destColId)!
      const [moved] = sourceCol.cards.splice(sourceIndex, 1)
      destCol.cards.splice(destIndex, 0, moved)
      return { columns }
    })
  }

  return { board, renameColumn, addCard, deleteCard, moveCard }
}
